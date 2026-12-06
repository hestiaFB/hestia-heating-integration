"""The heating's gas counter, read live (1.2.0b27): what the boiler burns now, and today's gas before the day is over.

The counter is chosen in Réglages (`compteur_gaz`): a sensor of Home Assistant that counts the gas in m³, in litres or
in kWh. Cheap (rule 7 of CLAUDE.md): its last steps are kept in memory as it moves (engine/gas_live.py tells the power
from them); its hourly statistics are read every 10 minutes with the journal's own reading, and today's total follows
the counter's state in between. Nothing is stored, nothing is ever sent: it only reads.
"""
from __future__ import annotations

import logging
import time
from collections import deque
from datetime import datetime, timedelta

from homeassistant.core import callback
from homeassistant.helpers.event import async_track_state_change_event

from . import reader
from .engine import gas_live

_LOGGER = logging.getLogger(__name__)

STEPS = 6
STATE_CLASSES = ("total", "total_increasing")
HOURS = 24


def candidates(hass) -> list[dict]:
    """The sensors that could be the heating's gas counter: they count gas (m³, litres or kWh) and only go up."""
    out = []
    for state in hass.states.async_all("sensor"):
        attrs = state.attributes
        if (attrs.get("device_class") == "gas" and attrs.get("state_class") in STATE_CLASSES
                and gas_live.unit_kind(attrs.get("unit_of_measurement"))):
            out.append({"id": state.entity_id, "nom": attrs.get("friendly_name") or state.entity_id})
    return sorted(out, key=lambda c: c["nom"].lower())


class GasLive:
    def __init__(self, coordinator) -> None:
        self.c = coordinator
        self.hass = coordinator.hass
        self.entity: str | None = None
        # The counter's last steps, each (seconds, value in m³ or in kWh), and its last value seen.
        self.steps: deque[tuple[float, float]] = deque(maxlen=STEPS)
        self._last: float | None = None
        self._since = time.time()
        self._unsub = None
        # What the counter moved each hour of yesterday and of today, and today's total at the last reading with the
        # counter's value then: (day, total, value).
        self._days: dict[str, list[float]] = {}
        self._read: tuple[str, float, float] | None = None

    # --- life ----------------------------------------------------------------------------------------------------

    def follow(self) -> None:
        """Follow the counter chosen in Réglages; called at the start and when the settings change."""
        chosen = self.c.settings.get("compteur_gaz") or None
        if chosen == self.entity and (self._unsub is not None or not chosen):
            return
        self.stop()
        self.entity = chosen
        if chosen:
            self._last = self._number(self.hass.states.get(chosen))
            self._since = time.time()
            self._unsub = async_track_state_change_event(self.hass, [chosen], self._moved)

    def stop(self) -> None:
        if self._unsub is not None:
            self._unsub()
        self._unsub = None
        self.steps.clear()
        self._last = None
        self._days = {}
        self._read = None

    @callback
    def _moved(self, event) -> None:
        value = self._number(event.data.get("new_state"))
        if value is None:
            return
        if self._last is not None and value < self._last:
            # The counter started again from zero: its last steps say nothing any more.
            self.steps.clear()
        elif self._last is not None and value > self._last:
            self.steps.append((time.time(), value))
        self._last = value

    # --- the counter, in m³ or in kWh ----------------------------------------------------------------------------

    def _kind(self) -> str | None:
        state = self.hass.states.get(self.entity) if self.entity else None
        return gas_live.unit_kind(state.attributes.get("unit_of_measurement")) if state else None

    @staticmethod
    def _number(state) -> float | None:
        """A state of the counter in m³ or in kWh; None when it gives no figure."""
        if state is None:
            return None
        unit = state.attributes.get("unit_of_measurement")
        factor = gas_live.VOLUME.get(unit, gas_live.ENERGY.get(unit))
        try:
            return None if factor is None else float(state.state) * factor
        except (TypeError, ValueError):
            return None

    def _factor(self) -> float | None:
        """The kWh of one m³ (as Hestia Énergie counts them) or of one kWh of the counter."""
        kind = self._kind()
        return 1.0 if kind == "kWh" else self.c.energy_share.kwh_per_m3 if kind == "m³" else None

    def state(self) -> str:
        """« absent » (no counter chosen), « introuvable », « unite » (a unit Hestia does not read),
        « sans_conversion » (a counter in m³ while Hestia Énergie does not say the kWh of a m³), « pret »."""
        if not self.entity:
            return "absent"
        found = self.hass.states.get(self.entity)
        if found is None or found.state in ("unavailable", "unknown"):
            return "introuvable"
        if self._kind() is None:
            return "unite"
        if self._number(found) is None:
            return "introuvable"
        return "pret" if self._factor() is not None else "sans_conversion"

    # --- what the house card reads -------------------------------------------------------------------------------

    async def async_refresh(self, now: datetime) -> None:
        """Yesterday's and today's hours, from the counter's hourly statistics."""
        entity, kind = self.entity, self._kind()
        if not entity or kind is None:
            return
        start = now.replace(hour=0, minute=0, second=0, microsecond=0) - timedelta(days=1)
        try:
            rows = await reader.hourly_totals(self.hass, entity, kind, start, now)
        except Exception as err:  # noqa: BLE001 - a counter that cannot be read never stops the journal
            _LOGGER.debug("Gas counter %s unreadable: %s", entity, err)
            return
        if entity != self.entity:
            return
        days: dict[str, list[float]] = {}
        for when, moved in rows:
            days.setdefault(when.date().isoformat(), [0.0] * HOURS)[when.hour] += moved
        value = self._number(self.hass.states.get(entity))
        today = now.date().isoformat()
        self._days = days
        self._read = (today, sum(days.get(today) or []), value) if rows and value is not None else None

    def now_kw(self) -> float | None:
        """The gas burnt now, in kW; None while it cannot be told."""
        factor = self._factor()
        if factor is None or self._last is None:
            return None
        now = time.time()
        if not self.steps:
            return 0.0 if now - self._since > gas_live.IDLE_S else None
        return gas_live.power_kw(list(self.steps), now, factor)

    def day_kwh(self, day: str) -> float | None:
        """Today's gas so far, in kWh: the statistics' hours, then what the counter moved since they were read."""
        factor = self._factor()
        if factor is None or self._read is None or self._read[0] != day:
            return None
        _, total, then = self._read
        value = self._number(self.hass.states.get(self.entity))
        if value is not None and value >= then:
            total += value - then
        return round(total * factor, 3)

    def hours(self, day: str) -> list[float] | None:
        """What the counter moved each hour of a day (yesterday, today), in kWh; None when it is not known."""
        factor, rows = self._factor(), self._days.get(day)
        if factor is None or not rows or not any(rows):
            return None
        return [round(v * factor, 3) for v in rows]

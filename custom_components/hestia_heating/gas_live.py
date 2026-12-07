"""The home's gas read live, from Hestia Énergie (1.2.0b28): what the boiler burns now, and today's gas before the
day is over.

Frank, 7 December 2026: the gas meter is Hestia Énergie's (it counts, it prices), the heating is Hestia Chauffage's.
Hestia Énergie reads the gas meters of the Energy page live and gives, through its interface v1, `gas_now()` (the kW
burnt now) and `gas_day(day)` (the gas of a day hour by hour, the statistics then what the meters moved since). This
module only reads them: no setting, no meter of its own, nothing stored, nothing sent. Cheap (rule 7 of CLAUDE.md):
Hestia Énergie keeps all of it in memory.
"""
from __future__ import annotations

import logging
from datetime import date

from homeassistant.util import dt as dt_util

from . import reader

_LOGGER = logging.getLogger(__name__)

HOURS = 24


class GasLive:
    def __init__(self, coordinator) -> None:
        self.c = coordinator
        self.hass = coordinator.hass

    def _api(self, method: str):
        """Hestia Énergie's interface when it gives `method` (1.2.0b1 and after), else None."""
        api = self.hass.data.get(reader.ENERGY_API)
        if api is None or getattr(api, "version", None) != reader.ENERGY_API_VERSION:
            return None
        return getattr(api, method, None)

    def now_kw(self) -> float | None:
        """The gas burnt now, in kW; None while it cannot be told or without a gas meter read live."""
        ask = self._api("gas_now")
        try:
            found = ask() if ask else None
        except Exception:  # noqa: BLE001 - another brick's trouble never stops the house card
            _LOGGER.debug("Hestia Énergie: gas_now unreadable", exc_info=True)
            return None
        kw = (found or {}).get("kw")
        return None if kw is None else float(kw)

    def _day(self, day: str) -> dict | None:
        ask = self._api("gas_day")
        try:
            return ask(date.fromisoformat(day)) if ask else None
        except Exception:  # noqa: BLE001
            _LOGGER.debug("Hestia Énergie: gas_day unreadable", exc_info=True)
            return None

    def day_kwh(self, day: str) -> float | None:
        """A day's gas so far, in kWh (all the home's gas: the hot water's too while the day is not over)."""
        found = self._day(day)
        if not found or not found.get("hours"):
            return None
        kwh = found.get("kwh")
        return None if kwh is None else round(float(kwh), 3)

    def hours(self, day: str) -> list[float] | None:
        """The gas of each hour of a day (yesterday, today), in kWh; None when it is not known."""
        found = self._day(day)
        rows = [0.0] * HOURS
        for hour in (found or {}).get("hours") or []:
            start, kwh = hour.get("start"), hour.get("kwh")
            if start is None or kwh is None:
                continue
            rows[dt_util.as_local(start).hour] += float(kwh)
        return [round(v, 3) for v in rows] if any(rows) else None

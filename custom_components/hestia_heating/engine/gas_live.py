"""A gas counter read live (1.2.0b27): what the boiler burns now, and its share between the rooms that heat now.

A gas counter moves by steps: a pulse of the meter (10 litres), or a figure sent every minute. What the boiler burns
is told from its last two steps. When the next step is late the boiler burns less; after a long silence it does not
burn. A step that follows a long silence says nothing yet: the boiler was stopped in between. Pure Python.
"""
from __future__ import annotations

# No step for this long, and for three times the last gap between two steps: the boiler does not burn.
IDLE_S = 300
# Two steps further apart than this say nothing of the power: the boiler stopped in between.
RESTART_S = 1800
# The units a gas counter is read in, and what one of them is worth in m³ or in kWh.
VOLUME = {"m³": 1.0, "L": 0.001}
ENERGY = {"Wh": 0.001, "kWh": 1.0, "MWh": 1000.0}
# The days of Hestia Énergie the kWh of a m³ are read from.
RATIO_DAYS = 30


def unit_kind(unit: str | None) -> str | None:
    """« m³ » for a counter of volume, « kWh » for a counter of energy, None for a unit Hestia does not read."""
    return "m³" if unit in VOLUME else "kWh" if unit in ENERGY else None


def kwh_per_m3(days: list[dict]) -> float | None:
    """The kWh of a m³ of gas, as Hestia Énergie counts them: its last whole days give both (`gas_kwh` and
    `gas_quantity` in m³). None when it counts the gas in kWh, or has no gas: never a guessed figure."""
    kwh = volume = 0.0
    for row in [r for r in days if r.get("gas_complete") and r.get("gas_unit") == "m³"][-RATIO_DAYS:]:
        if row.get("gas_kwh") and row.get("gas_quantity"):
            kwh += float(row["gas_kwh"])
            volume += float(row["gas_quantity"])
    return round(kwh / volume, 4) if volume > 0 and kwh > 0 else None


def power_kw(steps: list[tuple[float, float]], now: float, kwh_per_unit: float | None) -> float | None:
    """The gas burnt now, in kW. `steps`: the counter's last values, oldest first, each (seconds, value), one for
    each time it moved; `kwh_per_unit`: the kWh of one unit of the counter. None while it cannot be told (one step
    only, or the first step after a stop); 0 after a long silence."""
    if kwh_per_unit is None or not steps:
        return None
    last_at, last = steps[-1]
    silence = max(0.0, now - last_at)
    if len(steps) < 2:
        return 0.0 if silence > IDLE_S else None
    before_at, before = steps[-2]
    gap, moved = last_at - before_at, last - before
    if gap <= 0 or moved <= 0:
        return None
    if gap > RESTART_S:
        return 0.0 if silence > IDLE_S else None
    if silence > max(IDLE_S, 3 * gap):
        return 0.0
    return round(moved * kwh_per_unit * 3600 / max(gap, silence), 2)


def share(kw: float | None, heating: dict[str, float]) -> dict[str, float]:
    """The gas burnt now between the rooms that heat now, each by the power of its radiators (`heating`: room →
    weight). Empty when nothing burns or no room heats: the gas is then the hot water's, or the boiler's own."""
    total = sum(w for w in heating.values() if w and w > 0)
    if not kw or kw <= 0 or total <= 0:
        return {}
    return {room: round(kw * w / total, 2) for room, w in heating.items() if w and w > 0}

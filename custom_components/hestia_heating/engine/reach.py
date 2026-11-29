"""What the stove heats, room by room (1.2.0b5, Frank, 29 November: « le but du poêle c'est de chauffer par rayonnement
les autres pièces »). Pure Python, from the house's journal (engine/journal.py), a few hundred numbers a night.

For each room but the stove's, over the last days kept:
- its gain: how much faster it warms an hour while the stove burns than an hour while it is off, its own radiator
  quiet both times (°C an hour). « Beaucoup » from 0.6, « un peu » from 0.2, else « pas en ce moment »;
- its gap: where it sits against the stove's room once the stove has burned a few hours (heat rises: upstairs over,
  far rooms under). The stove's set point plus this gap is what the room can expect from the stove, not its own set
  point, which stays the radiators' business (eco by day in the bedrooms).
"""
from __future__ import annotations

from statistics import mean, median

DAYS = 7                 # the days read back
FULL_MIN = 45.0          # the stove burned at least this much of an hour
QUIET_MIN = 10.0         # the room's own radiator heated at most this much of an hour
MIN_HOURS = 6            # hours needed before a figure is said
STRONG = 0.6             # °C an hour: « beaucoup »
SOME = 0.2               # °C an hour: « un peu »
GAP_FIRST = -2.0         # the gap before it is learned
WEIGHT_FIRST = 0.5       # the weight of a room before its gain is learned


def part(gain: float | None) -> str | None:
    if gain is None:
        return None
    return "beaucoup" if gain >= STRONG else "un_peu" if gain >= SOME else "pas"


def weight(gain: float | None) -> float:
    """How much a room counts for the stove's flame: 1 when the stove heats it a lot, 0 when not at all."""
    if gain is None:
        return WEIGHT_FIRST
    return round(max(0.0, min(1.0, gain / STRONG)), 2)


def learn(days: list[dict], stove_room: str | None) -> dict:
    """{"jours", "heures": the stove's steady hours read, "pieces": {id: {"gain_h", "ecart", "part", "poids"}}}."""
    days = [d for d in days if not d.get("vide")][-DAYS:]
    rooms: dict[str, dict[str, list[float]]] = {}
    steady_hours = 0
    for day in days:
        burn = day.get("poele_min") or []
        pieces = day.get("pieces") or {}
        own = (pieces.get(stove_room) or {}).get("t") or [] if stove_room else []
        on = [bool(m is not None and m >= FULL_MIN) for m in burn]
        off = [bool(m is not None and m <= 0) for m in burn]
        steady_hours += sum(1 for h in range(2, len(on)) if on[h] and on[h - 1] and on[h - 2])
        for rid, room in pieces.items():
            if rid == stove_room:
                continue
            t, heat = room.get("t") or [], room.get("min") or []
            seen = rooms.setdefault(rid, {"up": [], "rest": [], "gap": []})
            for h in range(1, min(len(t), len(heat), len(burn))):
                if t[h] is None or t[h - 1] is None or heat[h] > QUIET_MIN or heat[h - 1] > QUIET_MIN:
                    continue
                rise = t[h] - t[h - 1]
                if on[h] and on[h - 1]:
                    seen["up"].append(rise)
                    if h >= 2 and on[h - 2] and h < len(own) and own[h] is not None:
                        seen["gap"].append(t[h] - own[h])
                elif off[h] and off[h - 1]:
                    seen["rest"].append(rise)
    out = {}
    for rid, seen in rooms.items():
        gain = (round(mean(seen["up"]) - mean(seen["rest"]), 2)
                if len(seen["up"]) >= MIN_HOURS and len(seen["rest"]) >= MIN_HOURS else None)
        gap = round(median(seen["gap"]), 1) if len(seen["gap"]) >= MIN_HOURS else None
        out[rid] = {"gain_h": gain, "ecart": gap, "part": part(gain), "poids": weight(gain)}
    return {"jours": len(days), "heures": steady_hours, "pieces": out}

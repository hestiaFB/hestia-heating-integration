"""The gas the boiler burns now, shared between the rooms that heat now (1.2.0b27, PR 72).

1.2.0b28: what the boiler burns is read from Hestia Énergie (`gas_now`, gas_live.py), which reads the gas meters
live; only the share between the rooms is Hestia Chauffage's. Pure Python.
"""
from __future__ import annotations


def share(kw: float | None, heating: dict[str, float]) -> dict[str, float]:
    """The gas burnt now between the rooms that heat now, each by the power of its radiators (`heating`: room →
    weight). Empty when nothing burns or no room heats: the gas is then the hot water's, or the boiler's own."""
    total = sum(w for w in heating.values() if w and w > 0)
    if not kw or kw <= 0 or total <= 0:
        return {}
    return {room: round(kw * w / total, 2) for room, w in heating.items() if w and w > 0}

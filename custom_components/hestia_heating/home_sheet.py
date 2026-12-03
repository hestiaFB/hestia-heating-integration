"""« Ma maison » (socle 1.25): Chauffage reads the sheet at start and each time it changes (engine/home.py says what
for).

Chauffage writes nothing to it and keeps all its own settings: the sheet only fills what Chauffage has not been told.
A sheet that cannot be read leaves Chauffage as it was, never stopped.
"""
from __future__ import annotations

import logging

from homeassistant.helpers.dispatcher import async_dispatcher_connect

from . import socle
from .engine import home

_LOGGER = logging.getLogger(__name__)


async def async_read(hass) -> dict:
    try:
        return home.of_sheet(await socle.async_home(hass))
    except Exception:  # noqa: BLE001 - the sheet never keeps Chauffage from working
        _LOGGER.warning("Fiche « Ma maison » illisible : Hestia Chauffage continue sans elle", exc_info=True)
        return {}


async def async_follow(hass, coordinator):
    """The sheet now, then at each change (SIGNAL_HOME). Returns what stops listening."""
    coordinator.take_sheet(await async_read(hass))

    async def heard() -> None:
        coordinator.take_sheet(await async_read(hass))

    return async_dispatcher_connect(hass, socle.SIGNAL_HOME, heard)

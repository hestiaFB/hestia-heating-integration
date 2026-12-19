"""« Télécharger les diagnostics »: what Hestia Chauffage found, what it may do and what it did lately, in one file to
share in an issue.

The thermostats and the stove found (entity ids and their profile), the mode of the stove's pilot and its last
entries, the health watch, the plannings (their state and how many thermostats, not their names or hours), how long
the last build took. The prices, the place, the phone to notify and the surface are removed from the settings; no
person, no address, no reading of a meter.
"""
from __future__ import annotations

from typing import Any

from homeassistant.components.diagnostics import async_redact_data
from homeassistant.core import HomeAssistant
from homeassistant.loader import async_get_integration

from .const import DOMAIN

TO_REDACT = {"weather_place", "pilote_notifier", "prix_kwh", "granules_prix_sac", "surface_chauffee", "planning"}
# The pilot's last entries: enough to follow a morning, never the whole week.
JOURNAL_SHOWN = 30


def _plannings(model: dict | None) -> list[dict[str, Any]]:
    """Each planning Hestia: on trial or active, and how many thermostats it sets. Names and hours stay home."""
    return [{"actif": bool(p.get("actif")), "jours": p.get("jours"), "thermostats": len(p.get("thermostats") or ())}
            for p in ((model or {}).get("plannings") or {}).values()]


def _found(found) -> dict[str, Any]:
    stove = found.stove or {}
    return {
        "thermostats": [{"entity_id": c.get("entity_id"), "integration": c.get("platform"), "vt": bool(c.get("vt"))}
                        for c in found.climates],
        "poele": None if not stove else {"profil": getattr(stove.get("profile"), "id", stove.get("profile")), "roles": dict(stove.get("roles") or {}),
                                         "recopie": bool(stove.get("copie"))},
        "prise": found.plug, "prise_switch": found.plug_switch, "thermometre": found.house_sensor,
        "granules": dict(found.pellets), "scheduler": len(found.schedules),
        "extensions": dict(found.installed),
    }


async def async_get_config_entry_diagnostics(hass: HomeAssistant, entry) -> dict[str, Any]:
    c = entry.runtime_data
    integration = await async_get_integration(hass, DOMAIN)
    data = c.data or {}
    return {
        "version": integration.version,
        "reglages": async_redact_data(dict(c.settings), TO_REDACT),
        "plannings": _plannings(c.model),
        "trouve": _found(c.found),
        "pilote": {"mode": c.settings.get("pilote"), "simulateur": bool(c.settings.get("pilote_simulateur")),
                   "memoire": sorted(c.pilot_memory or {}),
                   "journal": list(c.pilot_journal or [])[-JOURNAL_SHOWN:]},
        "sante": c.health_memory or {},
        "ha_depuis": c.ha_since,
        "dernier_calcul_ms": c.last_build_ms,
        "pret": bool(data.get("pret")),
        "parties": sorted(data),
    }

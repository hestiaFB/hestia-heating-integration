"""Each source of heat or cold, read from its thermostat: what it is, what it does, why.

A source is a `climate` with a room temperature: a Versatile Thermostat first (its attributes say the demand, the
power, the window, the load shedding, the safety mode), else any thermostat or air conditioner. The stove's thermostat
is the Versatile Thermostat whose switch drives the stove: its power is the stove's, never counted as electricity.
"""
from __future__ import annotations

import re

from . import extensions

VT = "versatile_thermostat"
# A stove named in an entity, a device or a thermostat (« thermostat_poele », « Poêle du salon », « Pellet stove »).
STOVE_NAME = re.compile(r"po[eê]le|pellet|granul|stove|kachel|ofen", re.I)
PLUG_NAME = re.compile(r"prise|plug|socket|outlet|steckdose", re.I)
# The states of a source (the `etat` of `sources()` in the interface for the other bricks).
STATES = ("chauffe", "rafraichit", "repos", "arret", "inconnu")
# Presets as Versatile Thermostat names them, and the brick's words for them.
PRESETS = {"comfort": "confort", "boost": "boost", "eco": "éco", "frost": "hors gel", "away": "absence",
           "activity": "activité", "none": None, "sleep": "nuit", "home": "présence"}


def _number(value) -> float | None:
    try:
        return None if value is None or isinstance(value, bool) else float(value)
    except (TypeError, ValueError):
        return None


def _vt_part(attrs: dict, key: str) -> dict:
    part = attrs.get(key)
    return part if isinstance(part, dict) else {}


# A Versatile Thermostat seen without its platform (copied by Remote Home Assistant, as in a lab) still says what it is.
VT_ATTRIBUTES = ("vtherm_over_switch", "vtherm_over_climate", "vtherm_over_valve")


def is_vt(platform: str | None, attrs: dict) -> bool:
    """A Versatile Thermostat, by its platform or, when the platform is another one (a copy), by its own attributes."""
    return platform == VT or any(k in attrs for k in VT_ATTRIBUTES) or (
        isinstance(attrs.get("specific_states"), dict) and isinstance(attrs.get("preset_temperatures"), dict))


# What a thermostat may be said to drive in Réglages (1.0.0b3), when the guess is wrong: « plancher » for a floor or
# radiators fed with water.
KINDS = ("radiateur", "clim", "pac", "vanne", "plancher", "autre")
# The kinds a boiler feeds with water (1.2.0b27): in a house whose gas heats, their heat is the boiler's gas, never
# electricity.
WATER = ("vanne", "plancher")


def demand_of_action(points: list[tuple]) -> list[tuple]:
    """A thermostat's recorded `hvac_action` as its demand (1.2.0b27: a Versatile Thermostat over a radiator valve
    gives no `power_percent`, and the clock of its room drew no heating at all): 100 % while it heats, else 0 %; None
    where it said nothing."""
    return [(at, None if action in (None, "", "unknown", "unavailable") else
             100.0 if action in ("heating", "preheating") else 0.0) for at, action in points]


def kind(platform: str | None, attrs: dict) -> str:
    """« radiateur », « clim », « pac » (heats and cools), « vanne » or « autre »."""
    modes = [str(m) for m in attrs.get("hvac_modes") or []]
    heats, cools = any(m in ("heat", "heat_cool", "auto") for m in modes), "cool" in modes
    if heats and cools:
        return "pac"
    if cools:
        return "clim"
    if is_vt(platform, attrs):
        vt_type = _vt_part(attrs, "configuration").get("type")
        if vt_type == "over_valve" or attrs.get("is_over_valve"):
            return "vanne"
        return "radiateur"
    return "radiateur" if heats else "autre"


def underlying(attrs: dict) -> list[str]:
    """The entities a Versatile Thermostat drives (its switches, its climates, its valves)."""
    out: list[str] = []
    for key in ("vtherm_over_switch", "vtherm_over_climate", "vtherm_over_valve"):
        out += [str(e) for e in _vt_part(attrs, key).get("underlying_entities") or []]
    out += [str(e) for e in attrs.get("underlying_entities") or [] if str(e) not in out]
    return out


# A thermostat whose power sensor (chosen on its room's page, 1.2.0b18) reads at least this heats.
POWER_ON_W = 50.0


def watts(value, unit) -> float | None:
    """A power sensor's value in watts (W or kW)."""
    number = _number(value)
    if number is None:
        return None
    return number * 1000 if str(unit or "").strip().lower() == "kw" else number


def demand_of_power(points: list[tuple], unit) -> list[tuple]:
    """A power sensor's recorded values as a thermostat's demand (1.2.0b20, issue 38: the clock of a heat pump whose
    thermostat gives no demand drew no heating at all): 100 % while it reads `POWER_ON_W` or more, else 0 %; None
    where it said nothing."""
    out = []
    for at, value in points:
        w = watts(value, unit)
        out.append((at, None if w is None else 100.0 if w >= POWER_ON_W else 0.0))
    return out


def declared_watts(attrs: dict) -> float | None:
    """The power a Versatile Thermostat was told its radiator has (its `device_power`); None when it says none."""
    return _number(_vt_part(attrs, "power_manager").get("device_power"))


def state_of(state: str, attrs: dict) -> str:
    if state in ("unavailable", "unknown", None):
        return "inconnu"
    if state == "off":
        return "arret"
    action = attrs.get("hvac_action")
    if action in ("heating", "preheating"):
        return "chauffe"
    if action in ("cooling", "drying"):
        return "rafraichit"
    if action in ("idle", "off", "fan"):
        return "repos"
    # A thermostat that does not say what it does: its demand decides.
    demand = _number(attrs.get("power_percent"))
    if demand is not None:
        return "chauffe" if demand > 0 else "repos"
    return "repos"


def absent(attrs: dict) -> bool:
    """Whether Versatile Thermostat sees nobody (its presence sensor « off »): it then holds each preset at its
    « away » temperature (1.1.0b10, Frank, 28 November: Chambre A in confort at 18 °C, its comfort_away, not 19 °C)."""
    presence = _vt_part(attrs, "presence_manager")
    state = presence.get("presence_state", attrs.get("presence_state"))
    if state is not None:
        return str(state).lower() in ("off", "false", "not_home", "away")
    messages = _vt_part(attrs, "specific_states").get("messages") or ()
    return "target_temp_absence_detected" in messages


def preset_temperatures(presets: dict, away: bool = False) -> dict:
    """{preset: °C} as Versatile Thermostat applies them now: its « _away » temperatures while nobody is there."""
    out = {}
    for key, value in presets.items():
        if not key.endswith("_temp") or "_away" in key or _number(value) is None:
            continue
        name = key.removesuffix("_temp")
        held = _number(presets.get(f"{name}_away_temp")) if away else None
        out[name] = held if held is not None else _number(value)
    return out


def read(climate: dict) -> dict:
    """One source from one thermostat as the reader hands it ({entity_id, state, attributes, platform, name, room…})."""
    attrs = climate.get("attributes") or {}
    platform = climate.get("platform")
    vt = is_vt(platform, attrs)
    power = _vt_part(attrs, "power_manager")
    window = _vt_part(attrs, "window_manager")
    safety = _vt_part(attrs, "safety_manager")
    specific = _vt_part(attrs, "specific_states")
    presets = _vt_part(attrs, "preset_temperatures")
    away = absent(attrs)
    demand = _number(attrs.get("power_percent"))
    if demand is None:
        demand = _number(attrs.get("on_percent"))
        demand = None if demand is None else demand * 100
    watts = _number(power.get("mean_cycle_power"))
    if watts is None and _number(power.get("device_power")) is not None and _number(attrs.get("on_percent")) is not None:
        watts = _number(power.get("device_power")) * _number(attrs.get("on_percent"))
    state = state_of(climate.get("state"), attrs)
    # 1.2.0b18 (issue 38: a heat pump's thermostat that never says it heats): the power sensor chosen on its room's
    # page decides, and its watts show. Only read.
    measured = _number(climate.get("puissance_mesuree"))
    if measured is not None:
        watts = measured
        if state in ("chauffe", "repos"):
            state = "chauffe" if measured >= POWER_ON_W else "repos"
    return {
        "id": climate["entity_id"],
        "entite": climate["entity_id"],
        "nom": climate.get("name") or attrs.get("friendly_name") or climate["entity_id"],
        "integration": platform,
        "type": kind(platform, attrs),
        "piece": climate.get("room"),
        "etat": state,
        "mode": climate.get("state"),
        "action": attrs.get("hvac_action"),
        "preset": attrs.get("preset_mode") if attrs.get("preset_mode") not in (None, "none") else None,
        "temperature": _number(attrs.get("current_temperature")),
        "consigne": _number(attrs.get("temperature")),
        "consigne_haute": _number(attrs.get("target_temp_high")),
        "humidite": _number(attrs.get("current_humidity")),
        "demande_pct": None if demand is None else round(max(0.0, min(100.0, demand))),
        "puissance_w": None if watts is None else round(watts),
        "puissance_max_w": declared_watts(attrs),
        "puissance_capteur": climate.get("puissance"),
        "fenetre": window.get("window_state") == "on" or window.get("window_auto_state") == "on",
        "fenetre_capteur": window.get("window_sensor_entity_id"),
        "delestage": power.get("overpowering_state") == "on" or attrs.get("overpowering_state") == "on",
        "securite": safety.get("safety_state") == "on" or attrs.get("security_state") is True,
        # Which probe a safety is about (1.0.0b7, the stove's thermostat): Versatile Thermostat's delay and the last
        # time each of its probes spoke, the room's and the outdoor one.
        "securite_delai_min": _number(safety.get("safety_delay_min")),
        "sonde_piece_a": specific.get("last_temperature_datetime", attrs.get("last_temperature_datetime")),
        "sonde_dehors_a": specific.get("last_ext_temperature_datetime", attrs.get("last_ext_temperature_datetime")),
        "pente": _number(specific.get("temperature_slope", attrs.get("temperature_slope"))),
        # Versatile Thermostat's smoothed temperature: a puff of hot air on the probe does not move it.
        "temperature_lissee": _number(specific.get("ema_temp", attrs.get("ema_temp"))),
        "raison_arret": specific.get("hvac_off_reason"),
        "prereglages": preset_temperatures(presets, away),
        "absence": away,
        "sous_jacents": underlying(attrs) if vt else [],
        "prereglages_dispo": [str(m) for m in attrs.get("preset_modes") or [] if m not in (None, "none")],
        "vt": vt,
        "energie_stat": climate.get("energie"),
        # 1.4.0b1: what Versatile Thermostat says beyond its mode, and the extensions read on it (engine/extensions.py).
        "derogation": extensions.derogation(attrs) if vt else None,
        "force": extensions.forced(attrs) if vt else None,
        "muets": extensions.silent(attrs) if vt else [],
        "regulation": extensions.regulation(attrs) if vt else None,
        "energie_vt_kwh": extensions.total_energy(attrs) if vt else None,
        "smartpi": climate.get("smartpi"),
        "ihp": climate.get("ihp"),
        "granules_stat": None,
        "vu": climate.get("vu"),
    }


def is_stove_thermostat(source: dict, stove_entities: set[str], plug_switch: str | None = None) -> bool:
    """The stove's thermostat: a Versatile Thermostat that drives one of the stove's own entities (its switch or its
    climate), else one named after a stove. The setting in Réglages passes before both."""
    if not source.get("vt"):
        return False
    if any(e in stove_entities for e in source.get("sous_jacents") or []):
        return True
    return bool(STOVE_NAME.search(f"{source['entite']} {source['nom']}"))

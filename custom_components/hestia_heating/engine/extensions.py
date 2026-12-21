"""What Chauffage reads, and only reads, from two optional extensions of a thermostat (1.4.0b1, Frank, 21 Dec. 2026):

- SmartPI (`vtherm_smartpi`), a regulation of Versatile Thermostat that learns the room: its diagnostic sensor, named
  by the thermostat (`specific_states.regulation_diagnostics`), says how fast the radiator heats the room at full power,
  how long the room keeps its heat, how long it takes to react, and whether it is sure of it.
- Intelligent Heating Pilot (IHP), which starts the heating early so that the room is warm at the start of a comfort
  range: its sensors say when it will start, how fast the room rose in its preheatings, and how sure it is.

And from Versatile Thermostat itself, what it says beyond its mode: a timed preset or a set point changed by hand and
when it ends, a mode it forces (window, load shedding, motion, central mode), the radiators it drives that no longer
answer, who regulates it.

Plain Python. Chauffage never calls their services and never changes their settings: one brick per decision, the room
is learnt by them, Hestia says it in words. A shape it does not know (another schema) is left out, never guessed.
"""
from __future__ import annotations

from datetime import datetime

SMARTPI = "smartpi"
# The extension's integration (its repository's name), for Extensions; found also by its sensors.
SMARTPI_DOMAIN = "vtherm_smartpi"
SMARTPI_SCHEMA = 2
IHP = "intelligent_heating_pilot"
# IHP's sensors, by the end of their unique id (`<config entry>_<key>`), and its switch.
IHP_SENSORS = ("anticipated_start_time", "next_schedule_time", "global_learned_heating_slope",
               "contextual_learned_heating_slope", "prediction_confidence", "dead_time")
IHP_SWITCH = "preheating_enabled"
# The thermostat an IHP device aims at, in its configuration.
IHP_CLIMATE = "vtherm_entity_id"
# SmartPI's « not reliable yet » time constant.
TAU_UNKNOWN_MIN = 9999

# What SmartPI's learning waits for (`live.summary.waiting_for`), in words: « il attend … ».
WAITING = {
    "paused": "qu’on relance son apprentissage",
    "disturbance": "la fin d’une perturbation (poêle, cheminée)",
    "heating unavailable": "que le chauffage soit de nouveau disponible",
    "outdoor temperature": "une température extérieure",
    "larger temperature changes": "de plus grands écarts de température",
    "clearer heating response": "une chauffe plus nette",
    "night or cloudy period": "une nuit ou un temps couvert",
    "room settling": "que la pièce se stabilise",
    "confirming measurement": "une mesure qui confirme la précédente",
    "larger indoor-outdoor difference": "un temps plus froid",
    "steady setpoint": "une consigne qui ne bouge pas",
    "steady heating": "une chauffe plus régulière",
    "setpoint changes": "un changement de consigne",
    "consistent measurements": "des mesures plus régulières",
    "next heating stop": "le prochain arrêt de la chauffe",
}
STEPS = {"discovery": "découverte", "learning": "apprentissage", "ready": "maîtrisé", "to confirm": "à confirmer"}

# Versatile Thermostat's messages (`specific_states.messages`) that force the room away from what was asked, in words.
FORCED = {
    "target_temp_window_eco": "Éco forcé par Versatile Thermostat : fenêtre ouverte",
    "target_temp_window_frost": "Hors gel forcé par Versatile Thermostat : fenêtre ouverte",
    "target_temp_power": "Consigne réduite par Versatile Thermostat : délestage, le compteur est au maximum",
    "target_temp_central_mode": "Mode imposé par le mode central de Versatile Thermostat",
    "target_temp_activity_detected": "Consigne de présence : mouvement détecté",
    "target_temp_activity_not_detected": "Consigne réduite : aucun mouvement depuis un moment",
    "target_temp_absence_detected": "Consigne d’absence : personne à la maison",
    "safety_detected": "Versatile Thermostat est en sécurité : sa sonde ne répond plus",
}
# The regulation of a Versatile Thermostat (`function` of its over_switch / over_valve part).
REGULATION = {"tpi": None, "auto_tpi": "régulé par TPI auto", SMARTPI: "régulé par SmartPI"}


def _number(value) -> float | None:
    try:
        return None if value is None or isinstance(value, bool) else float(value)
    except (TypeError, ValueError):
        return None


def _part(d, *path):
    for key in path:
        d = d.get(key) if isinstance(d, dict) else None
    return d


# --- Versatile Thermostat ---------------------------------------------------------------------------------------------

def derogation(attrs: dict) -> dict | None:
    """A timed preset in force (`timed_preset_manager`, Versatile Thermostat 8.x and later): the preset, its end, whether
    it is a set point changed by hand (« dérogation manuelle », which a preset sent would cancel), and the preset that
    comes back after it. None when nothing is timed."""
    t = attrs.get("timed_preset_manager")
    if not isinstance(t, dict) or not t.get("is_active"):
        return None
    preset = t.get("preset")
    return {"mode": None if preset in (None, "none") or t.get("is_manual_override") else str(preset),
            "consigne": _number(attrs.get("temperature")) if t.get("is_manual_override") else None,
            "fin": t.get("end_time"), "main": bool(t.get("is_manual_override")),
            "reprise": t.get("original_preset") if t.get("original_preset") not in (None, "none") else None}


def forced(attrs: dict) -> str | None:
    """What Versatile Thermostat forces now, in words; None when nothing."""
    messages = _part(attrs, "specific_states", "messages") or attrs.get("messages") or ()
    for code in messages if isinstance(messages, (list, tuple)) else ():
        if code in FORCED:
            return FORCED[code]
    return None


def silent(attrs: dict) -> list[str]:
    """The entities Versatile Thermostat drives that are unavailable or unknown (`unavailable_underlying_entities`)."""
    raw = _part(attrs, "specific_states", "unavailable_underlying_entities")
    if raw is None:
        raw = attrs.get("unavailable_underlying_entities")
    return [str(e) for e in raw] if isinstance(raw, (list, tuple)) else []


def regulation(attrs: dict) -> str | None:
    """The regulation's code (`tpi`, `auto_tpi`, `smartpi`…), from the thermostat's own part."""
    for key in ("vtherm_over_switch", "vtherm_over_valve", "vtherm_over_climate"):
        f = _part(attrs, key, "function")
        if f:
            return str(f)
    if _part(attrs, "specific_states", "smartpi_learning_enabled") is not None:
        return SMARTPI
    if _part(attrs, "specific_states", "auto_tpi_state") == "on":
        return "auto_tpi"
    return None


def diagnostic(attrs: dict) -> str | None:
    """The entity of the regulation's diagnostic sensor (SmartPI's, or auto-TPI's), as the thermostat names it."""
    e = _part(attrs, "specific_states", "regulation_diagnostics")
    return str(e) if isinstance(e, str) and e.startswith("sensor.") else None


def total_energy(attrs: dict) -> float | None:
    """Versatile Thermostat's estimate of the energy its radiators used (`total_energy`, kWh)."""
    v = _part(attrs, "specific_states", "total_energy")
    return _number(v if v is not None else attrs.get("total_energy"))


# --- SmartPI ----------------------------------------------------------------------------------------------------------

def smartpi(entity_id: str, state: str | None, attrs: dict) -> dict | None:
    """What SmartPI learnt of the room, from its diagnostic sensor (`live`, schema 2): its heating speed at full power
    (°C an hour), how many hours the room keeps its heat (`1/b`), its dead time after a start (minutes), its step and
    whether its model is sure. None for another schema or no `live` block."""
    if not isinstance(attrs, dict) or attrs.get("schema_version") != SMARTPI_SCHEMA:
        return None
    live = attrs.get("live")
    if not isinstance(live, dict):
        return None
    model, summary = _part(live, "model") or {}, _part(live, "summary") or {}
    a = _number(model.get("a"))
    tau = _number(model.get("tau_min"))
    dead = _number(model.get("deadtime_heat_s"))
    confidence = str(model.get("confidence") or "")
    step = str(summary.get("step") or "")
    waiting = summary.get("waiting_for")
    return {
        "entite": entity_id,
        "etape": STEPS.get(step, step or None),
        "sur": confidence == "ab_ok" and step == "ready",
        # SmartPI gives `a` in °C a minute at full power.
        "gain_h": round(a * 60, 1) if a is not None and a > 0 else None,
        "garde_h": round(tau / 60, 1) if tau and tau < TAU_UNKNOWN_MIN and model.get("tau_reliable") is not False else None,
        "reagit_min": round(dead / 60) if dead and model.get("deadtime_heat_reliable") is not False else None,
        "attend": WAITING.get(waiting) if isinstance(waiting, str) else None,
        "progression": _number(summary.get("step_progress_percent")),
        "phase": state if state not in (None, "unknown", "unavailable") else None,
    }


# --- Intelligent Heating Pilot ----------------------------------------------------------------------------------------

def ihp(values: dict) -> dict | None:
    """IHP's device for a thermostat, from its sensors read by the reader ({key: state}): when it starts the next
    preheating, for which time, how fast the room rose (°C an hour), its dead time and its confidence (%), and
    whether its preheating is switched on."""
    if not values:
        return None
    start, target = _when(values.get("anticipated_start_time")), _when(values.get("next_schedule_time"))
    confidence = _number(values.get("prediction_confidence"))
    return {
        "entite": values.get("_entite"),
        "actif": values.get(IHP_SWITCH) != "off",
        "demarrage": start.isoformat() if start else None,
        "cible": target.isoformat() if target else None,
        "pente": _number(values.get("global_learned_heating_slope")),
        "pente_cible": _number(values.get("contextual_learned_heating_slope")),
        "temps_mort_min": _number(values.get("dead_time")),
        "confiance": round(confidence) if confidence is not None else None,
    }


def _when(value) -> datetime | None:
    if not isinstance(value, str) or value in ("unknown", "unavailable", ""):
        return None
    try:
        return datetime.fromisoformat(value)
    except ValueError:
        return None


def reads_hestia(preheat: dict | None, wake: str | None) -> bool | None:
    """Whether IHP aims at the comfort Hestia's planning has next (1.2.0b23's wake-up sensor): None when one of the two
    says nothing; False when they are more than five minutes apart (IHP reads another schedule or none)."""
    if not preheat or not preheat.get("cible") or not wake:
        return None
    a, b = _when(preheat["cible"]), _when(wake)
    if a is None or b is None or (a.tzinfo is None) != (b.tzinfo is None):
        return None
    return abs((a - b).total_seconds()) <= 300

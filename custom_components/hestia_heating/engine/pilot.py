"""The stove's pilot: what Hestia would do with the stove, next to what the house does. Plain Python: it says what to
send, the coordinator sends it, or not (docs/technique.md, « Le pilote du poêle »). « À l'ombre » (0.4) it sends
nothing. « Flamme » (0.5, an option the user switches on) it sets the stove's flame, and only that: starting,
stopping and the safeties stay with the house's own automations. « Entier » (0.7, an option too) it also starts and
stops the stove and keeps its safeties: engine/driver.py turns these decisions into the gestures. Its rules follow the stove automations that already run a real house (start manager, modulation, stop,
stop check, safeties and their watch), so that the two can be compared gesture by gesture.

The thermostat of the stove decides how much to heat (its demand, in %); the pilot turns it into the stove's gestures:

- Start: when the stove's thermostat steps up to boost (or turns on to heat while in boost) and the stove is off. A
  step, not a state: the stove never relights on its own. Refused when the thermostat is off, the stove's room is
  over 28 °C, the fire pot must be cleaned, the stove is in alarm or silent, or the house is already at the
  thermostat's set point. In the mild
  season (the house at 18 °C or more, until it falls under 18 °C; then allowed up to 19 °C) it judges the need
  (1.1.0b8, engine/mild.py): the stove's room carried to the end of the boost decides a start, no start (the boost
  then watched, and the stove lit later in it if the room would end too cold), or the question.
- Flame, in every burning state: the demand gives the flame (85 % → 5, 65 % → 4, 45 % → 3, else 2); the stove's
  current flame holds while it stays within the steps of the demand ± 7 points. Flame 1 when the room, carried 15
  minutes ahead on its rising slope, would pass its set point by 2 °C (Réglages, « Pièce trop chaude », 1.0; the
  house's own rule said 0.5 °C), and it stays at 1 while the room is at its set point: on the thermostat's smoothed temperature (`ema_temp`), as the house does. Since 1.2.0b14
  (Frank, 30 November: 18 writes a day) flame 1 is asked (Oui / Non, once a burn, only with the house at the stove's
  set point), else flame 2; without asking only 4 °C over, on the switch or in safety. Down at most every 20 minutes,
  straight to the step asked; up only 30 minutes after the stove's flame last changed, unless two steps apart. The stove's daily writes keep 4 orders aside,
  to be able to stop it.
- Stop: the thermostat at hors gel (frost), or off for 30 seconds (switched off from a known state with a preset, not
  restored off by a restart), or in its own safety. Never on the house's temperature (1.2.0b5, Frank, 29 November: the
  stove stopped at 17 h 02 in a boost planned until 21 h, the house at 21.46 °C for 21.5 °C; « on le coupe uniquement
  quand on passe en hors gel ou sur sécurité »): a house warm enough only refuses a start, and the flame follows the
  room. Checked by the stove's state, its smoke under 60 °C, or its plug under 70 W. Hors gel while the stove lights
  waits for its flame, 30 minutes at most (1.2.0b24); a boost of the planning ending within 45 minutes lights nothing.
- The thermostat in its own safety (1.0.0b7: Versatile Thermostat without news of a probe switches itself off). For
  the outdoor probe alone: not a stop, the flame at its lowest until the thermostat comes back, the stop only when it
  lasts 2 hours (the room is still watched). For the room's probe, or when the thermostat does not say which: the
  stop, as for a switch-off (the room is no longer watched). Its way back is not a step up: a stove stopped then waits
  for the next boost.
- Safety: an alarm that lasts 2 minutes, or the stove's room over 28 °C while it burns: cut (the thermostat off, then
  the stove). A stove silent for 15 minutes: say so, nothing else.
- A switch chosen in Réglages (« flamme au plus bas », like a switch that forces flame 1) asks for the lowest flame.
- The house through the stove's room (1.2.0b3, Frank, 29 November: the stove's set point « ne concerne que le salon »,
  the flame fell while the house was at 19 °C): the mean of the rooms the stove heats (Réglages; every heated room but
  its own by default) against the stove's set point, as the stop rule weighs the house. 1 °C under: flame 3 at least;
  2 °C under: flame 4 at least, whatever the stove's room asks. Never while one of them is at the stove's set point
  or over (1.2.0b4: the heat rises upstairs, the mean hid a bedroom at 23 °C). Their own set points are not the measure: their
  radiators hold them, and the stove is there to take over from them. The stove's room may then go over its set point
  up to its ceiling (the « Pièce trop chaude » gap, 2 °C): there the flame goes back to 1 as before.

In « flamme » mode (`steer()`): one order at a time (number.set_value on the stove's flame, as the house's
modulation does), checked 5 minutes later; again at most every 10 minutes while the flame has not followed; 12 orders
a day at most from Hestia, on top of the 4 the stove's own daily writes keep aside. A flame changed without Hestia
(another automation still sets it), or 3 orders not followed in a day: Hestia lets go of the flame until the next day.
Never a stove copied from another house (a lab).
"""
from __future__ import annotations

from datetime import datetime, timedelta

from . import mild as mild_season, reach, tuning
from .phrases import degrees, hour, number

# The figures below are the defaults: since 1.0.0b3 each one may be set in Réglages › Avancé (engine/tuning.py, which
# the code reads at the time it decides). The demand's steps, from the highest: (lowest demand, flame).
STEPS = ((85, 5), (65, 4), (45, 3), (0, 2))
MARGIN = 7                      # points of demand around the current step
AHEAD_H, OVER_C = 0.25, 2.0     # flame 1 when the room would pass its set point by 2 °C in 15 min (Réglages)
OVER_LIMITS = (0.5, 5.0)
RAISE_EVERY = timedelta(minutes=30)
WRITES_KEPT, WRITES_DEFAULT = 4, 20
CEILING_OVER_C = 1.0            # a room the stove heats well, this much over what it can expect from it: no push
HOUSE_MODES = ("non", "suggestion", "oui")   # « Le poêle chauffe aussi les autres pièces » (1.2.0b6)
HELD = timedelta(minutes=2)     # an alarm, or a house warm enough, counts once it lasts 2 minutes
OFF_HELD = timedelta(seconds=30)
SILENT = timedelta(minutes=15)
START_SHOWN, ASK_SHOWN = timedelta(minutes=10), timedelta(minutes=15)
STEP_WAIT = timedelta(minutes=10)  # a step to boost waits this long for a silent stove's state (1.2.0b9)
OVERHEAT_C = 28.0               # the stove's room
GAP_C = 1.0                     # the house must be this much under the set point to keep the stove (any gap in boost)
MILD_ON_C, MILD_OFF_C = 18.0, 19.0
STOP_SMOKE_C, STOP_PLUG_W, HOT_PLUG_W = 60, 70, 60
BURNING = ("allumage", "chauffe", "nettoyage")
MODES = ("ombre", "flamme", "entier", "eteint")
# « Flamme » mode: an order is checked after CONFIRM; one not followed is sent again after RESEND at the earliest;
# GAP between two orders; HESTIA_WRITES orders a day at most; FAILS orders not followed and Hestia lets go for the day.
CONFIRM, RESEND, GAP = timedelta(minutes=5), timedelta(minutes=10), timedelta(minutes=3)
HESTIA_WRITES, FAILS = 12, 3
ACTS = ("demarrer", "demander", "refuser", "flamme", "arreter", "couper", "alerter")
# What a decision looks like on the panel.
TONE = {"demarrer": "stove", "flamme": "stove", "garder": "stove", "arreter": "calm", "couper": "alert",
        "alerter": "alert", "refuser": "act", "demander": "act", "attendre": "off"}


def _step(demand: float) -> int:
    # The steps come from Réglages › Avancé (1.0.0b3), STEPS being their defaults.
    steps = tuning.steps()
    return next((flame for low, flame in steps if demand >= low), steps[-1][1])


def flame_for(demand: float | None, current: int | None) -> int | None:
    """The flame the demand asks for, kept at `current` while the steps of the demand ± 7 points surround it."""
    if demand is None:
        return None
    margin = tuning.get("marge")
    if current is not None and 2 <= current <= 5 and _step(demand - margin) <= current <= _step(demand + margin):
        return current
    return _step(demand)


def _iso(value) -> datetime | None:
    """A time kept in the memory, or said by an entity. One without its time zone is dropped (1.2.0b24): compared with
    the time now, it would stop every decision of the pilot; Hestia always writes it, so only a damaged memory lacks it."""
    if isinstance(value, datetime):
        return value if value.tzinfo is not None else None
    try:
        at = datetime.fromisoformat(value) if value else None
    except (TypeError, ValueError):
        return None
    return at if at is None or at.tzinfo is not None else None


def _held(mem: dict, key: str, active: bool, since: str | None, now: datetime) -> datetime | None:
    """Since when a condition holds: the entity's own change when known, else the first look that saw it."""
    if not active:
        mem[key] = None
        return None
    start = _iso(since) or _iso(mem.get(key)) or now
    mem[key] = start.isoformat()
    return start


def _stale_probe(thermostat: dict, now: datetime) -> str | None:
    """The probe a Versatile Thermostat in safety has no news of: « piece » (its room's, checked first: the stove
    must not burn blind), « dehors » (the outdoor one alone), or None when it does not say."""
    delay = timedelta(minutes=float(thermostat.get("securite_delai_min") or 60))
    room_at, out_at = _iso(thermostat.get("sonde_piece_a")), _iso(thermostat.get("sonde_dehors_a"))
    if room_at is None or (room_at.tzinfo is None) != (now.tzinfo is None):
        return None
    if now - room_at >= delay:
        return "piece"
    if out_at is not None and (out_at.tzinfo is None) == (now.tzinfo is None) and now - out_at >= delay:
        return "dehors"
    return None


def _duration(minutes: float | None) -> str:
    """« 2 h », « 1 h 30 », « 45 min »."""
    total = int(minutes or 0)
    hours, rest = divmod(total, 60)
    if not hours:
        return f"{rest} min"
    return f"{hours} h" + (f" {rest:02d}" if rest else "")


def warm_enough(house_c: float | None, target_c: float | None, preset: str | None) -> bool:
    """The house no longer needs the stove: not 1 °C under the set point (not under it at all in boost). An unknown
    house temperature counts as warm, like the house's own rule: no stove on a guess."""
    if house_c is None or target_c is None:
        return True
    return not (target_c - house_c > tuning.get("arret_ecart_c") or (preset == "boost" and target_c > house_c))


def decide(stove: dict, thermostat: dict | None, memory: dict | None, now: datetime,
           house_c: float | None = None, low: str | None = None, over_c: float | None = None,
           outlook: dict | None = None, whole: dict | None = None,
           fan_follows: bool = False) -> tuple[dict, dict, list[dict]]:
    """(the decision, the new memory, the day's events: what Hestia would do and what the house did). `house_c`: the
    house's temperature (the sensor chosen in Réglages, else the average of its rooms). `low`: the name of the switch
    that asks for the lowest flame, when it is on. `over_c`: how far over its set point the stove's room is too hot
    (Réglages, else 2 °C). `outlook` (1.1.0b8): what the mild season reads ahead, {"fin": when the planning takes
    the thermostat out of boost, "heures": Hestia Weather's hourly forecast, "dehors_c": outside now}. `whole`
    (1.2.0b3): the rooms the stove heats, {"c": their mean, "pieces": their names}. `fan_follows` (1.2.0b10): the fan
    « Automatique, par Hestia » follows the flame, so the flame keeps the day's last order for the fan."""
    mem = {k: v for k, v in (memory or {}).items() if k not in ("jour", "demarrages", "cible", "hausse")}
    events: list[dict] = []
    at = hour(now)
    state, flame_set = stove.get("etat"), stove.get("flamme_reglee")
    burning = state in BURNING
    lo, hi = stove.get("flamme_min") or 1, stove.get("flamme_max") or 5

    # What the house did since the last look: the stove's state and its flame, seen from outside.
    before_state, before_flame = mem.get("etat"), mem.get("reglee")
    # A silent moment (the cloud) is not a change of the stove: compare with the last state it said.
    known_before = mem.get("etat_connu", before_state) if before_state == "inconnu" else before_state
    house_did = None
    if known_before in ("eteint", "alarme") and burning:
        house_did = "demarre"
    elif known_before in BURNING and state in ("extinction", "eteint"):
        house_did = "eteint"
    elif before_flame is not None and flame_set is not None and flame_set != before_flame and burning:
        house_did = "flamme"
    if before_flame is not None and flame_set is not None and flame_set != before_flame:
        mem["reglee_a"] = now.isoformat()
    mem.update(etat=state, reglee=flame_set)
    if state not in BURNING and state != "inconnu":
        mem["flamme1"] = mem["baisse_depuis"] = None   # the answer about flame 1 holds for one burn
    if state != "inconnu":
        mem["etat_connu"] = state
    flame_since = _iso(stove.get("flamme_depuis")) or _iso(mem.get("reglee_a"))
    alarm = bool(stove.get("alarme")) or state == "alarme"
    alarm_since = _held(mem, "alarme_a", alarm, stove.get("alarme_depuis"), now)
    silent = state == "inconnu" and not stove.get("a_traduire")
    silent_since = _held(mem, "muet", silent, stove.get("depuis"), now)

    if not thermostat:
        decision = _decision("attendre", "Pas de thermostat",
                             "Le pilote suit le thermostat du poêle : choisissez-le dans Réglages.", None, stove)
        return decision, mem, events

    preset, mode = thermostat.get("preset"), thermostat.get("mode")
    demand, room, target_c, slope = (thermostat.get("demande_pct"), thermostat.get("temperature"),
                                     thermostat.get("consigne"), thermostat.get("pente"))
    # The flame reads the smoothed temperature (a puff of hot air on the probe once cost two orders); the overheat
    # safety reads the live one.
    smooth = thermostat.get("temperature_lissee")
    smooth = room if smooth is None else smooth
    before_preset, before_mode = mem.get("preset"), mem.get("mode")
    mem.update(preset=preset, mode=mode)
    # A real switch-off only: from a known state with a preset, not the way back from a restart or a reload.
    if mode == "off" and before_mode != "off":
        mem["arret_vrai"] = before_mode not in (None, "unavailable", "unknown") and before_preset is not None
    elif mode != "off":
        mem["arret_vrai"] = None
    # The thermostat in its own safety (1.0.0b7): Versatile Thermostat, without news of a probe for its delay (on
    # 25 November the outdoor station, still for an hour), switches itself off until the probe speaks again. The
    # outdoor probe alone is not a switch-off: the flame goes to its lowest, and the stove stops only when the safety
    # lasts. The room's probe, or a safety that does not say which: a switch-off (Frank, 25 November: « si la
    # température intérieure est figée, il vaut mieux mettre en sécurité »).
    safety = bool(thermostat.get("securite"))
    safety_since = _held(mem, "securite_a", safety, None, now)
    probe = _stale_probe(thermostat, now) if safety else None
    if not safety:
        mem["securite_sonde"] = None
    elif probe == "piece" or mem.get("securite_sonde") == "piece":
        mem["securite_sonde"] = "piece"
    elif probe == "dehors" or mem.get("securite_sonde") == "dehors":
        mem["securite_sonde"] = "dehors"     # kept for the episode: the probe may speak a moment before it comes back
    else:
        mem["securite_sonde"] = "inconnue"
    outdoor_only = mem["securite_sonde"] == "dehors"
    # Its way back (on, in the preset it had) is not a step up: the stove never relights on its own.
    seen_safe = _iso(mem.get("securite_vue"))
    if safety:
        mem["securite_vue"] = now.isoformat()
    back_from_safety = not safety and seen_safe is not None and now - seen_safe <= HELD
    safety_long = bool(outdoor_only and safety_since and now - safety_since >= tuning.minutes("securite_max_min"))
    off_since = _held(mem, "arret_a", mode == "off" and bool(mem.get("arret_vrai")) and not outdoor_only, None, now)
    # Hors gel stops the burn it finds (1.0.0b5), as the house's own « Arrêt » does: on the step to hors gel while the
    # stove burns, kept while the preset stays and the stove is not yet off. A stove lit later by hand, its thermostat
    # still in hors gel (or back in hors gel after a restart), is not stopped for it: Hestia puts it in boost.
    # A thermostat without a preset for a moment (unavailable, a restart) keeps the wish.
    if state in ("eteint", "alarme") or preset not in (None, "frost"):
        mem["gel_vrai"] = None
    elif preset == "frost" and before_preset not in (None, "frost"):
        mem["gel_vrai"] = True
    lit_in_frost = preset == "frost" and not mem.get("gel_vrai")
    wants_off = ((preset == "frost" and not lit_in_frost) or bool(off_since and now - off_since >= OFF_HELD)
                 or safety_long)
    overheat_c = tuning.get("surchauffe_c")
    overheat = room is not None and room > overheat_c
    # The fire pot, counted by Hestia (engine/granules.py): full, the next start waits for « J'ai nettoyé ».
    fire_pot = (stove.get("conso") or {}).get("brasier") or {}
    # Hors gel's set point asks for no heat: the warm-enough rule is for boost and the other presets. It only refuses a
    # start (1.2.0b5): a burning stove is never stopped on the house's temperature.
    warm = warm_enough(house_c, target_c, preset) and not lit_in_frost
    mem.pop("assez_chaud", None)
    mild_c = tuning.get("saison_douce_c")
    mild = not (house_c is not None and house_c < (mild_c + 1 if not mem.get("saison_douce", True) else mild_c))
    mem["saison_douce"] = mild
    # The mild season judged on the need (1.1.0b8, engine/mild.py): the room's readings while the stove is off, and
    # the boost Hestia watches when it did not light the stove.
    outlook = outlook or {}
    out_now = outlook.get("dehors_c")
    mem["releves"] = mild_season.remember(mem.get("releves"), now, room, out_now, burning)
    watch = mem.get("veille") or None
    watch_end = _iso((watch or {}).get("fin"))
    if watch and (preset != "boost" or mode == "off" or burning or watch_end is None or now >= watch_end):
        mem["veille"] = watch = None
    house_text = (f"la maison est à {degrees(house_c)}" if house_c is not None
                  else "la température de la maison est inconnue")

    # The step up to boost (or on to heat, in boost), the stove off or lit by the house in the same moment.
    start = None
    # 1.2.0b9 (Frank, 29 November, 19 h 42): a thermostat Versatile Thermostat restores after a restart (off without a
    # preset while it loads, then boost) is not a step; nor a step while the stove has not spoken yet (its cloud a few
    # seconds behind): that step waits for the stove's state, 10 minutes at most, and a stove silent for less than
    # « poêle muet après » never refuses a start, never locks its thermostat.
    stepped = ((before_preset is not None and before_preset != "boost" and preset == "boost") or (
        before_mode is not None and before_mode != "heat" and before_preset is not None and mode == "heat"
        and preset == "boost")) and not (safety or back_from_safety)
    long_silent = bool(silent and silent_since and now - silent_since >= tuning.minutes("muet_min"))
    waiting = _iso(mem.get("pas_attendu"))
    if waiting and (now - waiting > STEP_WAIT or preset != "boost" or mode != "heat"):
        mem["pas_attendu"] = waiting = None
    if stepped and silent and not long_silent:
        mem["pas_attendu"] = waiting = waiting or now
        stepped = False
    elif waiting and not silent:
        mem["pas_attendu"] = None
        stepped = not (safety or back_from_safety)
    if isinstance(mem.get("pas_attendu"), datetime):
        mem["pas_attendu"] = mem["pas_attendu"].isoformat()
    # Watching a boost (1.1.0b8): the room carried to its end now says the stove is needed (an evening colder than
    # forecast). Not while the question waits for the person, nor too close to the end of the boost.
    woke = None
    asking = bool(((mem.get("conduite") or {}).get("question") or {}).get("sujet") == "saison")
    if watch and not stepped and not asking and state == "eteint" and now <= watch_end - mild_season.LAST_START:
        woke = _ahead(room, target_c, now, watch_end, outlook, mem)
        if woke["verdict"] != "allumer":
            woke = None
    # A boost of the planning too short to be worth a start (1.2.0b24, Frank, 3 December, after a plugin for pellet
    # stoves that never stops one before 30 minutes): the stove would spend it lighting.
    boost_end = outlook.get("fin") if isinstance(outlook.get("fin"), datetime) else None
    short_min = tuning.get("boost_court_min")
    short_end = boost_end if (boost_end and short_min and boost_end - now < timedelta(minutes=float(short_min))) else None
    if (stepped or woke) and state != "extinction" and (not burning or known_before in ("eteint", "alarme")):
        if woke:
            mem["veille"] = None    # one start from a watch, whatever comes of it
        refusal = None
        if mode == "off":
            refusal = "le thermostat est éteint"
        elif overheat:
            refusal = (f"la pièce du poêle est à {degrees(room)}, au-dessus de {degrees(overheat_c)} : il éteindrait "
                       "son thermostat")
        elif fire_pot.get("a_nettoyer"):
            refusal = (f"le brasier est à nettoyer ({number(fire_pot.get('kg') or 0, 1)} kg brûlés depuis le dernier "
                       "nettoyage) : il éteindrait son thermostat")
        elif alarm:
            refusal = (f"le poêle est en alarme ({stove.get('alarme_texte') or 'alarme'}) : il éteindrait son "
                       "thermostat")
        elif long_silent:
            refusal = "le poêle ne répond pas : il éteindrait son thermostat"
        elif stepped and short_end:
            refusal = (f"il finit à {hour(short_end)}, dans moins de {number(tuning.get('boost_court_min'), 0)} "
                       "minutes : le poêle passerait ce temps à s’allumer")
        elif warm:
            refusal = f"{house_text} pour {degrees(target_c)} visés"
        if refusal:
            start = _decision("refuser", "Pas de démarrage", f"Le thermostat est passé en boost, mais {refusal}.",
                              None, stove)
            mem.update(refus={"a": now.isoformat(), "texte": start["texte"]}, demarrage=None, demande=None)
        elif woke:
            start = _decision("demarrer", "Démarrer le poêle", f"Le thermostat est en boost jusqu’à {hour(watch_end)}"
                              f" et {woke['texte']} : le pilote allumerait le poêle.", None, stove)
            mem.update(demarrage=now.isoformat(), demande=None, refus=None)
        elif mild:
            end = (outlook.get("fin") if isinstance(outlook.get("fin"), datetime) else None) \
                or now + mild_season.DEFAULT_SPAN
            ahead = _ahead(room, target_c, now, end, outlook, mem)
            verdict, seen = ahead["verdict"], ahead["texte"]
            season = f"saison douce ({house_text}, {degrees(mild_c)} ou plus)"
            if verdict == "allumer":
                start = _decision("demarrer", "Démarrer le poêle", f"Le thermostat est passé en boost à {at}, en "
                                  f"{season}, et {seen} : le pilote l’allumerait sans demander.", None, stove)
                mem.update(demarrage=now.isoformat(), demande=None, refus=None)
            elif verdict == "sans_besoin":
                mem["veille"] = {"fin": end.isoformat(), "a": now.isoformat()}
                start = _decision("refuser", "Pas besoin du poêle", f"Le thermostat est passé en boost, mais pas "
                                  f"besoin du poêle : {seen}. Hestia garde le boost et surveille : il allumera le "
                                  f"poêle si la pièce descend trop d’ici {hour(end)}.", None, stove)
                mem.update(refus={"a": now.isoformat(), "texte": start["texte"]}, demarrage=None, demande=None)
            else:
                mem["veille"] = {"fin": end.isoformat(), "a": now.isoformat()}
                start = _decision("demander", "Démarrer ?", f"Le thermostat est passé en boost à {at}, en {season}, "
                                  f"et {seen}. Le pilote vous demanderait d’abord votre accord ; sans réponse en "
                                  f"{number(tuning.get('reponse_min'), 0)} min, il garderait le boost et "
                                  f"surveillerait la pièce jusqu’à {hour(end)} : il allumerait le poêle si elle "
                                  "descendait trop.", None, stove)
                mem.update(demande=now.isoformat(), demarrage=None, refus=None)
        else:
            start = _decision("demarrer", "Démarrer le poêle", f"Le thermostat est passé en boost à {at}, le poêle "
                              "est éteint : le pilote l’allumerait.", None, stove)
            mem.update(demarrage=now.isoformat(), demande=None, refus=None)
    asked, confirm, refused = _iso(mem.get("demarrage")), _iso(mem.get("demande")), mem.get("refus") or {}

    lighting_since = _held(mem, "allumage_a", state == "allumage", stove.get("depuis"), now)
    wait_min = tuning.get("allumage_fini_min")
    lighting_until = lighting_since + timedelta(minutes=float(wait_min)) if lighting_since and wait_min else None
    lighting_hold = bool(lighting_until and now < lighting_until and wants_off and preset == "frost"
                         and not safety_long and not (off_since and now - off_since >= OFF_HELD))

    # 1. Safety: an alarm that lasts, a room too hot while the stove burns.
    cut = None
    if alarm and alarm_since and now - alarm_since >= tuning.minutes("alarme_min") and (burning or mode != "off"):
        cut = (f"Le poêle est en alarme ({stove.get('alarme_texte') or 'alarme'}) depuis "
               f"{number(tuning.get('alarme_min'), 0)} minutes.")
    elif overheat and burning:
        cut = f"La pièce du poêle est à {degrees(room)}, au-dessus de {degrees(overheat_c)}."
    if cut:
        decision = _decision("couper", "Couper le poêle", cut + " Le pilote éteindrait son thermostat, puis le poêle.",
                             None, stove)
    # 2. A silent stove: say so (its plug tells whether it still heats).
    elif silent and silent_since and now - silent_since >= tuning.minutes("muet_min"):
        plug = stove.get("prise_w")
        tail = ("" if plug is None else f" Sa prise tire {number(plug, 0)} W : il chauffe encore." if plug > tuning.get("prise_brule_w")
                else " Sa prise est au repos.")
        decision = _decision("alerter", "Poêle injoignable", f"Le poêle ne répond plus depuis "
                             f"{number(tuning.get('muet_min'), 0)} minutes : le pilote vous préviendrait." + tail,
                             None, stove)
    # 3a. Hors gel while the stove lights (1.2.0b24, Frank, 3 December): stopping it before its flame takes wears the
    #     igniter and dirties the fire pot; the stop waits for the flame (« chauffe »), at most « allumage_fini_min »
    #     after the lighting began. Only for hors gel: a thermostat off or in safety, an alarm or a hot room stop at once.
    elif lighting_hold:
        decision = _decision("attendre", "Arrêt après l’allumage", "Le thermostat est passé hors gel pendant "
                             f"l’allumage : le pilote laisse la flamme prendre, puis arrête le poêle, à "
                             f"{hour(lighting_until)} au plus tard.", None, stove)
        decision["arret_apres_allumage"] = lighting_until.isoformat()
    # 3. Stop: the thermostat says hors gel, is off or in its own safety; never the house's temperature (1.2.0b5). A
    #    stove that burnt at the last word it said counts as burning (the stop waits 2 minutes for its state, then
    #    sends anyway).
    elif (burning or (silent and known_before in BURNING)) and wants_off:
        why = ("Le thermostat est passé hors gel." if preset == "frost" and not safety_long
               else f"Le thermostat est en sécurité depuis {_duration(tuning.get('securite_max_min'))} : la sonde "
                    "dehors ne donne plus de nouvelles." if safety_long
               else "Le thermostat est en sécurité : la sonde de la pièce ne donne plus de nouvelles."
               if wants_off and mem["securite_sonde"] == "piece"
               else "Le thermostat est en sécurité, sans dire quelle sonde ne donne plus de nouvelles : Hestia "
                    "l’arrête par prudence." if wants_off and mem["securite_sonde"] == "inconnue"
               else "Le thermostat est éteint.")
        decision = _decision("arreter", "Arrêter le poêle", why + f" Il éteindrait le poêle "
                             f"({number(tuning.get('arret_ordres'), 0)} tentatives au plus), puis vérifierait l’arrêt : "
                             f"son état, ses fumées sous {degrees(tuning.get('fumees_froides_c'))} ou sa prise sous "
                             f"{number(tuning.get('prise_repos_w'), 0)} W.", None, stove)
    # 4. Start, on the step up only (shown a few minutes, while the stove lights).
    elif start and not burning:
        decision = start
    elif not burning and asked and now - asked < START_SHOWN:
        decision = _decision("demarrer", "Démarrer le poêle",
                             f"Démarrage demandé à {hour(asked)} : le poêle devrait s’allumer.", None, stove)
    elif not burning and confirm and now - confirm < ASK_SHOWN and preset == "boost":
        decision = _decision("demander", "Démarrer ?", "Saison douce : le pilote attendrait votre accord, demandé à "
                             f"{hour(confirm)}.", None, stove)
    elif not burning and _iso(refused.get("a")) and now - _iso(refused["a"]) < START_SHOWN:
        decision = _decision("refuser", "Pas de démarrage", refused.get("texte") or "", None, stove)
    # 5. The flame, in every burning state, unless the stove reports an alarm.
    elif burning and alarm:
        decision = _decision("garder", f"Flamme {flame_set}" if flame_set else "Flamme",
                             f"Le poêle signale une alarme ({stove.get('alarme_texte') or 'alarme'}) : le pilote ne "
                             f"touche plus à la flamme, et coupe si elle dure {number(tuning.get('alarme_min'), 0)} "
                             "minutes.", flame_set, stove)
    elif burning:
        decision = _flame(stove, now, demand, smooth, target_c, slope, flame_set, flame_since, lo, hi, low,
                          OVER_C if over_c is None else over_c, mem["securite_sonde"], whole, fan_follows,
                          house_c, mem.get("flamme1"), _iso(mem.get("baisse_depuis")))
        mem["baisse_depuis"] = decision.pop("baisse_depuis", None)
        if decision.get("question_flamme1"):
            mem["flamme1"] = {"etat": "demande", "a": now.isoformat()}
    else:
        decision = _rest(stove, state, preset, wants_off, silent)

    # 6. The journal: a new gesture of Hestia, a gesture of the house, and whether they agree.
    before = mem.get("dernier") or ""
    if start and burning:
        events.append({"heure": at, "qui": "hestia", "texte": _would(start), "accord": None})
    if house_did:
        events.append(_house_event(house_did, at, flame_set, decision, before, asked, confirm, now))
    key = f"{decision['action']}:{decision.get('flamme')}"
    if decision["action"] in ACTS and key != before:
        events.insert(0, {"heure": at, "qui": "hestia", "texte": _would(decision), "accord": None})
    mem["dernier"] = key
    # « En suggestion » (1.2.0b6): what Hestia would do for the other rooms, once each time it changes.
    hint = decision.get("pour_maison") or {}
    said = f"{hint.get('flamme')}" if hint.get("suggestion") else None
    if said and said != mem.get("maison_dit"):
        events.insert(0, {"heure": at, "qui": "hestia", "texte": hint["texte"], "accord": None})
    mem["maison_dit"] = said
    # The probe the stove's thermostat is in safety for (1.0.0b7), for the stove's sentence.
    decision["securite"] = mem.get("securite_sonde")
    # The boost Hestia watches without the stove (1.1.0b8), for the stove's sentence and card.
    decision["veille"] = {"fin": mem["veille"]["fin"]} if mem.get("veille") else None
    if decision["veille"] and decision["action"] == "attendre" and state == "eteint" and _iso(decision["veille"]["fin"]):
        decision["texte"] = (f"Le poêle est éteint. Le thermostat est en boost jusqu’à "
                             f"{hour(_iso(decision['veille']['fin']))} : pas besoin du poêle pour l’instant, le pilote "
                             "surveille la pièce et l’allumerait si elle descendait trop.")
    return decision, mem, events


def _ahead(room, target_c, now: datetime, end: datetime, outlook: dict, mem: dict) -> dict:
    """The stove's room carried to the end of the boost without the stove, and what it says (engine/mild.py)."""
    if room is None:
        return {"verdict": "demander", "fin_c": None, "texte": "la température de la pièce du poêle est inconnue"}
    out_now = outlook.get("dehors_c")
    k = mild_season.pace(mem.get("releves"), out_now)
    end_c = mild_season.carry(room, now, end, outlook.get("heures"), k, out_now)
    need, fine = tuning.get("douce_besoin_c"), tuning.get("douce_sans_besoin_c")
    verdict = mild_season.judge(target_c, room, end_c, need, min(fine, need))
    text = (f"la pièce du poêle est à {degrees(room)} et serait à {degrees(end_c)} à {hour(end)} sans le poêle"
            + (f", pour {degrees(target_c)} visés" if target_c is not None else ""))
    return {"verdict": verdict, "fin_c": end_c, "texte": text}


def house_need(whole: dict | None, target_c: float | None) -> dict | None:
    """What the rooms the stove heats ask of it (1.2.0b6), against what each can expect from the stove: the stove's
    set point plus its learned gap (engine/reach.py; heat rises, far rooms stay under), never its own set point (eco by
    day in the bedrooms). Each room's lack, one hour ahead on its slope, counts by how much the stove heats it; their
    weighted mean gives flame 3 (`maison_ecart_c`) or 4 (`maison_fort_c`). One room the stove heats well, more than
    1 °C over what it can expect: nothing. {"flamme", "ecart", "texte"} or None."""
    gap_on = tuning.get("maison_ecart_c")
    if not whole or not gap_on or target_c is None:
        return None
    total = lack_sum = 0.0
    worst = None
    for r in whole.get("pieces") or []:
        w, t = r.get("poids") or 0.0, r.get("t")
        if w <= 0 or t is None:
            continue
        aim = target_c + (r["ecart"] if r.get("ecart") is not None else reach.GAP_FIRST)
        if w >= 0.5 and t > aim + CEILING_OVER_C:
            return None
        lack = max(-CEILING_OVER_C, min(4.0, aim - (t + max(r.get("pente") or 0.0, 0.0))))
        total += w
        lack_sum += w * lack
        if lack > 0 and (worst is None or w * lack > worst[0]):
            worst = (w * lack, r, aim)
    if not total or worst is None:
        return None
    gap = round(lack_sum / total, 1)
    if gap < gap_on:
        return None
    _, room, aim = worst
    flame = 4 if gap >= tuning.get("maison_fort_c") else 3
    return {"flamme": flame, "ecart": gap,
            "texte": f"{room['nom']} est à {degrees(room['t'])} et peut attendre {degrees(round(aim, 1))} du poêle"}


def _flame(stove, now, demand, room, target_c, slope, flame_set, flame_since, lo, hi, low=None, over_c=OVER_C,
           safety=None, whole=None, fan_follows=False, house_c=None, low_answer=None, down_since=None) -> dict:
    """The flame, from the stove's current one: the house's modulation, step by step. `safety`: the probe the stove's
    thermostat is in safety for (« dehors », « piece », « inconnue »), or None. `whole`: the rooms the stove heats
    (1.2.0b6): while they are under what they can expect from the stove, the flame stays high enough to heat them
    through the stove's room, up to its ceiling; only said (`pour_maison.suggestion`) unless their mode is « oui ».

    Flame 1 on request (1.2.0b14, Frank, 30 November: « on est à 18 écritures par jour… enlever le palier 1, le mettre
    à la demande, avec oui non »): the lowest flame is 2. The stove's room too hot asks « Passer en flamme 1 ? », only
    with the house at its set point (`flamme1_maison_c`), once a burn (`low_answer`: the answer, kept by decide); no
    answer or Non: flame 2. Flame 1 without asking: the switch « flamme au plus bas », the thermostat in safety, or
    the room `flamme1_auto_c` over its set point. Down at most every `baisser_min`, straight to the step asked."""
    current = flame_set
    hot, forced, why = False, False, ""
    asked = house_need(whole, target_c) if (whole or {}).get("mode") != "non" else None
    acting = (whole or {}).get("mode") == "oui"
    need = asked if acting else None
    floor = min(max(lo, 2), hi)
    answer = (low_answer or {}).get("etat")
    if safety == "dehors":
        hot, forced, why = True, True, ("Le thermostat du poêle est en sécurité : la sonde dehors ne donne plus de "
                                        "nouvelles. La pièce reste surveillée : flamme au plus bas jusqu’à son retour ; "
                                        f"le poêle s’arrête si ça dure {_duration(tuning.get('securite_max_min'))}.")
    elif safety:
        hot, forced, why = True, True, "Le thermostat du poêle est en sécurité : flamme au plus bas."
    elif low:
        hot, forced, why = True, True, f"« {low} » demande la flamme au plus bas."
    elif room is not None and room > 0 and target_c is not None:
        ahead = tuning.get("avance_min")
        projected = room + max(slope or 0, 0) * ahead / 60
        auto = tuning.get("flamme1_auto_c")
        if room >= target_c + auto:
            hot, forced, why = True, True, (f"La pièce est à {degrees(room)}, {degrees(auto)} au-dessus de sa consigne "
                                            f"({degrees(target_c)}) : flamme au plus bas.")
        elif projected > target_c + over_c:
            hot, why = True, (f"La pièce serait à {degrees(projected)} dans {number(ahead, 0)} min, plus de {degrees(over_c)} au-dessus "
                              f"de sa consigne ({degrees(target_c)})")
        elif current == lo and lo < floor and need is None and room >= target_c:
            hot, why = True, (f"La pièce est à {degrees(room)}, à sa consigne ({degrees(target_c)}) ou au-dessus")
        elif current == lo and lo < floor and need is not None and room >= target_c + over_c - 0.5:
            hot, why = True, (f"La pièce est à {degrees(room)}, près de son plafond ({degrees(target_c + over_c)})")
    question = False
    if hot and not forced:
        if answer == "oui":
            wanted, why = lo, why + " : flamme au plus bas, comme vous l’avez accepté."
        else:
            wanted = floor
            near = house_c is not None and house_c >= target_c - tuning.get("flamme1_maison_c")
            if answer is None and near and lo < floor:
                question = True
                why += f" et la maison est à {degrees(house_c)} : Hestia vous demande s’il peut passer en flamme 1 ; d’ici là, flamme {floor}."
            elif answer == "demande":
                why += f" : Hestia attend votre réponse pour la flamme 1 ; d’ici là, flamme {floor}."
            elif answer in ("non", "sans"):
                why += f" : flamme {floor}, la flamme 1 n’a pas été acceptée pour cette chauffe."
            else:
                why += f" : flamme {floor}, la flamme 1 seulement quand la maison est à sa consigne."
    elif hot:
        wanted = lo
    elif demand is None and need is None:
        return _decision("garder", f"Flamme {flame_set}" if flame_set else "Flamme", "Le thermostat ne donne pas sa "
                         "demande : le pilote garde la flamme.", flame_set, stove)
    else:
        wanted = flame_for(demand, current) if demand is not None else None
        why = f"Le thermostat demande {number(demand, 0)} % : palier {wanted}." if wanted is not None else ""
        if need is not None and (wanted is None or need["flamme"] > wanted):
            wanted = need["flamme"]
            why = (f"La pièce du poêle a presque ce qu’il lui faut, mais {need['texte']} : flamme {wanted} pour "
                   f"chauffer les autres pièces, la pièce du poêle jusqu’à {degrees(target_c + over_c)} au plus.")
        if wanted is not None:
            wanted = max(wanted, floor)
    wanted = max(lo, min(hi, wanted))
    # 1.2.0b14: a lower flame waits until the demand has asked for less during `baisser_min`, then goes straight to the
    # step asked then (on 30 November 5 → 4 → 3 → 2 in 24 minutes: three changes, six writes with the fan).
    down_every, pending = tuning.minutes("baisser_min"), None
    if current is not None and wanted < current and not hot and down_every:
        pending = down_since or now
        if now - pending < down_every:
            wait = int((down_every - (now - pending)).total_seconds() // 60) + 1
            why += (f" Elle baisserait à {wanted} dans {wait} min, si la demande reste basse : au plus une baisse "
                    f"toutes les {number(tuning.get('baisser_min'), 0)} min, droit au palier demandé.")
            wanted = current
        else:
            pending = None
    if (current is not None and wanted > current and wanted - current < 2 and flame_since
            and now - flame_since < tuning.minutes("monter_min")):
        every = tuning.minutes("monter_min")
        wait = int((every - (now - flame_since)).total_seconds() // 60) + 1
        wanted, why = current, why + (f" Il monterait dans {wait} min : au plus une hausse toutes les "
                                      f"{number(tuning.get('monter_min'), 0)} min.")
    writes, cap = stove.get("ecritures"), stove.get("ecritures_max") or WRITES_DEFAULT
    # 1.2.0b10 (Frank, 29 November: « il faut que la ventilation suive la flamme sinon cela casse tout… on peut aller
    # jusqu'à la limite pour la flamme et le ventilo, et déborder exceptionnellement pour éteindre le poêle »): the
    # flame may use the day's orders up to the stove's cap (less `garde`, 0 by default), but with the fan by Hestia it
    # keeps one for the fan to follow it. The stop is never held back by the cap.
    left = None if writes is None else cap - writes - int(tuning.get("garde"))
    orders_needed = 2 if fan_follows else 1
    if current is not None and wanted != current and left is not None and left < orders_needed:
        wanted, why = current, why + (
            f" Les {cap} ordres du jour sont passés : plus de réglage de la flamme avant minuit. L’arrêt passe quand "
            "même, au-delà du plafond." if writes >= cap else
            f" {writes} ordres sur {cap} aujourd’hui : la flamme ne bouge plus, le dernier est pour que la ventilation "
            "la suive." if fan_follows else
            f" {writes} ordres sur {cap} aujourd’hui : plus de réglage de la flamme avant minuit. L’arrêt passe quand "
            "même, au-delà du plafond.")
    action = "garder" if wanted == flame_set else "flamme"
    title = f"Flamme {wanted}" if action == "garder" else f"Flamme {flame_set} → {wanted}" if flame_set else f"Flamme {wanted}"
    decision = _decision(action, title, why, wanted, stove)
    decision["baisse_depuis"] = pending.isoformat() if pending else None
    if question:
        decision["question_flamme1"] = why.split(" : Hestia vous demande", 1)[0] + "."
    # The fan pushes the heat to the other rooms while the house drives the flame and the stove's room is warm.
    decision["pour_maison"] = ({"ecart": need["ecart"], "pousse": not hot and room is not None and target_c is not None
                           and room >= target_c} if need else None)
    if not acting and asked and not hot and wanted is not None and asked["flamme"] > wanted:
        # « En suggestion »: what Hestia would do for the other rooms, said in the journal, the flame untouched.
        decision["pour_maison"] = {"suggestion": True, "flamme": asked["flamme"], "ecart": asked["ecart"],
                                   "texte": f"Pour les autres pièces, Hestia monterait la flamme à {asked['flamme']} : "
                                            f"{asked['texte']}."}
    return decision


def _rest(stove, state, preset, wants_off, silent) -> dict:
    """The stove off (or stopping), nothing to do: say what would start it."""
    if state == "extinction":
        return _decision("attendre", "Extinction", "Le poêle s’éteint.", None, stove)
    if state == "alarme":
        return _decision("attendre", "En alarme", "Le poêle est en alarme : aucun démarrage tant qu’elle dure.", None, stove)
    if silent:
        return _decision("attendre", "Poêle muet", "Le poêle ne dit pas son état : le pilote attend, et vous "
                         f"préviendrait au bout de {number(tuning.get('muet_min'), 0)} minutes.", None, stove)
    if state != "eteint":
        return _decision("attendre", "État à traduire", "Le profil du poêle ne connaît pas ce mot : le pilote "
                         "attend.", None, stove)
    smoke, plug = stove.get("fumees"), stove.get("prise_w")
    text = "Le poêle est éteint"
    if smoke is not None and smoke >= tuning.get("fumees_froides_c"):
        text += f", ses fumées encore à {degrees(smoke)} : il refroidit"
    else:
        text += ", fumées froides" if smoke is not None else ""
        text += ", prise au repos" if plug is not None and plug < tuning.get("prise_repos_w") else ""
    text += "."
    if preset == "boost" and not wants_off:
        text += " Le thermostat est déjà en boost : le pilote attend son prochain passage en boost."
    else:
        text += " Il démarrerait au prochain passage du thermostat en boost."
    return _decision("attendre", "Rien à faire", text, None, stove)


def _decision(action: str, title: str, text: str, flame: int | None, stove: dict) -> dict:
    burning = stove.get("etat") in BURNING
    house = (f"flamme {stove['flamme_reglee']}" if burning and stove.get("flamme_reglee") is not None
             else {"eteint": "éteint", "allumage": "allumage", "chauffe": "en chauffe", "extinction": "extinction",
                   "nettoyage": "nettoyage", "alarme": "en alarme"}.get(stove.get("etat"), "état inconnu"))
    if action in ("flamme", "garder"):
        agree = flame == stove.get("flamme_reglee")
    elif action in ("arreter", "couper"):
        agree = not burning
    elif action == "demarrer":
        agree = burning
    elif action in ("alerter", "demander"):
        agree = None
    else:
        agree = None if stove.get("etat") in ("inconnu", None) else (not burning or action == "attendre")
    return {"action": action, "titre": title, "texte": text, "ton": TONE[action], "flamme": flame, "maison": house,
            "accord": agree}


def _would(decision: dict) -> str:
    action = decision["action"]
    if action == "flamme":
        return f"Hestia mettrait la flamme à {decision['flamme']}."
    if action == "demarrer":
        return "Hestia démarrerait le poêle."
    if action == "demander":
        return "Hestia demanderait votre accord pour démarrer le poêle (saison douce)."
    if action == "arreter":
        return "Hestia arrêterait le poêle."
    if action == "alerter":
        return f"Hestia vous préviendrait : le poêle ne répond plus depuis {number(tuning.get('muet_min'), 0)} minutes."
    if action == "couper":
        return f"Hestia couperait le poêle : {decision['texte'][0].lower()}{decision['texte'][1:]}"
    return f"Hestia ne démarrerait pas : {decision['texte'].split(', mais ', 1)[-1]}"


def _house_event(did: str, at: str, flame_set, decision: dict, before: str, asked, confirm, now: datetime) -> dict:
    """What the house did, and whether Hestia would have done the same."""
    if did == "demarre":
        agree = (True if asked and now - asked < START_SHOWN
                 else None if confirm and now - confirm < ASK_SHOWN else False)
        return {"heure": at, "qui": "maison", "texte": "La maison a démarré le poêle.", "accord": agree}
    if did == "eteint":
        agree = decision["action"] in ("arreter", "couper") or before.startswith(("arreter", "couper"))
        return {"heure": at, "qui": "maison", "texte": "La maison a éteint le poêle.", "accord": agree}
    # The flame Hestia wanted at the last look, before the house moved it; else the one it wants now.
    kind, _, wanted = before.partition(":")
    target = int(wanted) if kind in ("flamme", "garder") and wanted.isdigit() else decision.get("flamme")
    return {"heure": at, "qui": "maison", "texte": f"La maison a mis la flamme à {flame_set}.",
            "accord": None if target is None else target == flame_set}


def steer(decision: dict, stove: dict, mem: dict, events: list[dict], now: datetime, copy: bool) -> tuple[dict | None, dict]:
    """« Flamme » mode: the order to send now ({entity_id, valeur}) or None, and what the panel says of it. `mem` (the
    memory decide() returned) and `events` are updated: an order sent, followed or not, a flame changed without
    Hestia. Only the flame: starting, stopping and the safeties stay with the house."""
    at, today = hour(now), now.date().isoformat()
    if mem.get("envois_jour") != today:
        mem.update(envois_jour=today, envois=0, echecs=0, lache=None)
    flame_set, entity = stove.get("flamme_reglee"), (stove.get("entites") or {}).get("flamme")
    sent = dict(mem.get("envoi") or {})
    sent_at = _iso(sent.get("a"))
    ours = bool(sent_at and sent.get("valeur") == flame_set and now - sent_at < RESEND)
    # The flame changed: by Hestia's order, or by someone else (another automation still sets it).
    if mem.get("reglee_a") == now.isoformat() and stove.get("etat") in BURNING:
        for e in [e for e in events if e["qui"] == "maison" and e["texte"].startswith("La maison a mis la flamme")]:
            events.remove(e)
        if ours:
            sent["fin"] = "suivi"
            events.append({"heure": at, "qui": "hestia", "texte": f"La flamme est passée à {flame_set}, comme Hestia "
                           "l’a demandé.", "accord": None})
        elif not mem.get("lache"):
            mem["lache"] = (f"La flamme est passée à {flame_set} à {at} sans Hestia : une autre automatisation la règle "
                            "encore. Hestia ne touche plus à la flamme jusqu’à demain ; coupez votre automatisation de "
                            "modulation.")
            events.append({"heure": at, "qui": "maison", "texte": f"La flamme est passée à {flame_set} sans Hestia : "
                           "Hestia la laisse jusqu’à demain.", "accord": False})
    # An order not followed after 5 minutes.
    if sent_at and not sent.get("fin") and now - sent_at >= tuning.minutes("verif_min"):
        sent["fin"] = "rate"
        mem["echecs"] = mem.get("echecs", 0) + 1
        events.append({"heure": at, "qui": "hestia", "texte": f"Le poêle n’a pas suivi : sa flamme est à "
                       f"{flame_set if flame_set is not None else '?'}, pas à {sent.get('valeur')}.", "accord": None})
        if mem["echecs"] >= tuning.get("echecs") and not mem.get("lache"):
            mem["lache"] = (f"Le poêle n’a pas suivi {number(tuning.get('echecs'), 0)} ordres aujourd’hui : Hestia ne touche plus à la flamme "
                            "jusqu’à demain.")
    mem["envoi"] = sent or None
    # In this mode Hestia does what it would have done: its « would » lines give way to what it sends.
    for e in [e for e in events if e["qui"] == "hestia" and e["texte"].startswith("Hestia mettrait la flamme")]:
        events.remove(e)
    most = int(tuning.get("flamme_max_jour"))
    status = {"envois": mem.get("envois", 0), "max": most, "lache": mem.get("lache"), "copie": copy,
              "attente": sent.get("valeur") if sent_at and not sent.get("fin") else None}
    target = decision.get("flamme")
    if copy or not entity or mem.get("lache") or decision["action"] != "flamme" or target is None:
        return None, status
    if sent_at and (not sent.get("fin") or now - sent_at < GAP
                    or (sent.get("fin") == "rate" and sent.get("valeur") == target and now - sent_at < RESEND)):
        return None, status
    if mem.get("envois", 0) >= most:
        status["texte"] = f"{most} ordres de Hestia aujourd’hui : elle n’en envoie plus jusqu’à demain."
        return None, status
    mem["envoi"] = {"a": now.isoformat(), "valeur": target}
    mem["envois"] = mem.get("envois", 0) + 1
    events.insert(0, {"heure": at, "qui": "hestia", "texte": f"Hestia met la flamme à {target}.", "accord": None,
                      "envoye": True})
    status.update(envois=mem["envois"], attente=target)
    return {"entity_id": entity, "valeur": target}, status

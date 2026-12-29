"""The heating's report card (1.2.0b1, Frank: « connaître sa maison en matière de chauffage… une note comme Confort »):
the house and each room graded A to G, over a day, a week or a month, and at most three tips with what they would
save. Pure Python, from the journal's closed days (engine/journal.py) and the figures of engine/house_stats.py.

- Efficiency, « façon DPE » (never called DPE: the DPE is computed from plans and counts the hot water and the light
  too): the heat of a degree-day, over 14 days, times the degree-days of a normal year, as primary energy
  (electricity ×1.9, pellets and gas ×1 on the kWh burnt, as the DPE counts them since 2026), for each m² heated.
- Insulation: the watts the house loses for each degree between inside and outside, for each m².
- Inertia: the hours the house takes to lose 1 °C with nothing heating and 15 °C less outside (house_stats.inertia).
- Comfort held: the share of the hours a room is within 0.5 °C of its set point (or above it).
- Cost: the euros of a degree-day, over a normal year, for each m².
- Settings: the heating spent for nothing: a room heated more than 1 °C above its set point, or with its window open.

Efficiency, insulation and inertia are read over 14 days whatever the period: over one day they move too much. A tile
without what it needs (no surface, no price, too few hours) has no letter and does not count in the note.

1.2.0b27: a house heated by a gas boiler. Its days carry the gas burnt to heat (`gaz_kwh`, `argent.gaz`, see
engine/house_stats.py): it counts in the efficiency, the insulation and the cost like the electricity and the pellets,
and it is shared between the rooms the boiler heats (`water`: the rooms whose thermostat drives a radiator or a floor
fed with water, each with the power of its radiators), by their heating minutes times that power. Those rooms take
no share of the electricity. A day whose gas is not known yet is left out, never counted without it.
"""
from __future__ import annotations

from . import house_stats as hs
from . import journal

PERIODS = {"jour": 1, "semaine": 7, "mois": 30}
LETTERS = "ABCDEFG"
# A letter's points in the note (the maquette's: A = 100 … G = 10).
POINTS = {"A": 100, "B": 85, "C": 70, "D": 55, "E": 40, "F": 25, "G": 10}
# The note's words, as Confort's (A from 85).
WORDS = ((85, "A", "Très bien"), (70, "B", "Bien"), (55, "C", "Correct"), (40, "D", "Moyen"), (0, "E", "À revoir"))
# Each tile's thresholds, A to F; beyond the last, G. `lower`: a smaller figure is better.
BANDS = {
    "efficacite": ((70, 110, 180, 250, 330, 420), True),     # kWh of primary energy / m² / year (the DPE's)
    "isolation": ((0.6, 0.9, 1.3, 1.8, 2.4, 3.0), True),      # W / m² / °C
    "inertie": ((8, 6, 4, 3, 2, 1), False),                   # hours to lose 1 °C at 15 °C apart
    "confort": ((95, 90, 80, 70, 60, 50), False),             # % of the hours held
    "cout": ((5, 8, 11, 15, 20, 26), True),                   # € / m² / year
    "reglages": ((95, 90, 80, 70, 60, 50), False),            # / 100
    "montee": ((30, 45, 60, 80, 100, 130), True),             # minutes to gain 1 °C
}
# 1.2.0b13 (Frank: « trop abstrait… revoir la carte de A à Z »): the note counts only what the card shows, the cost
# (double), too cold, radiators for nothing and the walls. Efficiency and inertia are still computed, not noted.
WEIGHTS = {"cout": 2, "confort": 1, "reglages": 1, "isolation": 1}
ROOM_WEIGHTS = {"confort": 2, "montee": 1, "reglages": 1}
PRIMARY_ELEC = 1.9
PRIMARY_PELLETS = 1.0
PRIMARY_GAS = 1.0
DJU_YEAR = 2200          # the degree-days (base 18 °C) of a normal year, when Réglages give none: France's mean
OVER_C = 1.0             # a room this much above its set point while it heats: heat for nothing
MORNING = range(5, 10)
DEGREE_SAVES = 0.07      # one degree less on a room: about this share of its heat
SETTINGS_SCALE = 3.0     # a tenth of the heating spent for nothing costs 30 points
MIN_HEAT_HOURS = 6
TIPS_MAX = 2            # 1.2.0b13: at most two, only when there is really something to do
HOUSE_LEAST = 2        # the house is noted once two of its tiles have a letter
NOTE_DAYS = 7          # and once a week of its days is known (a room too)


def letter(kind: str, value: float | None) -> str | None:
    if value is None:
        return None
    bands, lower = BANDS[kind]
    for i, edge in enumerate(bands):
        if (value < edge) if lower else (value >= edge):
            return LETTERS[i]
    return LETTERS[-1]


def note(tiles: dict, weights: dict, least: int = 1) -> dict | None:
    """The note on 100 from the tiles that have a letter, weighted; its letter and word on Confort's scale. None
    while fewer than `least` tiles have a letter."""
    total = weight = 0.0
    if sum(1 for k in weights if (tiles.get(k) or {}).get("lettre")) < least:
        return None
    for key, w in weights.items():
        tile = tiles.get(key)
        if tile and tile.get("lettre"):
            total += POINTS[tile["lettre"]] * w
            weight += w
    if not weight:
        return None
    score = round(total / weight)
    _, mark, word = next(x for x in WORDS if score >= x[0])
    return {"note": score, "lettre": mark, "mot": word}


def _tile(kind: str, value, **more) -> dict:
    return {"valeur": value, "lettre": letter(kind, value), **more}


def _period(days: list[dict], period: str) -> list[dict]:
    return days[-PERIODS[period]:] if days else []


def _heats(day: dict, rid: str, stove_room: str | None) -> list[bool]:
    room = (day.get("pieces") or {}).get(rid) or {}
    mins = room.get("min") or [0.0] * 24
    stove = day.get("poele_min") or [0.0] * 24
    return [(mins[h] or 0) > 0 or (rid == stove_room and (stove[h] or 0) > 0) for h in range(journal.HOURS)]


def _room_hours(days: list[dict], rid: str, stove_room: str | None) -> dict:
    """A room over some days: hours held, hours missed (and when: too cold or too hot), hours heated, the minutes
    heated for nothing (above its set point, window open).

    1.4.0b1 (Frank's Chambre P, graded F for « 15 h » above its set point): the minutes the radiator heated in an hour
    already 1 °C too warm, not the whole hour for one minute of heat; and never the hour of a lower set point nor the
    one after it, when a room that keeps its heat is still warm from the level before."""
    held = known = heated = 0
    over_min = heated_min = 0.0
    window_min = 0.0
    cold_at = [0] * 24
    hot = 0
    for day in days:
        room = (day.get("pieces") or {}).get(rid)
        if not room:
            continue
        heats = _heats(day, rid, stove_room)
        t, c, f = room.get("t") or [], room.get("c") or [], room.get("f") or [0.0] * 24
        mins = room.get("min") or [0.0] * 24
        for h in range(journal.HOURS):
            th = t[h] if h < len(t) else None
            ch = c[h] if h < len(c) else None
            if heats[h]:
                heated += 1
                heated_min += (mins[h] if h < len(mins) else 0.0) or 0.0
            window_min += (f[h] if h < len(f) else 0.0) or 0.0
            if th is None or ch is None or ch < hs.HELD_FROM_C:
                continue
            known += 1
            if th >= ch - hs.HELD_WITHIN:
                held += 1
                if th > ch + OVER_C:
                    hot += 1
                    if heats[h] and not _just_lowered(c, h):
                        over_min += (mins[h] if h < len(mins) else 0.0) or 0.0
            else:
                cold_at[h] += 1
    return {"tenues": held, "connues": known, "chauffe_h": heated, "chauffe_min": round(heated_min),
            "trop_min": round(over_min), "trop_h": round(over_min / 60, 1), "chaud_h": hot,
            "froid_par_heure": cold_at, "fenetre_min": round(window_min)}


LOWERED_C = 0.3   # a set point this much lower than the hour before: the room is still warm from the level before


def _just_lowered(c: list, h: int) -> bool:
    """The hour a set point went down, or the one after it."""
    def drop(k: int) -> bool:
        if k < 1 or k >= len(c) or c[k] is None or c[k - 1] is None:
            return False
        return c[k] < c[k - 1] - LOWERED_C
    return drop(h) or drop(h - 1)


def _wasted_score(r: dict) -> float | None:
    if r["chauffe_h"] < MIN_HEAT_HOURS:
        return None
    lost = r["trop_min"] / 60 + r["fenetre_min"] / 60
    # The heat for nothing against the heat given, both in minutes (1.4.0b1); an old day without minutes counts hours.
    given = r["chauffe_min"] / 60 if r.get("chauffe_min") else r["chauffe_h"]
    return max(0, round(100 - 100 * SETTINGS_SCALE * lost / max(given, 1)))


def _cold_when(cold_at: list[int]) -> str | None:
    """The hours a room is most often too cold: « le matin », « le soir »…, or None."""
    total = sum(cold_at)
    if total < 3:
        return None
    parts = (("la nuit", range(0, 5)), ("le matin", MORNING), ("en journée", range(10, 17)), ("le soir", range(17, 24)))
    name, hours = max(parts, key=lambda p: sum(cold_at[h] for h in p[1]))
    return name if sum(cold_at[h] for h in hours) >= total / 2 else None


def _room_money(days: list[dict], stove_room: str | None, water: dict[str, float] | None = None) -> dict[str, dict]:
    """Each room's share of the heating, from its heating minutes: the electricity of the radiators shared by their
    minutes, the pellets to the stove's room. kWh of heat and euros (None without prices). 1.2.0b27: the gas of the
    boiler shared between the rooms it heats (`water`: {room: the power of its radiators}), by their minutes times
    that power; they take no share of the electricity. A day whose gas is not known yet gives them nothing."""
    water = water or {}
    out: dict[str, dict] = {}
    for day in days:
        rooms = day.get("pieces") or {}
        mins = {rid: sum(r.get("min") or []) for rid, r in rooms.items() if rid != stove_room}
        money = day.get("argent") or {}
        elec_eur = money.get("electrique")
        total = sum(m for rid, m in mins.items() if rid not in water)
        for rid, m in mins.items():
            if not total or rid in water:
                continue
            part = out.setdefault(rid, {"kwh": 0.0, "eur": 0.0, "prix": True})
            part["kwh"] += (day.get("kwh") or 0.0) * m / total
            if elec_eur is None and day.get("kwh"):
                part["prix"] = False
            part["eur"] += (elec_eur or 0.0) * m / total
        gas, gas_eur = day.get("gaz_kwh"), money.get("gaz")
        weights = {rid: m * water[rid] for rid, m in mins.items() if rid in water}
        total = sum(weights.values())
        for rid, w in weights.items():
            if not total or gas is None:
                continue
            part = out.setdefault(rid, {"kwh": 0.0, "eur": 0.0, "prix": True})
            part["kwh"] += gas * hs.GAS_HEAT * w / total
            if gas_eur is None and gas:
                part["prix"] = False
            part["eur"] += (gas_eur or 0.0) * w / total
        if stove_room and (day.get("kg") or 0) > 0:
            part = out.setdefault(stove_room, {"kwh": 0.0, "eur": 0.0, "prix": True})
            part["kg"] = part.get("kg", 0.0) + day["kg"]
            if money.get("granules") is None:
                part["prix"] = False
            part["eur"] += money.get("granules") or 0.0
    return out


def _dj(days: list[dict]) -> float:
    return sum(g for d in days if (g := hs.degree_days(d)) is not None)


def _efficiency(days: list[dict], surface: float | None, dju: float, kwh_kg_raw: float) -> dict:
    """kWh of primary energy for each m² over a normal year, from the heated days of the last 14."""
    elec = kg = gas = dj = 0.0
    n = 0
    for d in days[-hs.STATS_DAYS:]:
        g = hs.degree_days(d)
        if g is None or g < hs.DJ_MIN or hs.gas_unknown(d) or \
                (d.get("kwh") is None and d.get("kg") is None and d.get("gaz_kwh") is None):
            continue
        elec, kg, gas = elec + (d.get("kwh") or 0.0), kg + (d.get("kg") or 0.0), gas + (d.get("gaz_kwh") or 0.0)
        dj, n = dj + g, n + 1
    if n < hs.COMPARE_MIN_DAYS or not dj:
        return _tile("efficacite", None, sur=hs.STATS_DAYS)
    primary_dj = (elec * PRIMARY_ELEC + kg * kwh_kg_raw * PRIMARY_PELLETS + gas * PRIMARY_GAS) / dj
    year = primary_dj * dju
    if not surface:
        return {"valeur": None, "lettre": None, "sur": hs.STATS_DAYS, "an_kwh": round(year), "manque": "surface"}
    return _tile("efficacite", round(year / surface), sur=hs.STATS_DAYS, an_kwh=round(year))


def _insulation(days: list[dict], surface: float | None, kwh_per_kg: float) -> dict:
    """The watts lost for each degree between inside and outside: a day's heat over its mean gap and 24 hours."""
    heat = gap_h = 0.0
    n = 0
    for d in days[-hs.STATS_DAYS:]:
        q, out = hs.heat_kwh(d, kwh_per_kg), hs.outside_mean(d)
        inside = [x for x in hs.inside(d) if x is not None]
        if q is None or q <= 0 or out is None or len(inside) < 18:
            continue
        gap = sum(inside) / len(inside) - out
        if gap < hs.GAP_MIN:
            continue
        heat, gap_h, n = heat + q, gap_h + gap * 24, n + 1
    if n < hs.COMPARE_MIN_DAYS:
        return _tile("isolation", None, sur=hs.STATS_DAYS)
    watts = round(1000 * heat / gap_h)
    if not surface:
        return {"valeur": None, "lettre": None, "w_par_degre": watts, "sur": hs.STATS_DAYS, "manque": "surface"}
    return _tile("isolation", round(watts / surface, 2), w_par_degre=watts, sur=hs.STATS_DAYS)


def _inertia(days: list[dict]) -> dict:
    found = hs.inertia(days[-hs.STATS_DAYS:])
    if not found:
        return _tile("inertie", None, sur=hs.STATS_DAYS)
    hours = round(1 / found["a_15"], 1) if found["a_15"] > 0 else None
    return _tile("inertie", hours, demi_vie_h=found["demi_vie_h"], sur=hs.STATS_DAYS)


def _cost(days: list[dict], surface: float | None, dju: float) -> dict:
    eur = dj = 0.0
    n = 0
    for d in days:
        c, g = hs.cost(d), hs.degree_days(d)
        if c is None or g is None or g < hs.DJ_MIN:
            continue
        eur, dj, n = eur + c, dj + g, n + 1
    if not n or not dj:
        return _tile("cout", None)
    per_dj = eur / dj
    out = {"eur_dj": round(per_dj, 2), "an_eur": round(per_dj * dju), "eur": round(eur, 2)}
    if not surface:
        return {"valeur": None, "lettre": None, **out, "manque": "surface"}
    return _tile("cout", round(per_dj * dju / surface, 1), **out)


def _vs_before(days: list[dict], n: int) -> int | None:
    """The last `n` days' euros (or heat) for each degree-day against the `n` days before, in per cent."""
    if len(days) < 2 * n:
        return None

    def per_dj(part):
        val = dj = 0.0
        for d in part:
            c, g = hs.cost(d), hs.degree_days(d)
            if c is None or g is None or g < hs.DJ_MIN:
                continue
            val, dj = val + c, dj + g
        return val / dj if dj and val else None

    now, before = per_dj(days[-n:]), per_dj(days[-2 * n:-n])
    if now is None or before is None:
        return None
    return round(100 * (now - before) / before)


def _rooms_hours(rooms: dict[str, dict], names: dict[str, str], key: str) -> list[dict]:
    """The rooms with some hours of `key`, the most first: [{id, nom, h}]."""
    found = [{"id": rid, "nom": names.get(rid, rid), "h": r[key]} for rid, r in rooms.items() if r[key] > 0]
    return sorted(found, key=lambda x: -x["h"])


def house_period(days: list[dict], period: str, names: dict[str, str], stove_room: str | None, surface: float | None,
                 dju: float, kwh_per_kg: float, kwh_kg_raw: float) -> dict:
    """The house's tiles and note over a period (the last 1, 7 or 30 closed days).

    1.2.0b13 (Frank: « les 4 pavés ne reflètent pas l'onglet… le poêle du Salon n'est pas représentatif »): the four
    tiles the card shows follow the period: what it cost (against the period before, at equal cold), who heated
    (hours), too cold and radiators for nothing. The stove's room is left out of the last two: the stove runs on its
    own probe, comparing it with the room's said nothing."""
    part = _period(days, period)
    rooms = {rid: _room_hours(part, rid, stove_room) for rid in names if rid != stove_room}
    held = sum(r["tenues"] for r in rooms.values())
    known = sum(r["connues"] for r in rooms.values())
    for r in rooms.values():
        r["froid_h"] = r["connues"] - r["tenues"]
    confort = _tile("confort", round(100 * held / known) if known >= 24 else None,
                    froid_h=known - held, pieces=_rooms_hours(rooms, names, "froid_h"))
    heated = sum(r["chauffe_h"] for r in rooms.values())
    over_min = sum(r["trop_min"] for r in rooms.values())
    over = round(over_min / 60, 1)
    window = sum(r["fenetre_min"] for r in rooms.values())
    score = _wasted_score({"chauffe_h": heated, "chauffe_min": sum(r["chauffe_min"] for r in rooms.values()),
                           "trop_min": over_min, "fenetre_min": window})
    reglages = _tile("reglages", score, trop_h=over, trop_min=over_min, fenetre_min=window,
                     pieces=_rooms_hours(rooms, names, "trop_h"))
    cout = _cost(part, surface, dju)
    cout["vs_avant"] = _vs_before(days, len(part)) if part else None
    stove_h = sum(sum(d.get("poele_min") or []) for d in part) / 60
    by_room = {rid: sum(sum(((d.get("pieces") or {}).get(rid) or {}).get("min") or []) for d in part) / 60
               for rid in names if rid != stove_room}
    qui = {"poele_h": round(stove_h, 1) if stove_room else None,
           "radiateurs_h": round(sum(by_room.values()), 1),
           "pieces": [{"id": rid, "nom": names.get(rid, rid), "h": round(h, 1)}
                      for rid, h in sorted(by_room.items(), key=lambda x: -x[1]) if h >= 0.1]}
    tiles = {"efficacite": _efficiency(days, surface, dju, kwh_kg_raw),
             "isolation": _insulation(days, surface, kwh_per_kg),
             "inertie": _inertia(days),
             "confort": confort,
             "cout": cout,
             "reglages": reglages}
    return {"jours": len(part), "tuiles": tiles, "qui": qui, "note": note(tiles, WEIGHTS, HOUSE_LEAST)}


def room_period(days: list[dict], period: str, rid: str, stove_room: str | None, warming: dict[str, int],
                water: dict[str, float] | None = None, source: dict[str, str] | None = None) -> dict:
    """A room's tiles and note over a period: set point held, warming up (14 days), heat for nothing, its share of
    the heating's euros (no letter: a room's surface is not known yet)."""
    part = _period(days, period)
    r = _room_hours(part, rid, stove_room)
    held = round(100 * r["tenues"] / r["connues"]) if r["connues"] >= 12 else None
    money = _room_money(part, stove_room, water).get(rid)
    # A room the boiler heats: its euros are those of the days whose gas is known, its cold too.
    dj = _dj([d for d in part if not hs.gas_unknown(d)] if rid in (water or {}) else part)
    cost = None
    if money and money["prix"] and dj >= hs.DJ_MIN:
        cost = {"valeur": None, "lettre": None, "eur": round(money["eur"], 2), "eur_dj": round(money["eur"] / dj, 2)}
    when = _cold_when(r["froid_par_heure"])
    # 1.2.0b7: the hours too cold too, so that the card says them in words (Frank: « à quoi correspond les 100 % ? »).
    tiles = {"confort": _tile("confort", held, froid=when, chaud_h=r["chaud_h"], froid_h=r["connues"] - r["tenues"]),
             "montee": _tile("montee", warming.get(rid), sur=hs.STATS_DAYS, source=(source or {}).get(rid)),
             "reglages": _tile("reglages", _wasted_score(r), trop_h=r["trop_h"], trop_min=r["trop_min"],
                               fenetre_min=r["fenetre_min"]),
             "cout": cost or {"valeur": None, "lettre": None}}
    return {"jours": len(part), "tuiles": tiles, "note": note(tiles, ROOM_WEIGHTS) if tiles["confort"]["lettre"] else None, "pourquoi": _why(r, held, when)}


def _why(r: dict, held: int | None, when: str | None) -> str | None:
    """What costs the room its points, in one sentence."""
    if r["fenetre_min"] >= 30:
        return f"Chauffée {_duration(r['fenetre_min'])} fenêtre ouverte."
    if r["trop_min"] >= 120:
        return f"Chauffée {_duration(r['trop_min'])} alors qu’elle avait déjà 1 °C de trop."
    if held is not None and held < 90 and when:
        return f"Sous sa consigne surtout {when}."
    return None


def _duration(minutes: float) -> str:
    m = round(minutes)
    return f"{m // 60} h {m % 60:02d}" if m >= 60 else f"{m} min"


def tips(days: list[dict], period: str, names: dict[str, str], stove_room: str | None, warming: dict[str, int],
         kwh_per_kg: float, kg_price: float | None, water: dict[str, float] | None = None) -> list[dict]:
    """At most three tips, the ones that save the most first, each with its gain in euros a month when it has one.
    A tip that only brings comfort comes after."""
    part = _period(days, period)
    if not part:
        return []
    per_month = 30 / len(part)
    money = _room_money(part, stove_room, water)
    found: list[dict] = []
    for rid, name in names.items():
        # 1.2.0b13: never the stove's room: the stove runs on its own probe, not on the room's.
        if rid == stove_room:
            continue
        r = _room_hours(part, rid, stove_room)
        m = money.get(rid)
        eur = m["eur"] if m and m["prix"] else None
        # Heated above its set point: the degrees too many, each about 7 % of the room's heat.
        if r["trop_min"] >= 120 and r["chauffe_min"]:
            share = r["trop_min"] / r["chauffe_min"]
            gain = None if eur is None else round(eur * share * OVER_C * DEGREE_SAVES * 2 * per_month, 1)
            # 1.2.0b7 (Frank: « le calmerait quoi ? »): who heats it, and what to change, in plain words.
            a_day = _hours_a_day(r["trop_h"], len(part))
            found.append({"id": f"trop_chaud/{rid}", "piece": rid, "gain_mois": gain,
                          "titre": f"{name} dépasse sa consigne {a_day}",
                          # 1.6.0: the gesture first, large on the house card, then why in one line.
                          "court": f"{name} : baissez d’un degré",
                          "ligne": f"La pièce dépasse sa consigne {a_day} depuis une semaine."
                                   if period == "semaine" else f"La pièce dépasse sa consigne {a_day}.",
                          "texte": ("Son radiateur chauffe alors qu’elle a déjà plus d’un degré de trop. Baissez sa "
                                    "consigne d’un degré.")})
        # Heated with its window open.
        if r["fenetre_min"] >= 30 and r["chauffe_h"]:
            gain = None if eur is None else round(eur * (r["fenetre_min"] / 60) / r["chauffe_h"] * per_month, 1)
            found.append({"id": f"fenetre/{rid}", "piece": rid, "gain_mois": gain,
                          "titre": f"{name} chauffe fenêtre ouverte",
                          "court": f"{name} : coupez fenêtre ouverte",
                          "ligne": f"{_duration(r['fenetre_min'])} de chauffe fenêtre ouverte. Versatile Thermostat "
                                   "peut couper le radiateur dès qu’elle s’ouvre.",
                          "texte": f"{_duration(r['fenetre_min'])} de chauffe fenêtre ouverte. Versatile Thermostat "
                                   "peut couper le radiateur dès que la fenêtre s’ouvre (sa détection d’ouverture)."})
        # Too cold in the morning: start earlier, by its warming-up time.
        known = r["connues"]
        held = 100 * r["tenues"] / known if known >= 12 else None
        if held is not None and held < 85 and _cold_when(r["froid_par_heure"]) == "le matin" and warming.get(rid):
            found.append({"id": f"matin/{rid}", "piece": rid, "gain_mois": None,
                          "titre": f"{name} démarre trop tard le matin",
                          "court": f"{name} : démarrez plus tôt",
                          "ligne": "La pièce n’est pas à sa consigne le matin. Lancez-la "
                                   f"{_duration(warming[rid])} plus tôt dans son planning.",
                          "texte": f"Elle met {_duration(warming[rid])} pour gagner 1 °C et n’est pas à sa consigne "
                                   f"le matin. La lancer {_duration(warming[rid])} plus tôt dans son planning."})
    found.sort(key=lambda t: (t["gain_mois"] is None, -(t["gain_mois"] or 0)))
    return [t for t in found if t["gain_mois"] is None or t["gain_mois"] >= 0.5][:TIPS_MAX]


def _hours_a_day(hours: float, days: int) -> str:
    """« 10 h par jour », « 40 min par jour », or « 3 h » over a single day."""
    if days <= 1:
        return f"{round(hours)} h" if hours >= 1 else f"{round(hours * 60)} min"
    m = round(hours * 60 / days)
    return f"{round(m / 60)} h par jour" if m >= 60 else f"{m} min par jour"


def report(days: list[dict], names: dict[str, str], stove_room: str | None, surface: float | None, dju: float | None,
           kwh_per_kg: float, kwh_kg_raw: float, kg_price: float | None, warming: list[dict] | None = None,
           water: dict[str, float] | None = None) -> dict:
    """The whole report: the house and each room over each period, the tips. `days`: the closed days, oldest first
    (today left out: a day is graded once it is over). `water` (1.2.0b27): the rooms a gas boiler heats, each with
    the power of its radiators (see `_room_money`)."""
    dju = dju or DJU_YEAR
    speed = {w["id"]: w["min_par_degre"] for w in warming or []}
    source = {w["id"]: w["source"] for w in warming or [] if w.get("source")}
    known = [d for d in days if journal.known_hours(d)]
    out = {"surface": surface, "dju": dju, "jours": len(known), "maison": {}, "pieces": {}, "conseils": {}}
    for period in PERIODS:
        house = house_period(known, period, names, stove_room, surface, dju, kwh_per_kg, kwh_kg_raw)
        if len(known) < NOTE_DAYS:
            house["note"] = None
        out["maison"][period] = house
        out["conseils"][period] = tips(known, period, names, stove_room, speed, kwh_per_kg, kg_price, water)
        for rid in names:
            room = room_period(known, period, rid, stove_room, speed, water, source)
            if len(known) < NOTE_DAYS:
                room["note"] = None
            out["pieces"].setdefault(rid, {})[period] = room
    return out

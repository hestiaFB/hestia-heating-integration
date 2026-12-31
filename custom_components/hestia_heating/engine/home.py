"""« Ma maison » (socle 1.25) as Chauffage reads it: what the household said once, for every brick, on the hub.

Plain Python, no Home Assistant import. Chauffage takes from the sheet only what it needs and only where it has not
been told already: its own settings (Réglages › La maison) and what it finds on the thermostats and the stove come
first, nothing of its own is removed (Frank, 3 Dec. 2026: « le socle commun est une base, chaque brique vient puiser
si nécessaire, mais on supprime pas ses autres ressources »). Chauffage never writes to the sheet. What it takes:
- the heated surface: the Bilan's insulation and cost a m², when Réglages has none;
- the period, the type of home, the glazing and the works: a yardstick for the heat the house loses;
- the walls, heavy or light: a yardstick for the hours it takes to lose 1 °C;
- the main heating and the extras: only what Chauffage cannot see (a boiler it does not measure, a stove it was not
  given).
The yardsticks are orders of magnitude (typical French homes of each period, heating only, per m² of floor), not a
diagnosis: the card says so.
"""
from __future__ import annotations

KEYS = ("type", "annee", "vitrage", "travaux", "travaux_age", "ventilation", "murs", "chauffage", "appoint", "dpe")

# The heat a typical home loses for each degree between inside and outside, in W per m² of heated floor, by period
# (the Bilan's « isolation », engine/bilan.py: 0.6 A … 3.0 G).
LOSS_BY_PERIOD = {"avant_1948": 1.8, "1948_1974": 2.0, "1975_2000": 1.3, "2001_2012": 0.9, "apres_2012": 0.6}
PERIOD_WORDS = {"avant_1948": "d’avant 1948", "1948_1974": "de 1948 à 1974", "1975_2000": "de 1975 à 2000",
                "2001_2012": "de 2001 à 2012", "apres_2012": "d’après 2012"}
TYPE_FACTOR = {"maison": 1.0, "mitoyenne": 0.85, "appartement": 0.65}
TYPE_WORDS = {"maison": "une maison", "mitoyenne": "une maison mitoyenne", "appartement": "un appartement"}
GLAZING_FACTOR = {"simple": 1.1, "double": 1.0, "triple": 0.95}
# Works done since: each removes part of the losses of a home built before the thermal rules caught up (2001).
WORKS_FACTOR = {"combles": 0.82, "murs": 0.8, "fenetres": 0.92, "plancher": 0.93}
OLD_PERIODS = ("avant_1948", "1948_1974", "1975_2000")
# Socle 1.26: works over ten years old save less (insulation settles, the rules were looser); the air renewed.
OLD_WORKS_KEEP = 0.6
VENTILATION_FACTOR = {"aucune": 1.05, "simple_flux": 1.0, "double_flux": 0.85}
# Hours to lose 1 °C at 15 °C between inside and outside (the Bilan's « inertie »).
INERTIA_BY_WALLS = {"lourds": 4.0, "legers": 2.0}
# The roof: about a quarter of an old house's losses, mostly saved by insulating it.
ROOF_SAVES = 0.2
# A house is « nettement » worse than its yardstick from this ratio on.
WORSE_FROM = 1.25
HEATING_WORDS = {"poele_granules": "un poêle à granulés", "radiateurs": "des radiateurs électriques",
                 "plancher": "un plancher chauffant électrique", "pac": "une pompe à chaleur air-eau",
                 "pac_geo": "une pompe à chaleur géothermique",
                 "clim": "une clim réversible", "gaz": "une chaudière gaz", "fioul": "une chaudière fioul",
                 "bois": "un chauffage au bois"}
# The main heatings Chauffage does not measure by itself (no thermostat counter, no stove profile).
UNSEEN = ("gaz", "fioul", "bois", "pac", "pac_geo")


def of_sheet(home: dict | None) -> dict:
    """What Chauffage keeps of the sheet (socle.async_home): the answers it reads and the heated surface; {} for a
    sheet not read."""
    if not isinstance(home, dict):
        return {}
    said = home.get("house") or {}
    out = {k: said[k] for k in KEYS if said.get(k) is not None}
    if isinstance(home.get("surface"), (int, float)) and home["surface"] > 0:
        out["surface"] = home["surface"]
        out["surface_source"] = home.get("surface_source")
    # Socle 1.27: the rooms open to one another (a kitchen open to the living room), by Home Assistant area. Only the
    # spaces of more than one area: {area: {"espace": « Salon · Cuisine », "principale": its first area, "avec": the
    # others}}.
    open_rooms = {}
    for space in home.get("spaces") or ():
        areas = [a for a in (space.get("area_ids") or ()) if isinstance(a, str)] if isinstance(space, dict) else []
        if len(areas) < 2:
            continue
        for a in areas:
            open_rooms[a] = {"espace": space.get("name"), "principale": areas[0], "avec": [b for b in areas if b != a]}
    if open_rooms:
        out["espaces"] = open_rooms
    return out


def shown(sheet: dict) -> dict:
    """Réglages › « Lu dans « Ma maison » » (1.6.5): the answers kept, as they are, and the open spaces by name."""
    spaces = {s["principale"]: s["espace"] for s in (sheet.get("espaces") or {}).values()}
    return {"reponses": {k: sheet[k] for k in KEYS if k in sheet},
            "ouvertes": [str(name or "").replace(" · ", " + ") for name in spaces.values()]}


def surface(own: float | None, sheet: dict) -> tuple[float | None, str | None]:
    """The heated surface and where it comes from: the sheet first (« fiche », 1.2.0b26, Frank, 3 December: what « Ma
    maison » says is not asked again), else what Réglages kept from before (« reglages »)."""
    if sheet.get("surface"):
        return sheet["surface"], "fiche"
    if own:
        return own, "reglages"
    return None, None


def open_to(room: str | None, sheet: dict) -> list[str]:
    """The areas open to this one (one space in « Ma maison »), or []."""
    return list(((sheet.get("espaces") or {}).get(room) or {}).get("avec") or ()) if room else []


def loss_yardstick(sheet: dict) -> dict | None:
    """The W per m² and per degree a home like this one loses, and the words that say which home; None without its
    period."""
    period = sheet.get("annee")
    if period not in LOSS_BY_PERIOD:
        return None
    value = LOSS_BY_PERIOD[period] * TYPE_FACTOR.get(sheet.get("type"), 1.0) * GLAZING_FACTOR.get(sheet.get("vitrage"), 1.0)
    works = [w for w in sheet.get("travaux") or [] if w in WORKS_FACTOR]
    if period in OLD_PERIODS:
        for w in works:
            saved = 1 - WORKS_FACTOR[w]
            value *= 1 - saved * (OLD_WORKS_KEEP if sheet.get("travaux_age") == "plus_10" else 1)
    value *= VENTILATION_FACTOR.get(sheet.get("ventilation"), 1.0)
    home = f"{TYPE_WORDS.get(sheet.get('type'), 'un logement')} {PERIOD_WORDS[period]}"
    if works and period in OLD_PERIODS:
        home += " rénovée" if sheet.get("type") in ("maison", "mitoyenne") else " rénové"
    return {"w_m2": round(value, 2), "logement": home}


def compare_loss(measured: float | None, sheet: dict) -> dict | None:
    """The house's measured losses (W per m² and per degree) against its yardstick: « mieux », « comme » or « moins
    bien », and the ratio; None without the one or the other."""
    ref = loss_yardstick(sheet)
    if measured is None or ref is None or ref["w_m2"] <= 0:
        return None
    ratio = measured / ref["w_m2"]
    verdict = "mieux" if ratio <= 0.85 else "moins bien" if ratio >= 1.15 else "comme"
    return {**ref, "mesure": measured, "rapport": round(ratio, 2), "verdict": verdict}


def inertia_yardstick(sheet: dict) -> float | None:
    """The hours a home with these walls takes to lose 1 °C at 15 °C between inside and outside."""
    return INERTIA_BY_WALLS.get(sheet.get("murs"))


def roof_tip(compared: dict | None, sheet: dict, year_eur: float | None) -> dict | None:
    """« Isoler les combles »: a house clearly worse than its yardstick, not an apartment, whose roof is not among the
    works done. Its gain: a fifth of the year's heating, a month."""
    if not compared or compared["rapport"] < WORSE_FROM or sheet.get("type") == "appartement":
        return None
    if "combles" in (sheet.get("travaux") or []):
        return None
    gain = None if not year_eur else round(year_eur * ROOF_SAVES / 12, 1)
    return {"id": "combles", "piece": None, "gain_mois": gain, "titre": "Isoler les combles",
            "court": "Isolez les combles",
            "ligne": f"Pour {compared['logement']}, la maison perd beaucoup de chaleur, souvent par le toit.",
            "texte": (f"La maison perd {_fr(compared['mesure'])} W par m² et par degré, contre environ "
                      f"{_fr(compared['w_m2'])} pour {compared['logement']}. Le toit est souvent la plus grosse "
                      "fuite : c’est le premier travail à regarder.")}


def _fr(x: float) -> str:
    return f"{x:.1f}".replace(".", ",")


DPE_LETTERS = ("A", "B", "C", "D", "E", "F", "G")


def against_dpe(sheet: dict, measured: str | None) -> dict | None:
    """The DPE the household knows (socle 1.26) against the Bilan's efficiency letter, heating only: « comme », « mieux »
    or « moins bien », and how many letters apart."""
    dpe = sheet.get("dpe")
    if dpe not in DPE_LETTERS or measured not in DPE_LETTERS:
        return None
    gap = DPE_LETTERS.index(measured) - DPE_LETTERS.index(dpe)
    return {"dpe": dpe, "mesure": measured, "ecart": gap,
            "verdict": "comme" if gap == 0 else "mieux" if gap < 0 else "moins bien"}


def unseen_heating(sheet: dict, has_stove: bool, gas_seen: bool = False) -> dict | None:
    """What the sheet says heats the house that Chauffage does not see: a boiler or a heat pump it does not measure
    (« nommer »), a pellet stove it was not given (« proposer »). `gas_seen` (1.2.0b27): the heating is told in the
    gas Hestia Énergie counts, a gas boiler is then measured."""
    main = sheet.get("chauffage")
    extras = sheet.get("appoint") or []
    out: dict = {}
    if main in UNSEEN and not (main == "gaz" and gas_seen):
        out["principal"] = {"cle": main, "texte": HEATING_WORDS[main]}
    if not has_stove and (main == "poele_granules" or "poele" in extras):
        out["poele_a_ajouter"] = True
    return out or None

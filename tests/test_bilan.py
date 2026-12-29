"""1.2.0b1: the heating's report card (engine/bilan.py), on made-up days of a made-up house."""
from __future__ import annotations

from datetime import datetime, timedelta
from pathlib import Path
import sys
import time
import unittest

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "custom_components" / "hestia_heating"))
from engine import bilan, journal  # noqa: E402

NAMES = {"sejour": "Séjour", "chambre": "Chambre bleue"}


def names(n, last="2026-11-28"):
    end = datetime.fromisoformat(last)
    return [(end - timedelta(days=n - 1 - i)).date().isoformat() for i in range(n)]


def day(name, kwh=20.0, kg=6.0, out=5.0, sejour=None, chambre=None, elec=4.2, gran=2.7, stove=None):
    """A closed day: the Séjour heated by the stove, the Chambre by a radiator. Rooms: (t, c, heat minutes, window
    minutes), each one value or 24."""
    def full(v):
        return v if isinstance(v, list) else [v] * 24

    def room(spec):
        t, c, heat, window = spec
        r = {"t": full(t), "c": full(c), "min": full(heat)}
        if window:
            r["f"] = full(window)
        return r
    d = {"jour": name, "dehors": full(out), "poele_min": full(30.0 if stove is None else stove),
         "pieces": {"sejour": room(sejour or (20.0, 20.0, 0.0, 0.0)), "chambre": room(chambre or (19.0, 19.0, 20.0, 0.0))},
         "kwh": kwh, "kg": kg, "argent": {"electrique": elec, "granules": gran}}
    return d


def report(days, surface=110.0, dju=2200, kg_price=0.45, warming=None):
    return bilan.report(days, NAMES, "sejour", surface, dju, 4.18, 4.8, kg_price, warming)


class Letters(unittest.TestCase):
    def test_bands_go_both_ways(self):
        self.assertEqual(bilan.letter("efficacite", 60), "A")
        self.assertEqual(bilan.letter("efficacite", 128), "C")
        self.assertEqual(bilan.letter("efficacite", 500), "G")
        self.assertEqual(bilan.letter("confort", 96), "A")
        self.assertEqual(bilan.letter("confort", 85), "C")
        self.assertEqual(bilan.letter("confort", 10), "G")
        self.assertIsNone(bilan.letter("cout", None))

    def test_the_note_counts_what_the_card_shows_cost_double_and_skips_tiles_without_letter(self):
        # 1.2.0b13: cost (double), too cold, radiators for nothing, walls; efficiency is no longer noted.
        tiles = {"efficacite": {"lettre": "G"}, "cout": {"lettre": "C"}, "confort": {"lettre": "A"},
                 "reglages": {"lettre": "C"}, "isolation": {"lettre": None}}
        n = bilan.note(tiles, bilan.WEIGHTS)
        self.assertEqual(n["note"], round((70 * 2 + 100 + 70) / 4))
        self.assertEqual((n["lettre"], n["mot"]), ("B", "Bien"))
        self.assertIsNone(bilan.note(tiles, bilan.WEIGHTS, least=4))


class TheHouse(unittest.TestCase):
    def test_fourteen_ordinary_days_give_every_tile(self):
        r = report([day(n) for n in names(14)])
        week = r["maison"]["semaine"]
        tiles = week["tuiles"]
        # 13 degree-days a day: (20 kWh × 1.9 + 6 kg × 4.8) / 13 × 2200 / 110 m².
        self.assertEqual(tiles["efficacite"]["valeur"], round((20 * 1.9 + 6 * 4.8) / 13 * 2200 / 110))
        self.assertEqual(tiles["efficacite"]["sur"], 14)
        self.assertIsNotNone(tiles["isolation"]["valeur"])
        self.assertEqual(tiles["confort"]["valeur"], 100)
        self.assertEqual(tiles["cout"]["valeur"], round(6.9 / 13 * 2200 / 110, 1))
        self.assertEqual(tiles["reglages"]["valeur"], 100)
        self.assertIsNotNone(week["note"])
        self.assertEqual(week["jours"], 7)
        self.assertEqual(r["maison"]["jour"]["jours"], 1)
        self.assertEqual(r["maison"]["mois"]["jours"], 14)

    def test_without_surface_the_per_m2_tiles_say_what_they_know_and_lose_their_letter(self):
        r = report([day(n) for n in names(14)], surface=None)
        tiles = r["maison"]["semaine"]["tuiles"]
        for key in ("efficacite", "isolation", "cout"):
            self.assertIsNone(tiles[key]["lettre"], key)
            self.assertEqual(tiles[key]["manque"], "surface")
        self.assertIsNotNone(tiles["cout"]["eur_dj"])
        self.assertIsNotNone(tiles["isolation"]["w_par_degre"])

    def test_two_days_are_not_enough_for_a_note(self):
        r = report([day(n) for n in names(2)])
        self.assertIsNone(r["maison"]["semaine"]["note"])

    def test_heat_above_the_set_point_and_with_the_window_open_costs_settings_points(self):
        hot = [day(n, chambre=(21.0, 19.0, 30.0, 10.0)) for n in names(7)]
        tiles = report(hot)["maison"]["semaine"]["tuiles"]
        self.assertLess(tiles["reglages"]["valeur"], 50)
        # 1.4.0b1: the minutes the radiator heated (30 an hour), not the whole hours.
        self.assertEqual(tiles["reglages"]["trop_min"], 7 * 24 * 30)
        self.assertEqual(tiles["reglages"]["trop_h"], 7 * 24 / 2)
        self.assertEqual(tiles["reglages"]["fenetre_min"], 7 * 24 * 10)

    def test_a_lower_set_point_is_not_heat_for_nothing(self):
        # 1.4.0b1 (Frank's Chambre P, F for « 15 h »): confort 20 °C until 22 h then éco 17 °C; a room that keeps its
        # heat is still at 19,5 °C the hour of the change and the next one, while the radiator heated a few minutes.
        c = [20.0] * 22 + [17.0] * 2
        t = [20.0] * 22 + [19.5, 19.0]
        heat = [20.0] * 22 + [5.0, 5.0]
        days = [day(n, chambre=(t, c, heat, 0.0)) for n in names(7)]
        tiles = report(days)["pieces"]["chambre"]["semaine"]["tuiles"]
        self.assertEqual(tiles["reglages"]["trop_min"], 0)
        self.assertEqual(tiles["reglages"]["valeur"], 100)

    def test_minutes_heated_above_the_set_point_count(self):
        t = [20.5] * 24
        heat = [6.0] * 24
        days = [day(n, chambre=(t, 19.0, heat, 0.0)) for n in names(7)]
        r = report(days)["pieces"]["chambre"]["semaine"]["tuiles"]["reglages"]
        self.assertEqual(r["trop_min"], 7 * 24 * 6)
        self.assertLess(r["valeur"], 100)

    def test_the_rooms_too_cold_with_their_hours(self):
        cold = [day(n, chambre=(17.0, 19.0, 60.0, 0.0)) for n in names(7)]
        c = report(cold)["maison"]["semaine"]["tuiles"]["confort"]
        self.assertEqual(c["froid_h"], 168)
        self.assertEqual(c["pieces"], [{"id": "chambre", "nom": "Chambre bleue", "h": 168}])

    def test_the_tiles_follow_the_period(self):
        # 1.2.0b13 (Frank: « les 4 pavés ne reflètent pas l'onglet »): yesterday cold, the week before fine.
        days = [day(n) for n in names(13)] + [day("2026-11-28", chambre=(21.0, 19.0, 60.0, 0.0), elec=6.0)]
        r = report(days)["maison"]
        self.assertEqual(r["jour"]["tuiles"]["reglages"]["trop_h"], 24)
        self.assertEqual(r["semaine"]["tuiles"]["reglages"]["trop_h"], 24)
        self.assertEqual(r["jour"]["tuiles"]["cout"]["eur"], 8.7)
        self.assertEqual(r["semaine"]["tuiles"]["cout"]["eur"], round(6.9 * 6 + 8.7, 2))
        self.assertEqual(r["jour"]["qui"]["poele_h"], 12.0)
        self.assertEqual(r["semaine"]["qui"]["poele_h"], 84.0)
        self.assertEqual(r["jour"]["qui"]["radiateurs_h"], 24.0)
        # Against the day before at equal cold: 8.7 € against 6.9 €.
        self.assertEqual(r["jour"]["tuiles"]["cout"]["vs_avant"], round(100 * (8.7 - 6.9) / 6.9))
        self.assertIsNone(r["mois"]["tuiles"]["cout"]["vs_avant"])

    def test_the_stoves_room_is_never_too_cold_nor_heated_for_nothing(self):
        # 1.2.0b13 (Frank: « le poêle du salon n'est pas représentatif »): it runs on its own probe.
        days = [day(n, sejour=(24.0, 18.0, 0.0, 0.0), stove=60.0) for n in names(7)]
        t = report(days)["maison"]["semaine"]["tuiles"]
        self.assertEqual(t["reglages"]["trop_h"], 0)
        self.assertEqual(t["reglages"]["pieces"], [])
        days = [day(n, sejour=(15.0, 20.0, 0.0, 0.0)) for n in names(7)]
        self.assertEqual(report(days)["maison"]["semaine"]["tuiles"]["confort"]["froid_h"], 0)

    def test_a_house_without_stove_counts_every_room(self):
        days = [day(n, kg=0.0, gran=None, stove=0.0, sejour=(22.0, 19.0, 60.0, 0.0)) for n in names(7)]
        r = bilan.report(days, NAMES, None, 110.0, 2200, 4.18, 4.8, None)
        week = r["maison"]["semaine"]
        self.assertIsNone(week["qui"]["poele_h"])
        self.assertEqual([p["id"] for p in week["qui"]["pieces"]], ["sejour", "chambre"])
        self.assertEqual(week["tuiles"]["reglages"]["pieces"][0]["id"], "sejour")
        self.assertTrue(any(t["id"] == "trop_chaud/sejour" for t in r["conseils"]["semaine"]))


class TheRooms(unittest.TestCase):
    def test_a_room_cold_in_the_morning_is_told_when(self):
        t = [19.0] * 24
        for h in range(5, 10):
            t[h] = 17.5
        r = report([day(n, chambre=(t, 19.0, 20.0, 0.0)) for n in names(7)], warming=[{"id": "chambre", "min_par_degre": 70}])
        room = r["pieces"]["chambre"]["semaine"]
        self.assertEqual(room["tuiles"]["confort"]["froid"], "le matin")
        self.assertEqual(room["tuiles"]["montee"]["valeur"], 70)
        self.assertEqual(room["tuiles"]["montee"]["lettre"], "D")
        self.assertIn("le matin", room["pourquoi"])
        self.assertIsNotNone(room["note"])
        tips = r["conseils"]["semaine"]
        self.assertTrue(any(x["id"] == "matin/chambre" for x in tips))

    def test_a_room_shares_the_electricity_by_its_minutes_and_the_stove_room_gets_the_pellets(self):
        r = report([day(n) for n in names(7)])
        self.assertEqual(r["pieces"]["chambre"]["semaine"]["tuiles"]["cout"]["eur"], round(4.2 * 7, 2))
        self.assertEqual(r["pieces"]["sejour"]["semaine"]["tuiles"]["cout"]["eur"], round(2.7 * 7, 2))
        self.assertIsNone(r["pieces"]["chambre"]["semaine"]["tuiles"]["cout"]["lettre"])


class TheTips(unittest.TestCase):
    def test_at_most_two_the_ones_that_save_most_first(self):
        days = [day(n, kwh=40.0, elec=8.4, sejour=(23.0, 20.0, 0.0, 0.0), chambre=(21.0, 19.0, 30.0, 10.0))
                for n in names(7)]
        tips = report(days)["conseils"]["semaine"]
        self.assertLessEqual(len(tips), 2)
        gains = [t["gain_mois"] for t in tips if t["gain_mois"] is not None]
        self.assertEqual(gains, sorted(gains, reverse=True))
        self.assertTrue(all(t["titre"] and t["texte"] and t["court"] and t["ligne"] for t in tips))

    def test_no_tip_for_the_stoves_room_nor_the_stove(self):
        # 1.2.0b13: the stove runs on its own probe, comparing it with the room's said nothing.
        days = [day(n, kwh=40.0, elec=8.4, sejour=(23.0, 20.0, 0.0, 0.0), stove=60.0) for n in names(7)]
        tips = report(days)["conseils"]["semaine"]
        self.assertFalse([t for t in tips if t["piece"] == "sejour" or t["id"] == "poele"])

    def test_a_radiator_too_hot_says_what_to_turn_down(self):
        days = [day(n, chambre=(21.0, 19.0, 60.0, 0.0)) for n in names(7)]
        tip = next(t for t in report(days)["conseils"]["semaine"] if t["id"] == "trop_chaud/chambre")
        self.assertEqual(tip["titre"], "Chambre bleue dépasse sa consigne 24 h par jour")
        self.assertIn("Baissez sa consigne", tip["texte"])
        # 1.6.0: the gesture, short enough to be read large on the house card, and why in one line.
        self.assertEqual(tip["court"], "Chambre bleue : baissez d’un degré")
        self.assertEqual(tip["ligne"], "La pièce dépasse sa consigne 24 h par jour depuis une semaine.")

    def test_each_room_gives_its_hours_too_cold(self):
        days = [day(n, chambre=(18.0, 19.0, 60.0, 0.0)) for n in names(7)]
        confort = report(days)["pieces"]["chambre"]["semaine"]["tuiles"]["confort"]
        self.assertEqual((confort["froid_h"], confort["chaud_h"]), (168, 0))

    def test_nothing_to_say_for_a_house_that_heats_well(self):
        self.assertEqual(report([day(n, kwh=5.0, elec=1.05) for n in names(7)])["conseils"]["semaine"], [])


class TheJournalKeepsTheWindow(unittest.TestCase):
    def test_minutes_heated_with_the_window_open(self):
        from zoneinfo import ZoneInfo
        d = journal.open_day("2026-11-26")
        at = datetime(2026, 11, 26, 9, 0, tzinfo=ZoneInfo("Europe/Paris"))
        journal.observe(d, at, [{"id": "chambre", "t": 18.0, "c": 19.0, "chauffe": True, "fenetre": True}], 4.0, False)
        journal.observe(d, at + timedelta(minutes=3), [{"id": "chambre", "t": 18.0, "c": 19.0, "chauffe": True}], 4.0, False)
        journal.observe(d, at + timedelta(minutes=5), [], 4.0, False)
        closed = journal.close(d)
        self.assertEqual(closed["pieces"]["chambre"]["f"][9], 3.0)
        self.assertEqual(closed["pieces"]["chambre"]["min"][9], 5.0)

    def test_a_day_without_window_keeps_no_window_list(self):
        d = journal.open_day("2026-11-26")
        self.assertNotIn("f", journal.close(d).get("pieces", {}).get("x", {}))
        journal._room(d, "x")
        self.assertNotIn("f", journal.close(d)["pieces"]["x"])


class Quick(unittest.TestCase):
    def test_thirty_days_of_twelve_rooms_in_a_few_milliseconds(self):
        many = {f"p{i}": f"Pièce {i}" for i in range(12)}
        days = []
        for n in names(30):
            d = day(n)
            d["pieces"] = {rid: {"t": [19.0] * 24, "c": [19.0] * 24, "min": [20.0] * 24} for rid in many}
            days.append(d)
        start = time.perf_counter()
        bilan.report(days, many, "p0", 110.0, 2200, 4.18, 4.8, 0.45, None)
        self.assertLess(time.perf_counter() - start, 0.1)


def boiler_day(name, gas=40.0, eur=4.8, out=5.0, sejour=30.0, chambre=10.0, kwh=None, elec=None):
    """A closed day of a house heated by a gas boiler, without stove: each room's heating minutes an hour."""
    d = {"jour": name, "dehors": [out] * 24, "poele_min": [0.0] * 24,
         "pieces": {"sejour": {"t": [20.0] * 24, "c": [20.0] * 24, "min": [sejour] * 24},
                    "chambre": {"t": [19.0] * 24, "c": [19.0] * 24, "min": [chambre] * 24}},
         "gaz_kwh": gas, "argent": {"gaz": eur}}
    if kwh is not None:
        d["kwh"] = kwh
        d["argent"]["electrique"] = elec
    return d


def boiler_report(days, water=None, surface=110.0):
    return bilan.report(days, NAMES, None, surface, 2200, 4.18, 4.8, None, None, water)


class AGasBoiler(unittest.TestCase):
    """1.2.0b27: the gas burnt to heat counts in the house's tiles and is shared between the rooms the boiler heats."""

    def test_the_gas_counts_in_the_cost_the_efficiency_and_the_insulation(self):
        tiles = boiler_report([boiler_day(n) for n in names(14)])["maison"]["semaine"]["tuiles"]
        self.assertEqual(tiles["cout"]["eur"], round(4.8 * 7, 2))
        self.assertEqual(tiles["cout"]["an_eur"], round(4.8 / 13 * 2200))
        self.assertEqual(tiles["cout"]["valeur"], round(4.8 / 13 * 2200 / 110, 1))
        # Primary energy: the gas burnt, times 1 (the electricity is times 1.9).
        self.assertEqual(tiles["efficacite"]["an_kwh"], round(40 / 13 * 2200))
        self.assertEqual(tiles["efficacite"]["valeur"], round(40 / 13 * 2200 / 110))
        # The walls lose the heat the boiler gave, not the gas it burnt.
        self.assertEqual(tiles["isolation"]["w_par_degre"], round(1000 * 40 * 0.9 / ((19.5 - 5.0) * 24)))

    def test_the_gas_is_shared_by_the_minutes_times_the_power_of_the_radiators(self):
        # The séjour heats three times longer with radiators three times stronger: nine tenths of the gas.
        r = boiler_report([boiler_day(n) for n in names(7)], {"sejour": 1500.0, "chambre": 500.0})
        cost = {rid: r["pieces"][rid]["semaine"]["tuiles"]["cout"] for rid in NAMES}
        self.assertEqual(cost["sejour"]["eur"], round(4.8 * 7 * 0.9, 2))
        self.assertEqual(cost["chambre"]["eur"], round(4.8 * 7 * 0.1, 2))
        self.assertEqual(cost["sejour"]["eur_dj"], round(4.8 * 7 * 0.9 / (13 * 7), 2))
        # The same power everywhere: by the minutes alone.
        r = boiler_report([boiler_day(n) for n in names(7)], {"sejour": 1.0, "chambre": 1.0})
        self.assertEqual(r["pieces"]["chambre"]["semaine"]["tuiles"]["cout"]["eur"], round(4.8 * 7 * 0.25, 2))

    def test_a_room_on_the_boiler_takes_no_electricity_and_a_radiator_no_gas(self):
        days = [boiler_day(n, kwh=10.0, elec=2.0) for n in names(7)]
        r = boiler_report(days, {"sejour": 1200.0})
        self.assertEqual(r["pieces"]["sejour"]["semaine"]["tuiles"]["cout"]["eur"], round(4.8 * 7, 2))
        self.assertEqual(r["pieces"]["chambre"]["semaine"]["tuiles"]["cout"]["eur"], round(2.0 * 7, 2))
        self.assertEqual(r["maison"]["semaine"]["tuiles"]["cout"]["eur"], round(6.8 * 7, 2), "the house counts both")

    def test_without_a_thermostat_on_the_boiler_s_radiators_the_gas_stays_to_the_house(self):
        r = boiler_report([boiler_day(n) for n in names(7)])
        self.assertEqual(r["maison"]["semaine"]["tuiles"]["cout"]["eur"], round(4.8 * 7, 2))
        self.assertEqual(r["pieces"]["sejour"]["semaine"]["tuiles"]["cout"]["eur"], 0.0, "no room is given the gas")

    def test_a_day_whose_gas_is_not_known_yet_is_left_out(self):
        days = [boiler_day(n) for n in names(14)]
        days[-1] = boiler_day(days[-1]["jour"], gas=None, eur=None)
        r = boiler_report(days, {"sejour": 1000.0, "chambre": 1000.0})
        week = r["maison"]["semaine"]["tuiles"]
        self.assertEqual(week["cout"]["eur"], round(4.8 * 6, 2), "six known days of the seven")
        self.assertEqual(week["cout"]["eur_dj"], round(4.8 / 13, 2), "for the cold of those six days")
        self.assertEqual(week["efficacite"]["an_kwh"], round(40 / 13 * 2200))
        self.assertIsNone(r["maison"]["jour"]["tuiles"]["cout"]["valeur"], "yesterday alone: not known yet")
        room = r["pieces"]["sejour"]["semaine"]["tuiles"]["cout"]
        self.assertEqual(room["eur"], round(4.8 * 6 * 0.75, 2))
        self.assertEqual(room["eur_dj"], round(4.8 * 6 * 0.75 / (13 * 6), 2))

    def test_a_gas_without_price_gives_no_euros_but_its_tiles_in_kwh(self):
        r = boiler_report([boiler_day(n, eur=None) for n in names(14)], {"sejour": 1000.0, "chambre": 1000.0})
        tiles = r["maison"]["semaine"]["tuiles"]
        self.assertIsNone(tiles["cout"]["valeur"])
        self.assertIsNotNone(tiles["efficacite"]["valeur"])
        self.assertNotIn("eur", r["pieces"]["sejour"]["semaine"]["tuiles"]["cout"])


if __name__ == "__main__":
    unittest.main()

"""1.1.0b1: the house's journal and the house card's figures (engine/journal.py, engine/house_stats.py,
money.heating_day), on made-up days."""
from __future__ import annotations

from datetime import datetime, timedelta
from pathlib import Path
import sys
import unittest
from zoneinfo import ZoneInfo

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "custom_components" / "hestia_heating"))
from engine import house_stats as hs, journal, money  # noqa: E402

TZ = ZoneInfo("Europe/Paris")


def day(name, t=None, c=None, heat=None, out=None, stove=None, kwh=None, kg=None, argent=None, room="salon"):
    """A closed day of one room: lists of 24 values, or one value for all hours."""
    def full(v, default):
        return v if isinstance(v, list) else [default if v is None else v] * 24
    d = {"jour": name, "dehors": full(out, None), "poele_min": full(stove, 0.0),
         "pieces": {room: {"t": full(t, None), "c": full(c, None), "min": full(heat, 0.0)}}}
    for k, v in (("kwh", kwh), ("kg", kg), ("argent", argent)):
        if v is not None:
            d[k] = v
    return d


def names(n, last="2026-11-25"):
    end = datetime.fromisoformat(last)
    return [(end - timedelta(days=n - 1 - i)).date().isoformat() for i in range(n)]


class TheJournal(unittest.TestCase):
    def test_each_look_counts_the_minutes_since_the_one_before_as_it_was(self):
        d = journal.open_day("2026-11-26")
        at = datetime(2026, 11, 26, 9, 58, tzinfo=TZ)
        rooms = [{"id": "salon", "t": 19.0, "c": 20.0, "chauffe": True}]
        journal.observe(d, at, rooms, 4.0, True)
        journal.observe(d, at + timedelta(minutes=2), [{"id": "salon", "t": 21.0, "c": 20.0, "chauffe": False}], 6.0, False)
        journal.observe(d, at + timedelta(minutes=4), rooms, 6.0, False)
        closed = journal.close(d)
        self.assertEqual(closed["pieces"]["salon"]["min"][9], 2.0)
        self.assertEqual(closed["pieces"]["salon"]["min"][10], 0.0, "the look at 10 h said it no longer heated")
        self.assertEqual(closed["pieces"]["salon"]["t"][9], 19.0)
        self.assertEqual(closed["pieces"]["salon"]["t"][10], 21.0)
        self.assertEqual(closed["poele_min"][9], 2.0)
        self.assertEqual(closed["dehors"][10], 6.0)

    def test_a_gap_counts_five_minutes_at_most(self):
        d = journal.open_day("2026-11-26")
        at = datetime(2026, 11, 26, 9, 0, tzinfo=TZ)
        journal.observe(d, at, [{"id": "salon", "t": 19.0, "c": 20.0, "chauffe": True}], None, False)
        journal.observe(d, at + timedelta(minutes=40), [], None, False)
        self.assertEqual(journal.close(d)["pieces"]["salon"]["min"][9], 5.0)

    def test_a_recorded_day_is_cut_into_its_hours(self):
        start = datetime(2026, 11, 25, tzinfo=TZ)
        end = start + timedelta(days=1)
        points = [(start - timedelta(hours=3), {"t": 18.0, "c": 19.0, "chauffe": False, "dehors": 3.0}),
                  (start + timedelta(hours=6, minutes=30), {"t": 19.0, "c": 19.0, "chauffe": True, "dehors": 5.0}),
                  (start + timedelta(hours=8), {"t": 20.0, "c": 17.0, "chauffe": False, "dehors": 5.0})]
        hours = journal.hours_of(points, start, end)
        self.assertEqual(hours["min"][5:9], [0.0, 30.0, 60.0, 0.0])
        rec = journal.from_history("2026-11-25", {"salon": [hours]}, journal.burning_minutes(
            [(start, False), (start + timedelta(hours=20, minutes=15), True)], start, end))
        self.assertEqual(rec["pieces"]["salon"]["t"][6], 18.5)
        self.assertEqual(rec["dehors"][0], 3.0)
        self.assertEqual(rec["poele_min"][20:24], [45.0, 60.0, 60.0, 60.0])
        self.assertEqual(journal.known_hours(rec), 24)


    def test_a_power_sensor_says_when_a_thermostat_heated(self):
        # 1.2.0b18 (issue 38): the heat pump's thermostat never said it heated; its power sensor did, from 6 h to 7 h 30.
        start = datetime(2026, 11, 25, tzinfo=TZ)
        end = start + timedelta(days=1)
        points = [(start - timedelta(hours=1), {"t": 19.0, "c": 20.0, "chauffe": False, "arret": False})]
        power = [(start - timedelta(hours=2), 5.0), (start + timedelta(hours=6), 900.0),
                 (start + timedelta(hours=7, minutes=30), 8.0), (start + timedelta(hours=9), None)]
        merged = journal.with_power(points, power, 50.0)
        self.assertEqual(journal.hours_of(merged, start, end)["min"][5:10], [0.0, 60.0, 30.0, 0.0, 0.0])
        self.assertEqual(journal.with_power(points, [], 50.0), points)
        # A thermostat off heats nothing, whatever the pump draws.
        off = [(start, {"t": 19.0, "c": None, "chauffe": False, "arret": True})]
        self.assertEqual(sum(journal.hours_of(journal.with_power(off, power, 50.0), start, end)["min"]), 0.0)


class TheFigures(unittest.TestCase):
    def test_inertia_from_the_hours_nothing_heats(self):
        # 15 °C between inside and outside, the house loses 0.3 °C an hour: 0.02 an hour for each degree.
        t = [20.0 - 0.3 * h for h in range(24)]
        days = [day(n, t=t, c=19.0, out=[x - 15 for x in t]) for n in names(2)]
        k = hs.inertia(days)
        self.assertAlmostEqual(k["par_degre"], 0.02, places=4)
        self.assertAlmostEqual(k["a_15"], 0.3, places=2)
        self.assertEqual(k["demi_vie_h"], round(0.693 / k["par_degre"]))

    def test_no_inertia_while_something_heats_or_the_stove_just_stopped(self):
        t = [20.0 - 0.3 * h for h in range(24)]
        self.assertIsNone(hs.inertia([day("2026-11-25", t=t, out=5.0, heat=10.0)]))
        self.assertIsNone(hs.inertia([day("2026-11-25", t=t, out=5.0, stove=[30.0 if h % 2 else 0.0 for h in range(24)])]))

    def test_the_heat_needed_for_each_degree_day_against_the_fortnight_before(self):
        before = [day(n, out=8.0, kwh=30.0) for n in names(28)[:14]]
        now = [day(n, out=8.0, kwh=20.0, kg=2.0) for n in names(28)[14:]]
        need = hs.need(before + now, kwh_per_kg=4.0)
        self.assertEqual(need["kwh_dj"], 2.8, "(20 + 2 × 4) / 10 degree-days")
        self.assertEqual(need["avant"], 3.0)
        self.assertIsNone(hs.need([day(n, out=17.0, kwh=5.0) for n in names(14)], 4.0), "warm days are not heated days")

    def test_warming_up_and_the_heating_time(self):
        t = [18.0 + 0.5 * h for h in range(24)]
        days = [day(n, t=t, c=21.0, heat=60.0, room="chambre") for n in names(4)]
        warm = hs.warming(days, {"chambre": "Chambre"}, None)
        self.assertEqual(warm, [{"id": "chambre", "nom": "Chambre", "min_par_degre": 120, "poele": False}])
        time = hs.heating_time(days, None)
        self.assertEqual((time["poele_min"], time["autres_min"]), (0, 1440))

    def test_the_set_point_held_leaves_hors_gel_out(self):
        t = [19.8] * 12 + [18.0] * 12
        days = [day("2026-11-25", t=t, c=20.0), day("2026-11-24", t=10.0, c=7.0)]
        self.assertEqual(hs.held(days)["pct"], 50)

    def test_at_equal_cold_today_against_yesterday_and_the_week(self):
        past = [day(n, out=8.0, kwh=10.0, argent={"electrique": 2.0, "granules": 0.0}) for n in names(8)]
        past[-1] = day(past[-1]["jour"], out=8.0, kwh=10.0, argent={"electrique": 2.5, "granules": 0.0})
        today = day("2026-11-26", out=[8.0] * 12 + [None] * 12, kwh=5.0, argent={"electrique": 1.0, "granules": 0.0})
        cmp_ = hs.at_equal_cold(past, today, 12, 4.0)
        self.assertEqual(cmp_["base"], "eur")
        self.assertEqual(cmp_["aujourdhui"], 0.2, "1 € for 5 degree-days so far")
        self.assertEqual(cmp_["vs_hier"], -20)
        self.assertEqual(cmp_["vs_semaine"], 0)
        self.assertEqual(cmp_["dehors_vs_hier"], 0.0)

    def test_without_prices_the_heat_is_compared(self):
        past = [day(n, out=8.0, kwh=10.0) for n in names(8)]
        today = day("2026-11-26", out=8.0, kwh=5.0)
        self.assertEqual(hs.at_equal_cold(past, today, 24, 4.0)["base"], "kwh")

    def test_a_day_hour_by_hour_for_the_circle(self):
        # 1.6.0: today so far; the hours not reached yet are unknown, never zero.
        got = hs.by_hour({"jour": "2026-11-26", "kwh_h": [0.1, 0.256], "kg_h": [0.0, 1.0], "gaz_h": None})
        self.assertEqual(set(got), {"kwh", "kg"})
        self.assertEqual((len(got["kwh"]), got["kwh"][:3], got["kg"][1]), (24, [0.1, 0.26, None], 1.0))
        self.assertIsNone(hs.by_hour(None))
        self.assertIsNone(hs.by_hour({"jour": "2026-11-26", "kwh": 4.0}), "a day kept before without its hours")

    def test_yesterday_up_to_the_same_time(self):
        y = day("2026-11-25", kwh=12.0, kg=6.0, argent={"electrique": 2.4, "granules": 3.0})
        y["kwh_h"] = [0.5] * 24
        y["kg_h"] = [0.0] * 18 + [1.0] * 6
        at = hs.same_time(y, 12.0, 4.0)
        self.assertEqual(at, {"base": "eur", "valeur": 1.2, "electrique": 1.2, "granules": 0.0},
                         "half the electricity by noon, the stove only burned in the evening")
        self.assertEqual(hs.same_time(y, 19.5, 4.0)["granules"], 0.75, "one and a half of six hours of pellets")
        # A day kept before 1.2.0b20 has no hourly kWh: the stove's and the radiators' minutes spread them.
        old = day("2026-11-25", kwh=10.0, kg=4.0, heat=[0.0] * 12 + [30.0] * 12, stove=[60.0] * 6 + [0.0] * 18)
        at = hs.same_time(old, 6.0, 4.0)
        self.assertEqual((at["base"], at["electrique"], at["granules"]), ("kwh", 0.0, 16.0))
        self.assertIsNone(hs.same_time(None, 12.0, 4.0))
        self.assertIsNone(hs.same_time(day("2026-11-25"), 12.0, 4.0), "nothing heated")

    def test_a_kept_day_keeps_its_hours_of_kwh(self):
        d = journal.open_day("2026-11-25")
        d.update(kwh=1.0, kwh_h=[0.1] * 10, kg_h=[0.0] * 10)
        kept = journal.close(d)
        self.assertEqual((kept["kwh_h"], kept["kg_h"]), ([0.1] * 10, [0.0] * 10))

    def test_off_peak_and_the_season(self):
        days = [day(n, kwh=10.0, argent={"electrique": 2.0, "kwh_hc": 6.0, "kwh_periode": 10.0}) for n in names(3)]
        self.assertEqual(hs.off_peak(days), {"pct": 60, "kwh": 30.0})
        self.assertIsNone(hs.off_peak([day("2026-11-25", kwh=3.0)]), "without Hestia Énergie's periods")
        self.assertEqual(hs.season(300.0, 100.0, "2026-2027")["pct_poele"], 75)


class TheDaysMoney(unittest.TestCase):
    def test_electricity_at_each_hour_s_price_and_what_the_pellets_saved(self):
        now = datetime(2026, 11, 26, 12, tzinfo=TZ)
        hours = [now.replace(hour=h) for h in range(3)]
        prices = [{"price": 0.2, "period": "hc", "color": None}, {"price": 0.3, "period": "hp", "color": None},
                  {"price": 0.3, "period": "hp", "color": None}]
        out = money.heating_day(hours, [1.0, 2.0, 0.0], [0.0, 1.0, 1.0], prices, now, None, 0.4, 4.0)
        self.assertEqual(out["electrique"], 0.8)
        self.assertEqual(out["granules"], 0.8)
        self.assertEqual(out["gagne"], round(2 * 4 * 0.3 - 0.8, 2))
        self.assertEqual((out["kwh_hc"], out["kwh_periode"]), (1.0, 3.0))
        self.assertEqual(out["prix"], "energie")

    def test_without_hestia_energie_the_price_of_reglages(self):
        now = datetime(2026, 11, 26, 12, tzinfo=TZ)
        out = money.heating_day([now], [2.0], [0.0], None, now, 0.25, None, 4.0)
        self.assertEqual((out["electrique"], out["granules"], out["prix"]), (0.5, 0.0, "reglages"))
        self.assertIsNone(money.heating_day([now], [2.0], [0.0], None, now, None, None, 4.0)["electrique"])

    def test_a_tempo_hour_of_another_day_has_no_price(self):
        now = datetime(2026, 11, 26, 12, tzinfo=TZ)
        yesterday = now - timedelta(days=1)
        out = money.heating_day([yesterday], [2.0], [0.0], [{"price": 0.6, "period": "hp", "color": "red"}], now, None,
                                None, 4.0)
        self.assertIsNone(out["electrique"])


class AHouseHeatedWithGas(unittest.TestCase):
    """1.2.0b27: the gas a boiler burnt to heat a day (`gaz_kwh`, `argent.gaz`) counts in the day's heat and cost."""

    def gas_day(self, name, gas=30.0, eur=3.6, **more):
        d = day(name, **more)
        d["gaz_kwh"] = gas
        d["argent"] = {**d.get("argent", {}), "gaz": eur}
        return d

    def test_the_gas_counts_in_the_heat_and_in_the_cost(self):
        d = self.gas_day("2026-11-25", kwh=2.0, argent={"electrique": 0.5})
        self.assertEqual(hs.heat_kwh(d, 4.18), round(2.0 + 30.0 * hs.GAS_HEAT, 2))
        self.assertEqual(hs.cost(d), 4.1)
        self.assertEqual(hs.cost(d, gas=False), 0.5, "the electricity and the pellets alone, when asked")
        alone = self.gas_day("2026-11-25")
        self.assertEqual((hs.heat_kwh(alone, 4.18), hs.cost(alone)), (27.0, 3.6), "a house with nothing but its boiler")

    def test_a_gas_without_price_leaves_the_day_without_euros(self):
        d = self.gas_day("2026-11-25", eur=None, kwh=2.0, argent={"electrique": 0.5})
        self.assertIsNone(hs.cost(d))
        self.assertEqual(hs.heat_kwh(d, 4.18), 29.0, "its heat is still known")

    def test_a_day_whose_gas_is_not_known_yet_says_nothing(self):
        d = self.gas_day("2026-11-25", gas=None, eur=None, kwh=2.0, argent={"electrique": 0.5})
        self.assertTrue(hs.gas_unknown(d))
        self.assertIsNone(hs.heat_kwh(d, 4.18), "never a part of the day for the whole of it")
        self.assertIsNone(hs.cost(d))
        self.assertEqual(hs.known_heat(d, 4.18), 2.0, "the bars still draw what is known")

    def test_a_house_without_gas_counts_as_before(self):
        d = day("2026-11-25", kwh=2.0, kg=3.0, argent={"electrique": 0.5, "granules": 1.2})
        self.assertFalse(hs.gas_unknown(d))
        self.assertEqual(hs.heat_kwh(d, 4.0), 14.0)
        self.assertEqual(hs.cost(d), 1.7)
        row = hs.month([d], 4.0)[0]
        self.assertEqual((row["chaleur_kwh"], row["gaz_kwh"], row["gaz_inconnu"]), (14.0, None, False))

    def test_the_thirty_days_give_the_gas_apart(self):
        late = self.gas_day("2026-11-25", gas=None, eur=None, kwh=2.0, argent={"electrique": 0.5})
        rows = hs.month([self.gas_day("2026-11-24", kwh=2.0, argent={"electrique": 0.5}), late], 4.0)
        self.assertEqual((rows[0]["gaz_kwh"], rows[0]["eur_gaz"], rows[0]["chaleur_gaz_kwh"]), (30.0, 3.6, 27.0))
        self.assertEqual(rows[0]["chaleur_kwh"], 29.0)
        self.assertEqual((rows[1]["gaz_kwh"], rows[1]["eur_gaz"], rows[1]["chaleur_gaz_kwh"]), (None, None, None))
        self.assertEqual(rows[1]["chaleur_kwh"], 2.0)
        self.assertEqual([r["gaz_inconnu"] for r in rows], [False, True], "the card writes no figure for a day that waits")

    def test_the_need_reads_the_gas(self):
        days = [self.gas_day(n, out=5.0) for n in names(5)]
        self.assertEqual(hs.need(days, 4.0)["kwh_dj"], round(27.0 / 13.0, 2))

    def test_today_is_not_compared_while_its_gas_is_not_known(self):
        past = [self.gas_day(n, out=5.0) for n in names(8, "2026-11-25")]
        today = self.gas_day("2026-11-26", gas=None, eur=None, out=5.0, kwh=1.0, argent={"electrique": 0.2})
        found = hs.at_equal_cold(past, today, 12, 4.0)
        self.assertEqual(found["base"], "eur")
        self.assertIsNone(found["aujourdhui"], "today's electricity alone is not set against days with their gas")
        self.assertEqual(found["hier"], round(3.6 / 13.0, 3))
        self.assertEqual(found["hier_vs_semaine"], 0)
        # Yesterday's gas not counted yet: nothing to compare, and the days before keep their euros.
        past[-1] = self.gas_day("2026-11-25", gas=None, eur=None, out=5.0)
        self.assertIsNone(hs.at_equal_cold(past, today, 12, 4.0))

    def test_yesterday_at_the_same_time_leaves_the_gas_out(self):
        y = self.gas_day("2026-11-25", kwh=4.0, argent={"electrique": 1.0})
        y["kwh_h"] = [0.0] * 12 + [4.0] + [0.0] * 11
        self.assertEqual(hs.same_time(y, 13, 4.0), {"base": "eur", "valeur": 1.0, "electrique": 1.0, "granules": 0.0})
        self.assertIsNone(hs.same_time(self.gas_day("2026-11-25"), 13, 4.0), "nothing known by the hour")

    def test_yesterday_at_the_same_time_with_a_gas_counter_read_live(self):
        """A gas counter read live gives the gas hour by hour (`gaz_h`): yesterday's mark then holds its gas."""
        y = self.gas_day("2026-11-25", gas=40.0, eur=4.0)
        y["gaz_h"] = [1.0] * 6 + [2.0] * 6 + [0.0] * 12
        self.assertEqual(hs.same_time(y, 6, 4.0), {"base": "eur", "valeur": 1.33, "electrique": 0.0,
                                                   "granules": 0.0, "gaz": 1.33}, "6 of the 18 counted by 6 h")
        self.assertEqual(hs.same_time(y, 12, 4.0)["gaz"], 4.0)
        y["argent"] = {}
        self.assertEqual(hs.same_time(y, 12, 4.0), {"base": "kwh", "valeur": 36.0, "electrique": 0.0, "granules": 0.0,
                                                    "gaz": 36.0}, "no price: the heat the gas gave, 90 % of it")


if __name__ == "__main__":
    unittest.main()

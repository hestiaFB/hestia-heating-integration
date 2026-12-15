"""The pellets' tank empty, seen from the smoke (1.1.0b9, engine/tank.py), replayed on a made-up evening shaped like
the one of 27 November: flame 1 steady around 120 °C, then the smoke falling while the flame does not change."""
import unittest
from datetime import datetime, timedelta

from custom_components.hestia_heating.engine import granules, health, tank, tuning

START = datetime(2026, 11, 27, 18, 0)


def stove(smoke, flame=1, etat="chauffe", plug=None):
    return {"etat": etat, "flamme": flame, "fumees": smoke, "prise_w": plug}


class Evening:
    def __init__(self, mem=None):
        self.mem, self.now, self.doubt = mem, START, None

    def burn(self, minutes, smoke, **kw):
        """One look a minute for `minutes`, the smoke given as a number or a function of the minute."""
        for m in range(minutes):
            value = smoke(m) if callable(smoke) else smoke
            self.mem, self.doubt = tank.watch(self.mem, stove(value, **kw), self.now)
            self.now += timedelta(minutes=1)
        return self.doubt


class TankEmpty(unittest.TestCase):
    def tearDown(self):
        tuning.set_values(None)

    def test_nothing_before_the_flame_is_learnt(self):
        e = Evening()
        # 25 minutes at flame 1: not yet steady long enough to learn half an hour of it, then the smoke falls.
        self.assertIsNone(e.burn(25, 120))
        self.assertIsNone(e.burn(30, lambda m: 120 - m * 2))
        self.assertLess(e.mem["normes"]["1"]["n"], tank.LEARNT)

    def test_the_evening_of_27_november(self):
        e = Evening()
        self.assertIsNone(e.burn(60, lambda m: 118 + (m % 5)))   # learnt: about 120 °C at flame 1
        self.assertAlmostEqual(e.mem["normes"]["1"]["c"], 120, delta=2)
        self.assertIsNone(e.burn(10, 113))                        # 7 °C under: not yet
        doubt = e.burn(12, 102)                                   # 16 °C under: the doubt
        self.assertIsNotNone(doubt)
        self.assertIn("son réservoir de granulés est peut-être vide", doubt["texte"])
        self.assertIn("en flamme 1", doubt["texte"])
        # The level is not learnt down while in doubt.
        self.assertAlmostEqual(e.mem["normes"]["1"]["c"], 120, delta=2)
        # The stove stops by itself: the doubt stays, said differently.
        e.mem, doubt = tank.watch(e.mem, stove(70, etat="eteint"), e.now)
        self.assertIn("Le poêle s’est arrêté", doubt["texte"])
        # Filled and lit again: gone once the smoke is back near its level.
        self.assertIsNotNone(e.burn(5, 90, flame=3))
        self.assertIsNone(e.burn(2, 118, flame=3))

    def test_a_fast_fall_counts_once_a_little_under(self):
        e = Evening()
        e.burn(60, 120)
        doubt = e.burn(10, lambda m: 120 - m * 1.2)               # 120 → 109: 11 °C in 10 minutes
        self.assertIsNotNone(doubt)

    def test_a_start_whose_smoke_still_climbs_is_no_doubt(self):
        # 1.2.0b19 (Frank, 1 December 17 h 33, « c'est un faux positif »): flame 5 learnt near 175 °C; lit again, « On »
        # at flame 5 from 17 h 13, the smoke climbs (106 °C, then about 2 °C a minute, 159 °C at 17 h 32, 175 °C
        # 30 to 45 minutes after « On »). Hestia judged from 20 minutes on: 159 is 15.8 °C under 174.8, a doubt.
        e = Evening()
        e.burn(60, lambda m: 173 + (m % 4), flame=5)
        self.assertAlmostEqual(e.mem["normes"]["5"]["c"], 175, delta=2)
        e.burn(30, 40, flame=None, etat="eteint")
        e.burn(10, 60, flame=5, etat="allumage")
        climb = lambda m: min(175, 106 + m * 2.6 if m < 10 else 132 + (m - 10) * 1.4)
        seen = [e.burn(1, climb(m), flame=5) for m in range(45)]
        self.assertEqual([d for d in seen if d], [])
        # A real empty tank still says so after a start: settled, then falling.
        self.assertIsNotNone(e.burn(25, lambda m: 174 - m * 1.0, flame=5))

    def test_a_new_flame_waits_for_its_smoke_to_settle(self):
        e = Evening()
        e.burn(60, 140, flame=3)
        e.burn(60, 120, flame=1)
        # From flame 1 to flame 3: the smoke climbs slowly, never a doubt.
        self.assertIsNone(e.burn(30, lambda m: min(140, 120 + m), flame=3))

    def test_never_when_set_to_0_and_each_stove_its_own_level(self):
        tuning.set_values({"reservoir_ecart_c": 0})
        e = Evening()
        e.burn(60, 120)
        self.assertIsNone(e.burn(20, 60))
        tuning.set_values(None)
        # A stove whose flame 1 smokes at 80 °C: 80 is its normal, not a tank empty.
        e = Evening()
        self.assertIsNone(e.burn(90, 80))
        self.assertAlmostEqual(e.mem["normes"]["1"]["c"], 80, delta=1)

    def test_no_pellet_is_counted_while_in_doubt(self):
        # engine/house.py gives the pellets' count the stove as « vide » while in doubt: no kilo an hour.
        self.assertGreater(granules.rate(stove(100)), 0)
        self.assertEqual(granules.rate({**stove(100), "etat": "vide"}), 0)

    def test_it_becomes_a_souci_of_the_brick(self):
        e = Evening()
        e.burn(60, 120)
        doubt = e.burn(12, 100, plug=9)
        self.assertIn("Sa prise tire 9 W.", doubt["texte"])
        shown, mem, orders = health.check({"reservoir": doubt}, {}, e.now)
        self.assertEqual([s["sujet"] for s in shown], ["reservoir"])
        self.assertEqual(orders[0]["sujet"], "sante_reservoir")
        shown, mem, orders = health.check({"reservoir": None}, mem, e.now + timedelta(minutes=30))
        self.assertEqual(shown, [])
        self.assertEqual([o["geste"] for o in orders], ["effacer", "notifier"])
        self.assertIn("de nouveau des granulés", orders[1]["texte"])


    def test_a_new_start_lifts_the_doubt_without_a_word(self):
        """1.2.0b32 (Frank, 15 December: « le message que les fumées sont bien revenues, mais le problème était
        d'hier soir »): the stove stopped in doubt, then lit again: the souci goes at the start, its notice is cleared,
        no « réglé »."""
        e = Evening()
        e.burn(60, 120)
        doubt = e.burn(12, 100)
        shown, mem, orders = health.check({"reservoir": doubt}, {}, e.now)
        e.mem, doubt = tank.watch(e.mem, stove(60, etat="alarme"), e.now + timedelta(hours=8))
        self.assertIn("Le poêle s’est arrêté", doubt["texte"])
        e.mem, lifted = tank.watch(e.mem, stove(40, etat="allumage"), e.now + timedelta(hours=15))
        self.assertIsNone(e.mem["doute"])
        shown, mem, orders = health.check({"reservoir": lifted}, mem, e.now + timedelta(hours=15))
        self.assertEqual(shown, [])
        self.assertEqual(orders, [{"geste": "effacer", "sujet": "sante_reservoir"}])
        self.assertNotIn("reservoir", mem)

if __name__ == "__main__":
    unittest.main()

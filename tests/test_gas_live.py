"""A gas counter read live (1.2.0b27, engine/gas_live.py): what the boiler burns now, and its share by room."""
import unittest
from datetime import date, timedelta

from custom_components.hestia_heating.engine import gas_live

# A made-up meter: a pulse every 10 litres, 11.2 kWh in a m³.
STEP, KWH = 0.01, 11.2


def pulses(*seconds):
    """The counter's steps at these seconds, 10 litres each."""
    return [(float(at), 100 + n * STEP) for n, at in enumerate(seconds)]


class TheBoilerNow(unittest.TestCase):
    def test_the_power_comes_from_the_last_two_steps(self):
        # 10 litres in a minute: 0.112 kWh in 1/60 h.
        self.assertEqual(gas_live.power_kw(pulses(0, 60), 70, KWH), 6.72)
        self.assertEqual(gas_live.power_kw(pulses(0, 60, 90), 95, KWH), 13.44, "the steps come closer: it burns more")

    def test_a_late_step_says_it_burns_less(self):
        self.assertEqual(gas_live.power_kw(pulses(0, 60), 180, KWH), 3.36, "two minutes without a step: half at most")

    def test_a_long_silence_says_it_does_not_burn(self):
        self.assertEqual(gas_live.power_kw(pulses(0, 60), 60 + gas_live.IDLE_S + 1, KWH), 0.0)
        # A slow counter (a step every 4 minutes) is given three of its gaps before it is said stopped.
        self.assertGreater(gas_live.power_kw(pulses(0, 240), 240 + 600, KWH), 0.0)
        self.assertEqual(gas_live.power_kw(pulses(0, 240), 240 + 721, KWH), 0.0)

    def test_the_first_step_after_a_stop_says_nothing_yet(self):
        self.assertIsNone(gas_live.power_kw(pulses(0, 7200), 7230, KWH), "two hours between the steps: no power")
        self.assertEqual(gas_live.power_kw(pulses(0, 7200), 7200 + 400, KWH), 0.0, "and it stopped again")
        self.assertIsNone(gas_live.power_kw(pulses(0), 30, KWH), "one step only")
        self.assertEqual(gas_live.power_kw(pulses(0), 400, KWH), 0.0)

    def test_nothing_is_guessed(self):
        self.assertIsNone(gas_live.power_kw([], 10, KWH))
        self.assertIsNone(gas_live.power_kw(pulses(0, 60), 70, None), "the kWh of a m³ are not known")

    def test_the_units_read(self):
        self.assertEqual([gas_live.unit_kind(u) for u in ("m³", "L", "kWh", "Wh", "MWh", "ft³", None)],
                         ["m³", "m³", "kWh", "kWh", "kWh", None, None])


class TheKwhOfACubicMetre(unittest.TestCase):
    def days(self, unit="m³", complete=True):
        return [{"day": date(2026, 11, 1) + timedelta(days=n), "gas_kwh": 22.4 + n, "gas_quantity": (22.4 + n) / KWH,
                 "gas_unit": unit, "gas_complete": complete} for n in range(40)]

    def test_read_from_hestia_energie_s_days(self):
        self.assertEqual(gas_live.kwh_per_m3(self.days()), KWH)

    def test_never_guessed(self):
        self.assertIsNone(gas_live.kwh_per_m3(self.days(unit="kWh")), "a gas counted in kWh says nothing of a m³")
        self.assertIsNone(gas_live.kwh_per_m3(self.days(complete=False)))
        self.assertIsNone(gas_live.kwh_per_m3([]))


class TheShareByRoom(unittest.TestCase):
    def test_by_the_power_of_the_radiators_that_heat(self):
        self.assertEqual(gas_live.share(6.0, {"salon": 2000.0, "bureau": 1000.0}), {"salon": 4.0, "bureau": 2.0})
        self.assertEqual(gas_live.share(6.0, {"salon": 1.0, "bureau": 1.0}), {"salon": 3.0, "bureau": 3.0})

    def test_nothing_to_share(self):
        self.assertEqual(gas_live.share(6.0, {}), {}, "no room heats: the hot water, or the boiler itself")
        self.assertEqual(gas_live.share(0.0, {"salon": 2000.0}), {})
        self.assertEqual(gas_live.share(None, {"salon": 2000.0}), {})


if __name__ == "__main__":
    unittest.main()

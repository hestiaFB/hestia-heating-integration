"""The gas burnt now, shared between the rooms that heat (1.2.0b27, engine/gas_live.py)."""
from pathlib import Path
import sys
import unittest

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "custom_components" / "hestia_heating"))
from engine import gas_live  # noqa: E402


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

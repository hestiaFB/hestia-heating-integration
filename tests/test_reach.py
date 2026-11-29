"""What the stove heats, room by room (engine/reach.py, 1.2.0b5), from an invented house's journal."""
from __future__ import annotations

import unittest

from engine import reach


def day(name, burn, rooms):
    """A closed day: the stove's minutes each hour, and each room's {"t", "min"}."""
    return {"jour": name, "poele_min": burn, "pieces": rooms}


def climb(start, steps):
    out, t = [], start
    for s in steps:
        out.append(round(t, 2))
        t += s
    return out


# The stove burns from 8 h to 20 h, off the rest of the day.
BURN = [0.0] * 8 + [60.0] * 12 + [0.0] * 4
ON = [h for h in range(24) if BURN[h] >= 45]


def house_day(name, upstairs_gain=0.9, far_gain=0.1, closed=False):
    """Off, every room cools 0,2 °C an hour; burning, the stove's room is held at 21,5, upstairs warms, the far room a
    little. The far room's radiator heats in the evening (those hours are not read)."""
    stove = [19.0 if h < 8 else 21.5 if h < 20 else 21.0 for h in range(24)]
    up = climb(18.0, [(-0.2 if BURN[h] == 0 else upstairs_gain - 0.2) for h in range(24)])
    far = climb(17.5, [(-0.2 if BURN[h] == 0 else far_gain - 0.2) for h in range(24)])
    far_heat = [0.0] * 20 + [40.0] * 4
    rooms = {"salon": {"t": stove, "min": [0.0] * 24},
             "haut": {"t": up if not closed else climb(18.0, [-0.1] * 24), "min": [0.0] * 24},
             "loin": {"t": far, "min": far_heat}}
    return day(name, BURN, rooms)


class Learn(unittest.TestCase):
    def test_upstairs_a_lot_the_far_room_not(self):
        learned = reach.learn([house_day(f"2026-11-{d:02d}") for d in range(20, 27)], "salon")
        self.assertEqual(learned["jours"], 7)
        up, far = learned["pieces"]["haut"], learned["pieces"]["loin"]
        self.assertEqual((up["part"], up["poids"]), ("beaucoup", 1.0))
        self.assertAlmostEqual(up["gain_h"], 0.9, places=1)
        self.assertEqual(far["part"], "pas")
        self.assertNotIn("salon", learned["pieces"])
        # Where upstairs sits against the stove's room once the stove has burned a few hours: over it by the evening.
        self.assertIsNotNone(up["ecart"])

    def test_nothing_said_before_enough_hours(self):
        short = house_day("2026-11-20")
        short["poele_min"] = [0.0] * 8 + [60.0] * 3 + [0.0] * 13      # three hours of stove
        learned = reach.learn([short], "salon")
        self.assertIsNone(learned["pieces"]["haut"]["part"])
        self.assertEqual(learned["pieces"]["haut"]["poids"], reach.WEIGHT_FIRST)

    def test_a_door_shut_shows_within_the_days_read(self):
        days = [house_day(f"2026-11-{d:02d}", closed=True) for d in range(20, 27)]
        self.assertEqual(reach.learn(days, "salon")["pieces"]["haut"]["part"], "pas")

    def test_parts(self):
        self.assertEqual([reach.part(g) for g in (None, 0.0, 0.2, 0.59, 0.6)], [None, "pas", "un_peu", "un_peu",
                                                                                 "beaucoup"])
        self.assertEqual([reach.weight(g) for g in (None, -0.3, 0.3, 1.2)], [0.5, 0.0, 0.5, 1.0])


if __name__ == "__main__":
    unittest.main()

"""What Chauffage reads of Versatile Thermostat, SmartPI and Intelligent Heating Pilot (1.4.0b1, engine/extensions.py),
and only reads. Made-up values, in the shapes their documentations give."""
import unittest
from datetime import datetime, timedelta

from custom_components.hestia_heating.engine import extensions, health, sources

NOW = datetime(2026, 12, 21, 12, 0)

# A SmartPI diagnostic sensor, schema 2: a = 0.08 °C a minute at full power, tau 900 min, dead time 1 200 s.
SMARTPI = {"schema_version": 2, "live": {
    "model": {"a": 0.08, "tau_min": 900, "tau_reliable": True, "deadtime_heat_s": 1200, "deadtime_heat_reliable": True,
              "confidence": "ab_ok"},
    "summary": {"step": "ready", "step_progress_percent": 100, "waiting_for": None}}}


def vt(**more):
    """A Versatile Thermostat over a switch, regulated by SmartPI."""
    attrs = {"preset_mode": "eco", "temperature": 19, "current_temperature": 18.6,
             "vtherm_over_switch": {"function": "smartpi"},
             "specific_states": {"regulation_diagnostics": "sensor.chambre_smartpi_diagnostic", "messages": []}}
    attrs.update(more)
    return attrs


class VersatileThermostat(unittest.TestCase):

    def test_a_timed_boost_and_what_comes_back(self):
        d = extensions.derogation(vt(timed_preset_manager={
            "is_active": True, "preset": "boost", "original_preset": "eco", "end_time": "2026-12-21T14:18:00+01:00",
            "is_manual_override": False}))
        self.assertEqual(d, {"mode": "boost", "consigne": None, "fin": "2026-12-21T14:18:00+01:00", "main": False,
                             "reprise": "eco"})

    def test_a_set_point_changed_by_hand(self):
        d = extensions.derogation(vt(temperature=21.5, timed_preset_manager={
            "is_active": True, "preset": "none", "is_manual_override": True, "end_time": "2026-12-21T16:00:00+01:00"}))
        self.assertEqual((d["mode"], d["consigne"], d["main"]), (None, 21.5, True))

    def test_nothing_timed(self):
        self.assertIsNone(extensions.derogation(vt()))
        self.assertIsNone(extensions.derogation(vt(timed_preset_manager={"is_active": False})))
        self.assertIsNone(extensions.derogation({}))

    def test_what_it_forces_its_silent_radiators_and_its_regulation(self):
        a = vt(unavailable_underlying_entities=["switch.radiateur_chambre"])
        a["specific_states"]["messages"] = ["target_temp_window_eco"]
        self.assertTrue(extensions.forced(a))
        self.assertEqual(extensions.silent(a), ["switch.radiateur_chambre"])
        self.assertEqual(extensions.regulation(a), extensions.SMARTPI)
        self.assertEqual(extensions.REGULATION[extensions.regulation(a)], "régulé par SmartPI")
        self.assertIsNone(extensions.forced(vt()))
        self.assertEqual(extensions.silent(vt()), [])

    def test_a_shape_it_does_not_know_is_left_out(self):
        self.assertIsNone(extensions.smartpi("sensor.x", "ready", {**SMARTPI, "schema_version": 3}))
        self.assertIsNone(extensions.smartpi("sensor.x", "ready", {"schema_version": 2}))
        self.assertIsNone(extensions.ihp({}))


class SmartPI(unittest.TestCase):

    def test_what_the_room_learnt_in_hours_and_minutes(self):
        s = extensions.smartpi("sensor.chambre_smartpi_diagnostic", "stable", SMARTPI)
        self.assertEqual((s["gain_h"], s["garde_h"], s["reagit_min"], s["sur"]), (4.8, 15.0, 20, True))
        self.assertEqual(s["entite"], "sensor.chambre_smartpi_diagnostic")

    def test_a_time_constant_not_known_yet_is_not_said(self):
        attrs = {**SMARTPI, "live": {**SMARTPI["live"], "model": {**SMARTPI["live"]["model"], "tau_min": 9999,
                                                                    "confidence": "ab_degraded"},
                                      "summary": {"step": "learning", "step_progress_percent": 40,
                                                  "waiting_for": "night or cloudy period"}}}
        s = extensions.smartpi("sensor.x", "learning", attrs)
        self.assertIsNone(s["garde_h"])
        self.assertFalse(s["sur"])
        self.assertEqual(s["attend"], "une nuit ou un temps couvert")
        self.assertEqual(s["progression"], 40)

    def test_an_auto_tpi_thermostat_is_not_smartpi(self):
        a = vt(vtherm_over_switch={"function": "auto_tpi"})
        self.assertEqual(extensions.regulation(a), "auto_tpi")


class IntelligentHeatingPilot(unittest.TestCase):

    def test_its_next_preheating(self):
        i = extensions.ihp({"anticipated_start_time": "2026-12-21T06:40:00+01:00",
                            "next_schedule_time": "2026-12-21T07:00:00+01:00", "global_learned_heating_slope": "1.7",
                            "contextual_learned_heating_slope": "1.8", "prediction_confidence": "72.4",
                            "dead_time": "25", "preheating_enabled": "on", "_entite": "sensor.ihp_chambre_start"})
        self.assertEqual((i["pente"], i["temps_mort_min"], i["confiance"], i["actif"]), (1.7, 25, 72, True))
        self.assertEqual(i["demarrage"], "2026-12-21T06:40:00+01:00")

    def test_switched_off_and_unknown_values(self):
        i = extensions.ihp({"anticipated_start_time": "unknown", "preheating_enabled": "off"})
        self.assertEqual((i["actif"], i["demarrage"], i["pente"]), (False, None, None))

    def test_whether_it_reads_the_hestia_planning(self):
        ihp = {"cible": "2026-12-21T07:00:00+01:00"}
        self.assertTrue(extensions.reads_hestia(ihp, "2026-12-21T07:03:00+01:00"))
        self.assertFalse(extensions.reads_hestia(ihp, "2026-12-21T20:00:00+01:00"))
        self.assertIsNone(extensions.reads_hestia(ihp, None))
        self.assertIsNone(extensions.reads_hestia(None, "2026-12-21T07:00:00+01:00"))


class Sources(unittest.TestCase):

    def test_a_thermostat_carries_what_it_says(self):
        a = vt(unavailable_underlying_entities=["switch.radiateur_chambre"], total_energy=12.5,
               timed_preset_manager={"is_active": True, "preset": "boost", "original_preset": "eco",
                                     "end_time": "2026-12-21T14:18:00+01:00", "is_manual_override": False})
        climate = {"entity_id": "climate.vt_chambre", "state": "heat", "attributes": a, "platform": "versatile_thermostat",
                   "room": "chambre", "name": "Radiateur chambre", "energie": None, "puissance": None,
                   "puissance_mesuree": None, "vu": NOW.isoformat(),
                   "smartpi": extensions.smartpi("sensor.chambre_smartpi_diagnostic", "stable", SMARTPI), "ihp": None}
        s = sources.read(climate)
        self.assertEqual(s["derogation"]["mode"], "boost")
        self.assertEqual(s["muets"], ["switch.radiateur_chambre"])
        self.assertEqual(s["regulation"], extensions.SMARTPI)
        self.assertEqual(s["smartpi"]["gain_h"], 4.8)


class SilentRadiators(unittest.TestCase):

    def test_a_radiator_that_does_not_answer_is_said_after_ten_minutes(self):
        facts = {"pret": True, "radiateurs": [{"piece": "Chambre", "entites": ["Radiateur chambre"]}]}
        shown, mem, orders = health.check(facts, {}, NOW)
        self.assertEqual(shown, [], "not at once: a restart")
        shown, mem, orders = health.check(facts, mem, NOW + timedelta(minutes=11))
        self.assertEqual([s["sujet"] for s in shown], ["radiateurs"])
        self.assertIn("un radiateur ne répond plus à Versatile Thermostat", shown[0]["texte"])
        self.assertIn("Chambre (Radiateur chambre)", shown[0]["texte"])
        self.assertTrue(orders)
        shown, mem, orders = health.check({"pret": True, "radiateurs": []}, mem, NOW + timedelta(minutes=20))
        self.assertEqual(shown, [])
        self.assertEqual([(o["geste"], o["sujet"]) for o in orders],
                         [("effacer", "sante_radiateurs"), ("notifier", "sante_radiateurs_regle")])
        self.assertEqual(orders[1]["texte"], "Les radiateurs répondent de nouveau à Versatile Thermostat.")


if __name__ == "__main__":
    unittest.main()

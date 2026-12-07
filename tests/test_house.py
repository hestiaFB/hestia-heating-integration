"""The house in one sentence, room by room, from a made-up house: what the tab and the card say."""
from datetime import timedelta
import unittest

import maison_fictive as m
from engine import house


class House(unittest.TestCase):
    def setUp(self):
        self.view = house.build(m.snapshot())
        self.rooms = {r["id"]: r for r in self.view["pieces"]}

    def test_the_sentence_names_the_stove_its_flame_and_the_help(self):
        h = self.view["maison"]
        self.assertEqual(h["etat"], "chauffe")
        self.assertEqual(h["titre"], "Le poêle chauffe, flamme 3. Un radiateur en appoint. La clim rafraîchit une pièce.")
        self.assertIn("Cette nuit −3 °C dehors.", h["texte"])
        self.assertIn("Prochain changement à 22 h 30 : bureau et chambre d’amis éco.", h["texte"])

    def test_the_stove_draws_no_electricity(self):
        # Only the office's radiator counts: the stove's thermostat drives a stove, not a heater.
        self.assertEqual(self.view["maison"]["electrique_w"], 600)
        stove_source = next(s for s in self.view["sources"] if s["id"] == "climate.vt_poele")
        self.assertEqual(stove_source["type"], "poele")
        self.assertIsNone(stove_source["puissance_w"])

    def test_the_stoves_room_comes_first_then_by_name(self):
        self.assertEqual([r["id"] for r in self.view["pieces"]], ["sejour", "atelier", "bureau", "amis"])
        living = self.rooms["sejour"]
        self.assertTrue(living["poele"])
        self.assertEqual(living["badge"], {"texte": "poêle · boost · flamme 3", "ton": "stove"})
        self.assertEqual(living["consigne"], 21.0)
        self.assertIn("Électrique en appoint seulement sous 17 °C", living["raison"])

    def test_each_room_says_what_it_does(self):
        self.assertEqual(self.rooms["bureau"]["badge"], {"texte": "confort · chauffe", "ton": "heat"})
        self.assertEqual(self.rooms["bureau"]["raison"], "Confort jusqu’à 22 h 30, puis éco")
        self.assertEqual(self.rooms["amis"]["badge"]["texte"], "fenêtre ouverte")
        self.assertEqual(self.rooms["amis"]["etat"], "repos")
        self.assertEqual(self.rooms["atelier"]["etat"], "rafraichit")
        self.assertEqual(self.rooms["atelier"]["badge"]["ton"], "cold")

    def test_each_room_gives_its_modes_for_the_card(self):
        # The card's mode buttons: the presets its main thermostat offers, « none » left out, and the one it is on.
        bureau = self.rooms["bureau"]
        self.assertEqual(bureau["principal"], "climate.vt_bureau")
        self.assertEqual(bureau["modes"], ["frost", "eco", "comfort", "boost"])
        self.assertEqual(bureau["preset"], "comfort")
        self.assertFalse(bureau["recopie"])
        # The air conditioner offers no preset: no button.
        self.assertEqual(self.rooms["atelier"]["modes"], [])

    def test_each_room_gives_its_modes_set_points(self):
        # 1.0.1b2: the compact card writes each mode's set point on its button (Versatile Thermostat's presets).
        bureau = self.rooms["bureau"]
        self.assertEqual(bureau["consignes"], {"eco": 17.0, "comfort": 19.0, "boost": 21.0, "frost": 7.0})
        self.assertEqual(self.rooms["atelier"]["consignes"], {})

    def test_a_heat_pump_heats_by_its_power_sensor(self):
        # 1.2.0b18 (issue 38): a heat pump's thermostat that never says it heats (no hvac_action, no demand); the
        # power sensor chosen on its room's page decides: over 50 W it heats, and its watts show.
        from engine import sources
        pac = {"entity_id": "climate.pac", "state": "heat", "platform": "pac_demo", "name": "PAC", "room": "sejour",
               "attributes": {"friendly_name": "PAC", "temperature": 20.0, "current_temperature": 19.0}}
        self.assertEqual(sources.read(pac)["etat"], "repos")
        seen = sources.read({**pac, "puissance": "sensor.pac_power", "puissance_mesuree": 850.0})
        self.assertEqual((seen["etat"], seen["puissance_w"], seen["puissance_capteur"]), ("chauffe", 850, "sensor.pac_power"))
        self.assertEqual(sources.read({**pac, "puissance_mesuree": 12.0})["etat"], "repos")
        # Off stays off, whatever the pump draws (its standby, a defrost).
        self.assertEqual(sources.read({**pac, "state": "off", "puissance_mesuree": 900.0})["etat"], "arret")
        # The sensor says nothing: the thermostat's own word stays.
        self.assertEqual(sources.read({**pac, "puissance_mesuree": None})["etat"], "repos")
        self.assertEqual((sources.watts("1.2", "kW"), sources.watts("40", "W"), sources.watts("unavailable", "W")),
                         (1200.0, 40.0, None))

    def test_a_power_sensor_s_day_as_a_demand(self):
        # 1.2.0b20 (issue 38): the clock of a heat pump whose thermostat gives no demand.
        from engine import sources
        self.assertEqual(sources.demand_of_power([(0, "0.9"), (1, "0.02"), (2, "unavailable")], "kW"),
                         [(0, 100.0), (1, 0.0), (2, None)])
        self.assertEqual(sources.demand_of_power([(0, 49.0), (1, 50.0)], "W"), [(0, 0.0), (1, 100.0)])

    def test_what_a_thermostat_says_it_does_as_a_demand(self):
        # 1.2.0b27: the clock of a Versatile Thermostat over a radiator valve, which gives no demand.
        from engine import sources
        self.assertEqual(sources.demand_of_action([(0, "idle"), (1, "heating"), (2, "preheating"), (3, "off"),
                                                   (4, None), (5, "unavailable")]),
                         [(0, 0.0), (1, 100.0), (2, 100.0), (3, 0.0), (4, None), (5, None)])
        self.assertEqual(sources.WATER, ("vanne", "plancher"))

    def test_nobody_there_the_buttons_say_the_away_set_points(self):
        # 1.1.0b10 (28 November): Versatile Thermostat's presence sensor « off », it holds confort at comfort_away
        # (18 °C), not comfort (19 °C): the buttons say what it applies, as on its own card.
        from engine import sources
        presets = {"frost_temp": 15.0, "eco_temp": 18.0, "comfort_temp": 19.0, "boost_temp": 21.0,
                   "frost_away_temp": 15.0, "eco_away_temp": 17.0, "comfort_away_temp": 18.0, "boost_away_temp": 19.0}
        away = m.vt("climate.vt_chambre", "Radiateur chambre", "chambre", preset="comfort", target=18.0,
                    preset_temperatures=presets, presence_manager={"presence_state": "off"})
        seen = sources.read(away)
        self.assertTrue(seen["absence"])
        self.assertEqual(seen["prereglages"], {"frost": 15.0, "eco": 17.0, "comfort": 18.0, "boost": 19.0})
        self.assertEqual(seen["prereglages"]["comfort"], seen["consigne"])
        # Someone home: the presets themselves.
        home = m.vt("climate.vt_chambre", "Radiateur chambre", "chambre", preset="comfort", target=19.0,
                    preset_temperatures=presets, presence_manager={"presence_state": "on"})
        self.assertEqual(sources.read(home)["prereglages"], {"frost": 15.0, "eco": 18.0, "comfort": 19.0, "boost": 21.0})
        # Without presence_state, Versatile Thermostat's own message says it.
        said = m.vt("climate.vt_chambre", "Radiateur chambre", "chambre", preset_temperatures=presets,
                    specific_states={"messages": ["target_temp_absence_detected"]})
        self.assertEqual(sources.read(said)["prereglages"]["eco"], 17.0)
        # No presence sensor at all: never away.
        self.assertFalse(sources.read(m.vt("climate.vt_x", "X", "x"))["absence"])

    def test_a_copied_thermostat_greys_out_the_card_s_modes(self):
        # A lab copies the home: a press on a mode would reach the other house.
        view = house.build(m.snapshot(copies=["climate.vt_bureau"]))
        rooms = {r["id"]: r for r in view["pieces"]}
        self.assertTrue(rooms["bureau"]["recopie"])
        self.assertFalse(rooms["amis"]["recopie"])

    def test_the_stove_and_its_pellets(self):
        s = self.view["poele"]
        self.assertEqual((s["etat"], s["en_feu"], s["flamme"], s["flamme_max"]), ("chauffe", True, 3, 5))
        self.assertEqual(s["thermostat"], "climate.vt_poele")
        self.assertEqual(s["demande_pct"], 60)
        self.assertTrue(s["prise_tourne"])
        self.assertEqual(s["ecritures"], 4)
        self.assertEqual(s["ecritures_max"], 20)   # the house's own quota of orders a day (20 by default)
        # 1.0: its sentence, for the card and the Poêle page (engine/stove_says.py).
        self.assertEqual(s["phrase"], {"texte": "Monte lentement vers 21 °C", "ton": "stove"})
        g = self.view["granules"]
        # 90 kg in 30 days of use: 3 kg a day, 150 kg left.
        self.assertEqual((g["kg_par_jour"], g["jours"], g["stock_sacs"]), (3.0, 50, 10.0))

    def test_the_stove_card_s_buttons(self):
        # 0.8: « Allumer » and « Éteindre » are the profile's own orders, pressed by the user from the card; the front
        # fan's mode, the « flamme au plus bas » switch and the plug's switch for its chips.
        snap = m.snapshot(flamme_basse={"entity_id": "input_boolean.flamme_au_plus_bas", "nom": "Flamme au plus bas",
                                        "on": False},
                          prise_switch={"entity_id": "switch.prise_du_poele", "on": True})
        roles = snap["stove"]["roles"]
        roles["thermostat"] = {"entity_id": "climate.poele", "state": "heat", "attributes": {}, "last_changed": m.NOW}
        roles["ventilation"] = {"entity_id": "climate.poele_vent_front", "state": "heat",
                                "attributes": {"fan_mode": "AUTO"}, "last_changed": m.NOW}
        s = house.build(snap)["poele"]
        self.assertEqual(s["boutons"]["eteindre"], {"service": "climate.set_hvac_mode", "entity_id": "climate.poele",
                                                    "donnees": {"hvac_mode": "off"}})
        self.assertEqual(s["boutons"]["allumer"]["donnees"], {"hvac_mode": "heat"})
        self.assertEqual(s["ventilation"], "AUTO")
        self.assertFalse(s["copie"])
        self.assertEqual(s["flamme_basse"]["entity_id"], "input_boolean.flamme_au_plus_bas")
        self.assertEqual(s["prise_switch"], {"entity_id": "switch.prise_du_poele", "on": True})
        # Without its thermostat, no button; a stove copied from another house says so (the card greys them out).
        plain = house.build(m.snapshot())["poele"]
        self.assertEqual((plain["boutons"], plain["ventilation"], plain["flamme_basse"], plain["prise_switch"]),
                         ({}, None, None, None))
        copied = m.snapshot()
        copied["stove"]["copie"] = True
        self.assertTrue(house.build(copied)["poele"]["copie"])
        # 1.0.0b5, « Par Hestia »: « Éteindre » puts the stove's thermostat (in boost) in hors gel, and Hestia stops the
        # stove with its checks; « Allumer » stays the stove's own order (Hestia then puts the thermostat in boost).
        snap["pilote"] = "entier"
        whole = house.build(snap)["poele"]
        self.assertEqual(whole["boutons"]["eteindre"], {"service": "climate.set_preset_mode",
                                                        "entity_id": "climate.vt_poele",
                                                        "donnees": {"preset_mode": "frost"}})
        self.assertEqual(whole["boutons"]["allumer"]["donnees"], {"hvac_mode": "heat"})
        self.assertEqual(s["boutons"]["eteindre"]["service"], "climate.set_hvac_mode")

    def test_the_smoothed_temperature_of_a_versatile_thermostat(self):
        from engine import sources
        read = lambda **extra: sources.read(m.vt("climate.vt_x", "X", "sejour", **extra))["temperature_lissee"]
        self.assertEqual(read(specific_states={"ema_temp": 20.4}), 20.4)
        self.assertEqual(read(ema_temp=20.6), 20.6)
        self.assertIsNone(read())

    def test_the_probes_of_a_versatile_thermostat_in_safety(self):
        # 1.0.0b7: Versatile Thermostat 10 says when each probe last spoke, and its safety's delay.
        from engine import sources
        src = sources.read(m.vt("climate.vt_x", "X", "sejour", state="off",
                                safety_manager={"safety_state": "on", "safety_delay_min": 60},
                                specific_states={"last_temperature_datetime": "2026-11-25T13:23:39+01:00",
                                                 "last_ext_temperature_datetime": "2026-11-25T12:27:39+01:00"}))
        self.assertEqual((src["securite"], src["securite_delai_min"], src["sonde_piece_a"], src["sonde_dehors_a"]),
                         (True, 60.0, "2026-11-25T13:23:39+01:00", "2026-11-25T12:27:39+01:00"))
        plain = sources.read(m.vt("climate.vt_y", "Y", "sejour"))
        self.assertEqual((plain["securite"], plain["sonde_piece_a"], plain["sonde_dehors_a"]), (False, None, None))

    def test_the_cold_to_come(self):
        self.assertEqual(self.view["dehors"]["nuit_min"], -3.0)
        self.assertIsNotNone(self.view["dehors"]["demain_max"])
        self.assertIsNone(house.build(m.snapshot(hourly=None))["dehors"])

    def test_a_stove_off_has_no_flame_even_if_it_reports_one(self):
        # Some stoves report a real flame of 1 while off: never « flamme 1 » for a stove that does not burn.
        s = house.build(m.snapshot(stove=m.stove(status="Off", flame="1")))["poele"]
        self.assertEqual((s["en_feu"], s["flamme"], s["flamme_reglee"]), (False, None, 1))

    def test_a_room_at_rest_says_its_mode_as_its_card_does(self):
        # 1.0.0b8: « au repos » in the house's list beside a card that said « confort » read as a contradiction.
        climates = [c for c in m.climates() if c["entity_id"] == "climate.vt_bureau"]
        climates[0]["attributes"].update(hvac_action="idle", power_percent=0, preset_mode="comfort")
        rooms = {r["id"]: r for r in house.build(m.snapshot(climates=climates, stove=None))["pieces"]}
        self.assertEqual(rooms["bureau"]["badge"], {"texte": "confort", "ton": "heat"})
        climates[0]["attributes"]["preset_mode"] = "boost"
        rooms = {r["id"]: r for r in house.build(m.snapshot(climates=climates, stove=None))["pieces"]}
        self.assertEqual(rooms["bureau"]["badge"], {"texte": "boost", "ton": "act"})

    def test_nothing_heats(self):
        quiet = [m.vt("climate.vt_bureau", "Radiateur bureau", "bureau")]
        view = house.build(m.snapshot(stove=m.stove(status="Off"), climates=quiet))
        self.assertEqual(view["maison"]["titre"], "Rien ne chauffe en ce moment.")
        self.assertEqual(view["maison"]["etat"], "repos")
        self.assertEqual(view["poele"]["etat"], "eteint")

    def test_an_unknown_word_of_the_stove_is_shown_never_guessed(self):
        view = house.build(m.snapshot(stove=m.stove(status="Mot nouveau")))
        self.assertEqual((view["poele"]["etat"], view["poele"]["texte"], view["poele"]["a_traduire"]), ("inconnu", "Mot nouveau", True))
        self.assertFalse(view["poele"]["en_feu"])

    def test_a_thermostat_switched_off_in_reglages_is_no_longer_read(self):
        view = house.build(m.snapshot(disabled=["climate.clim_atelier"]))
        self.assertNotIn("atelier", [r["id"] for r in view["pieces"]])
        self.assertNotIn("clim", view["maison"]["titre"])

    def test_the_stoves_thermostat_chosen_in_reglages_wins(self):
        view = house.build(m.snapshot(stove_thermostat="climate.vt_sejour"))
        self.assertEqual(view["poele"]["thermostat"], "climate.vt_sejour")

    def test_a_copied_versatile_thermostat_is_still_one(self):
        # Copied by Remote Home Assistant (a lab), a thermostat's platform is no longer Versatile Thermostat's.
        copied = [dict(c, platform="remote_homeassistant") for c in m.climates()]
        view = house.build(m.snapshot(climates=copied))
        self.assertEqual(view["poele"]["thermostat"], "climate.vt_poele")
        self.assertEqual(view["maison"]["electrique_w"], 600)

    def test_no_stove(self):
        # Without its integration the stove is not guessed: its thermostat is one more thermostat heating.
        view = house.build(m.snapshot(stove=None, pellets=None))
        self.assertIsNone(view["poele"])
        self.assertIsNone(view["granules"])
        self.assertEqual(view["maison"]["titre"], "Deux radiateurs chauffent. La clim rafraîchit une pièce.")

    def test_a_floor_or_a_heat_pump_heating_is_said_in_the_house_s_sentence(self):
        # 1.2.0b20 (issue 38): a heat pump set as « plancher » in Réglages heated on its room's line, but the house
        # said « Rien ne chauffe », and a heat pump was said « Un radiateur ».
        view = house.build(m.snapshot(stove=None, pellets=None, types={"climate.vt_bureau": "plancher"}))
        self.assertEqual(view["maison"]["titre"], "Deux appareils chauffent. La clim rafraîchit une pièce.")
        alone = [c for c in m.climates() if c["entity_id"] != "climate.vt_poele"]
        view = house.build(m.snapshot(stove=None, pellets=None, climates=alone, types={"climate.vt_bureau": "plancher"}))
        self.assertEqual(view["maison"]["titre"], "Un plancher chauffant chauffe. La clim rafraîchit une pièce.")
        self.assertEqual(view["maison"]["en_chauffe"], 1)
        view = house.build(m.snapshot(stove=None, pellets=None, climates=alone, types={"climate.vt_bureau": "pac"}))
        self.assertEqual(view["maison"]["titre"], "Une pompe à chaleur chauffe. La clim rafraîchit une pièce.")

    def test_the_sources_for_the_other_bricks(self):
        keys = {"id", "nom", "type", "piece", "etat", "puissance_w", "demande_pct", "energie_stat", "granules_stat"}
        for s in self.view["sources"]:
            self.assertLessEqual(keys, set(s))

    def test_quick_enough_for_a_small_box(self):
        # Rebuilt at each change of a thermostat: far under the 0.1 s a Home Assistant loop may be held.
        import time
        snap = m.snapshot()
        started = time.perf_counter()
        for _ in range(20):
            house.build(snap)
        self.assertLess((time.perf_counter() - started) / 20, 0.02)


class Planning(unittest.TestCase):
    def test_the_day_of_each_room_and_of_the_stove(self):
        p = house.build(m.snapshot())["planning"]
        lanes = {l["id"]: l for l in p["lignes"]}
        stove = lanes[next(i for i in lanes if lanes[i]["nom"] == "Poêle")]
        self.assertEqual([s["ton"] for s in stove["segments"]], ["hors_gel", "boost", "hors_gel", "boost", "hors_gel"])
        for lane in p["lignes"]:
            self.assertEqual(lane["segments"][0]["de"], 0)
            self.assertEqual(lane["segments"][-1]["a"], 1440)
        self.assertEqual(p["maintenant_min"], 21 * 60 + 40)
        self.assertEqual(p["prochains"][0]["heure"], "22 h 30")
        self.assertEqual(p["prochains"][1]["texte"], "poêle hors gel")

    def test_a_schedule_switched_off_is_not_followed(self):
        off = [m.planning.parse(s.id, s.name, "off", {"entities": list(s.targets), "weekdays": list(s.days),
                                                      "timeslots": [], "actions": []}) for s in m.schedules()]
        p = house.build(m.snapshot(schedules=off))["planning"]
        self.assertEqual(p["prochains"], [])

    def test_tomorrow_morning_is_said_tomorrow(self):
        late = house.build(m.snapshot(now=m.NOW + timedelta(hours=1, minutes=30)))
        self.assertTrue(any(n["texte"].startswith("poêle") and "demain" in n["heure"] for n in late["planning"]["prochains"]))


if __name__ == "__main__":
    unittest.main()

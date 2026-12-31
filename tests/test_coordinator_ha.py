"""Hestia Chauffage in a real Home Assistant core, with a made-up house (maison_fictive.py): Versatile Thermostats in
two rooms, a Micronova stove by Agua IOT, its plug, Suivi Stock Pellet and Scheduler. It reads, publishes its few
entities and its interface, and never calls a service. Skipped without Home Assistant."""
from __future__ import annotations

import asyncio
import json
from datetime import datetime, time, timedelta
from pathlib import Path
import sys
import tempfile
import unittest
from unittest.mock import patch

try:
    from homeassistant import loader
    from homeassistant.config_entries import ConfigEntries, ConfigEntry
    from homeassistant.const import EVENT_CALL_SERVICE
    from homeassistant.core import CoreState, HomeAssistant
    from homeassistant.helpers import area_registry as ar, device_registry as dr, entity_registry as er, floor_registry as fl, frame, issue_registry as ir
except ImportError:
    raise unittest.SkipTest("Home Assistant is not installed")

import maison_fictive as m

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
from custom_components.hestia_heating.const import API_KEY, DOMAIN  # noqa: E402
from custom_components.hestia_heating.websocket import CARD_KEYS, SETTING_KEYS, card_view  # noqa: E402
from custom_components.hestia_heating.coordinator import DEFAULTS, _burning_only  # noqa: E402
from custom_components.hestia_heating.engine import mild  # noqa: E402
from homeassistant.util import dt as dt_util  # noqa: E402


def eco_between(start, end):
    """A planning's week, day by day, with éco from `start` to `end` (naive, under a day apart) and confort the rest of
    the time."""
    rows = [[] for _ in range(7)]
    cur = start
    while cur < end:
        midnight = datetime.combine(cur.date() + timedelta(days=1), time(0))
        stop = min(end, midnight)
        rows[cur.weekday()].append([cur.strftime("%H:%M"), "24:00" if stop == midnight else stop.strftime("%H:%M"), "eco"])
        cur = stop
    return rows
ASK_ROOM = 20.6                                  # the stove's room, a little under its boost at 21 °C


class SendsThePlanning:
    """A planning Hestia whose thermostat went to confort two minutes ago (éco for three hours before); the last change
    dealt with put half an hour back, so that this one is due."""

    async def _planning(self, thermostat, actif=True, allowed=True):
        hass = self.hass
        hass.set_state(CoreState.running)
        self.sent = []

        async def handler(call):
            self.sent.append((call.service, dict(call.data)))
        for service in ("set_preset_mode", "set_temperature"):
            hass.services.async_register("climate", service, handler)
        entry, c = await self._setup()
        now = dt_util.now().replace(tzinfo=None, second=0, microsecond=0)
        week = eco_between(now - timedelta(hours=3), now - timedelta(minutes=2))
        model = {"plannings": {"essai": {"nom": "Essai", "actif": actif, "jours": "chaque", "reste": "confort",
                                         "plages": week, "thermostats": [thermostat]}}}
        await c.async_set_settings({"planning": model, "planning_autorises": [thermostat] if allowed else []})
        await hass.async_block_till_done()
        self.assertEqual(self.sent, [], "saving the planning sends nothing at once")
        c.applied[thermostat] = {"a": (now - timedelta(minutes=30)).isoformat()}
        c._build()
        await hass.async_block_till_done()
        return entry, c


class SetsTheFlame:
    """« Flamme » mode (0.5): the stove's thermostat asks for much more, Hestia sets the flame with number.set_value."""

    async def _flame_mode(self, flame_entity):
        hass = self.hass
        hass.set_state(CoreState.running)
        self.sent = []

        async def handler(call):
            self.sent.append((call.domain, call.service, dict(call.data)))
        hass.services.async_register("number", "set_value", handler)
        entry, c = await self._setup()
        await c.async_set_settings({"pilote": "flamme"})
        await hass.async_block_till_done()
        self.assertEqual(self.sent, [], "nothing at once: the flame 3 fits a demand of 60 %")
        attrs = dict(hass.states.get("climate.vt_poele").attributes, power_percent=95)
        hass.states.async_set("climate.vt_poele", "heat", attrs)
        await asyncio.sleep(1.5)
        await hass.async_block_till_done()
        return entry, c


class DrivesTheStove:
    """« Entier » mode (0.7): the stove off, its thermostat steps up to boost in a mild house; Hestia asks first, then
    lights the stove when the phone says yes."""

    def _boost_for_an_hour(self):
        """The mild season carries the stove's room to the end of the boost (1.1.0b8). The made-up house's planning
        is read at the hour the tests run: its boost then ends an hour from now, whatever the hour, so that the
        same room always gives the same answer."""
        self.enterContext(patch.object(mild, "boost_end", side_effect=lambda line, naive_now, tz, boost:
                                       (naive_now + timedelta(hours=1)).replace(tzinfo=tz)))

    async def _whole_mode(self, status, stove_climate):
        self._boost_for_an_hour()
        hass = self.hass
        hass.set_state(CoreState.running)
        self.sent = []

        async def handler(call):
            self.sent.append((call.domain, call.service, dict(call.data)))
        for domain, services in (("climate", ("set_hvac_mode", "set_preset_mode", "set_temperature", "set_fan_mode",
                                               "turn_on", "turn_off")),
                                 ("switch", ("turn_on", "turn_off")), ("number", ("set_value",)),
                                 ("homeassistant", ("reload_config_entry",)), ("notify", ("telephones",)),
                                 ("persistent_notification", ("create", "dismiss"))):
            for service in services:
                hass.services.async_register(domain, service, handler)
        hass.states.async_set(status, "Éteindre", {})
        hass.states.async_set(stove_climate, "off", {"current_temperature": 19.5, "temperature": 21,
                                                     "hvac_modes": ["off", "heat"]})
        hass.states.async_set("climate.vt_poele", "heat", {**hass.states.get("climate.vt_poele").attributes,
                                                           "preset_mode": "eco"})
        entry, c = await self._setup()
        await c.async_set_settings({"pilote": "entier", "pilote_notifier": "notify.telephones"})
        await hass.async_block_till_done()
        # The stove's room a little under the boost (1.1.0b8): neither clearly needed nor not, Hestia asks.
        hass.states.async_set("climate.vt_poele", "heat", {**hass.states.get("climate.vt_poele").attributes,
                                                           "preset_mode": "boost", "current_temperature": ASK_ROOM})
        await asyncio.sleep(1.5)
        await hass.async_block_till_done()
        return entry, c


def entry_of(domain, title, unique_id=None):
    return ConfigEntry(domain=domain, title=title, data={}, options={}, unique_id=unique_id, version=1, minor_version=1,
                       source="user", discovery_keys={}, subentries_data=None)


class HomeAssistantWithAHouse(unittest.IsolatedAsyncioTestCase):
    """A Home Assistant core in memory; `_house()` puts a house in it."""

    async def asyncSetUp(self):
        self.directory = tempfile.TemporaryDirectory()
        config = Path(self.directory.name)
        (config / "custom_components").mkdir()
        (config / "custom_components" / DOMAIN).symlink_to(ROOT / "custom_components" / DOMAIN)
        hass = HomeAssistant(str(config))
        await hass.config.async_set_time_zone("Europe/Paris")
        frame.async_setup(hass)
        loader.async_setup(hass)
        hass.config_entries = ConfigEntries(hass, {})
        await hass.config_entries.async_initialize()
        await fl.async_load(hass)
        await ar.async_load(hass)
        dr.async_setup(hass)
        await dr.async_load(hass)
        await er.async_load(hass)
        await ir.async_load(hass)
        self.hass = hass
        self.calls = []
        hass.bus.async_listen(EVENT_CALL_SERVICE, lambda e: self.calls.append(e.data))
        self._house()

    async def asyncTearDown(self):
        self.hass.set_state(CoreState.running)
        await self.hass.async_stop()
        self.directory.cleanup()

    def _house(self):
        hass = self.hass
        areas, devices, entities = ar.async_get(hass), dr.async_get(hass), er.async_get(hass)
        rooms = {key: areas.async_create(name).id for key, name in (("sejour", "Séjour"), ("bureau", "Bureau"))}
        hass.config.components.update({"versatile_thermostat", "aguaiot", "suivi_stock_pellet"})
        # The thermostats, each in its room.
        for c in m.climates()[:3]:
            entry = entities.async_get_or_create("climate", "versatile_thermostat", c["entity_id"],
                                                 suggested_object_id=c["entity_id"].split(".")[1])
            entities.async_update_entity(entry.entity_id, area_id=rooms["sejour" if c["room"] == "sejour" else "bureau"])
            hass.states.async_set(c["entity_id"], c["state"], c["attributes"])
        # The stove: one device of Agua IOT, its climate and its sensors.
        stove_entry = entry_of("aguaiot", "Agua IOT")
        hass.config_entries._entries[stove_entry.entry_id] = stove_entry
        device = devices.async_get_or_create(config_entry_id=stove_entry.entry_id, identifiers={("aguaiot", "essai")},
                                             manufacturer="Micronova", model="Essai", name="Poêle essai")
        devices.async_update_device(device.id, area_id=rooms["sejour"])
        stove = m.stove()
        for role, r in stove["roles"].items():
            domain, object_id = r["entity_id"].split(".")
            entities.async_get_or_create(domain, "aguaiot", f"essai{object_id[5:]}", suggested_object_id=object_id,
                                         device_id=device.id, config_entry=stove_entry)
            hass.states.async_set(r["entity_id"], r["state"], {})
        entities.async_get_or_create("climate", "aguaiot", "essai", suggested_object_id="poele", device_id=device.id,
                                     config_entry=stove_entry)
        hass.states.async_set("climate.poele", "heat", {"current_temperature": 19.5, "temperature": 21})
        # Its front fan (the profile's « ventilation »), in AUTO.
        entities.async_get_or_create("climate", "aguaiot", "essai_vent_front", suggested_object_id="poele_vent_front",
                                     device_id=device.id, config_entry=stove_entry)
        hass.states.async_set("climate.poele_vent_front", "heat", {"fan_mode": "AUTO",
                                                                    "fan_modes": ["OFF", "AUTO", "1", "2", "3", "4", "5"]})
        # The thermostats' energy counters (and a longer id that is not the bureau's own).
        for object_id in ("vt_poele_energy", "vt_bureau_energy", "vt_bureau_test_energy"):
            hass.states.async_set(f"sensor.{object_id}", "12.5", {"device_class": "energy", "state_class": "total_increasing",
                                                                  "unit_of_measurement": "kWh"})
        # Its plug, the pellets and the schedules.
        hass.states.async_set("sensor.prise_du_poele_puissance", "42", {"device_class": "power", "friendly_name": "Prise poêle"})
        for key, r in m.pellets().items():
            hass.states.async_set(r["entity_id"], r["state"], {**r["attributes"], "suivi_stock_pellet_key": key})
        hass.states.async_set("switch.schedule_poele", "on", {
            "entities": ["climate.vt_poele"], "weekdays": ["daily"],
            "timeslots": ["07:00:00 - 09:00:00", "09:00:00 - 18:00:00", "18:00:00 - 23:00:00", "23:00:00 - 07:00:00"],
            "actions": [{"service": "climate.set_preset_mode", "data": {"preset_mode": p}} for p in ("boost", "frost", "boost", "frost")]})

    async def _setup(self):
        from custom_components.hestia_heating import async_setup
        await async_setup(self.hass, {})
        entry = entry_of(DOMAIN, "Maison", "hestia_heating_home")
        self.hass.config_entries._entries[entry.entry_id] = entry
        with patch("homeassistant.setup.async_process_deps_reqs", return_value=None):
            await self.hass.config_entries.async_setup(entry.entry_id)
        await self.hass.async_block_till_done()
        self.assertTrue(hasattr(entry, "runtime_data"), f"{entry.state} {entry.reason}")
        return entry, entry.runtime_data

    def state(self, entity_id):
        s = self.hass.states.get(entity_id)
        return s.state if s else None


class PlanningHestia(SendsThePlanning, HomeAssistantWithAHouse):
    """A planning Hestia in the made-up house: a preset sent at its change, and only then."""

    async def test_active_it_sends_the_preset_once(self):
        entry, c = await self._planning("climate.vt_sejour")
        self.assertEqual(self.sent, [("set_preset_mode", {"entity_id": "climate.vt_sejour", "preset_mode": "comfort"})])
        self.assertEqual((c.journal[-1]["planning"], c.journal[-1]["thermostats"], c.journal[-1]["statut"]),
                         ("Essai", ["Radiateur séjour"], "envoye"))
        c._build()
        await self.hass.async_block_till_done()
        self.assertEqual(len(self.sent), 1, "a change is sent once")
        self.assertTrue(await self.hass.config_entries.async_unload(entry.entry_id))

    async def test_the_next_confort_for_a_preheating_tool(self):
        """« Prochain confort » (1.2.0b23): the wake-up source of Intelligent Heating Pilot, read only; it follows the
        planning and empties when Hestia would not send the change itself."""
        entry, c = await self._planning("climate.vt_sejour")
        sensor = "sensor.hestia_heating_prochain_confort_vt_sejour"
        self.assertEqual(self.state(sensor), "unknown", "no step up to confort in the three days ahead")
        # Éco again tomorrow at the same hours: confort comes back tomorrow, two minutes before this time.
        now = dt_util.now().replace(tzinfo=None, second=0, microsecond=0)
        week = [a + b for a, b in zip(eco_between(now - timedelta(hours=3), now - timedelta(minutes=2)),
                                      eco_between(now + timedelta(hours=21), now + timedelta(days=1, minutes=-2)))]
        model = {"plannings": {"essai": {"nom": "Essai", "actif": True, "jours": "chaque", "reste": "confort",
                                         "plages": week, "thermostats": ["climate.vt_sejour"]}}}
        sent = len(self.sent)
        await c.async_set_settings({"planning": model})
        await self.hass.async_block_till_done()
        state = self.hass.states.get(sensor)
        self.assertEqual(state.attributes["device_class"], "timestamp")
        self.assertEqual((state.attributes["thermostat"], state.attributes["preset"], state.attributes["planning"]),
                         ("climate.vt_sejour", "comfort", "Essai"))
        self.assertEqual(dt_util.parse_datetime(state.state),
                         (now + timedelta(days=1, minutes=-2)).replace(tzinfo=dt_util.get_default_time_zone()))
        self.assertEqual(len(self.sent), sent, "the sensor sends nothing")
        await c.async_set_settings({"planning_autorises": []})
        await self.hass.async_block_till_done()
        self.assertEqual(self.state(sensor), "unknown")
        self.assertEqual(self.hass.states.get(sensor).attributes["pourquoi"], "« Hestia change son mode » est coupé")
        self.assertTrue(await self.hass.config_entries.async_unload(entry.entry_id))

    async def test_on_trial_it_only_says_what_it_would_do(self):
        entry, c = await self._planning("climate.vt_sejour", actif=False)
        self.assertEqual(self.sent, [])
        self.assertEqual(c.journal[-1]["statut"], "ombre")
        self.assertEqual(c.data["planning"]["journal"][-1]["texte"], "en pause, rien envoyé")
        self.assertTrue(await self.hass.config_entries.async_unload(entry.entry_id))

    async def test_active_it_sends_nothing_to_a_thermostat_not_allowed(self):
        """The lock of Réglages, « Ce que Hestia peut régler »: none at first, so an « Actif » planning sends nothing."""
        entry, c = await self._planning("climate.vt_sejour", allowed=False)
        self.assertEqual(self.sent, [])
        self.assertEqual(c.journal[-1]["statut"], "verrou")
        self.assertEqual(c.data["planning"]["journal"][-1]["texte"], "pas permis sur la page de sa pièce, rien envoyé")
        self.assertIn("Hestia n’a pas le droit de régler Radiateur séjour", [t["titre"] for t in c.data["a_regler"]])
        self.assertEqual(c.data["planning"]["hestia"][0]["verrouilles"], [{"id": "climate.vt_sejour", "nom": "Radiateur séjour"}])
        self.assertEqual(c.settings["planning_autorises"], [])
        with self.assertRaises(ValueError):
            await c.async_set_settings({"planning_autorises": ["switch.radiateur"]})
        self.assertTrue(await self.hass.config_entries.async_unload(entry.entry_id))

    async def test_a_thermostat_switched_off_stays_off(self):
        attrs = dict(self.hass.states.get("climate.vt_sejour").attributes)
        self.hass.states.async_set("climate.vt_sejour", "off", attrs)
        entry, c = await self._planning("climate.vt_sejour")
        self.assertEqual(self.sent, [])
        self.assertEqual(c.journal[-1]["statut"], "eteint")
        self.assertTrue(await self.hass.config_entries.async_unload(entry.entry_id))

    async def test_a_thermostat_scheduler_still_aims_at_is_never_sent(self):
        entry, c = await self._planning("climate.vt_poele")
        self.assertEqual(self.sent, [])
        self.assertEqual(c.journal[-1]["statut"], "bloque")
        self.assertIn("Thermostat poêle suit deux plannings", [t["titre"] for t in c.data["a_regler"]])
        self.assertTrue(await self.hass.config_entries.async_unload(entry.entry_id))

    async def test_a_set_point_changed_by_hand_waits_for_its_end(self):
        """1.4.0b1: Versatile Thermostat's « dérogation manuelle » would be cancelled by a preset: the change waits for
        its end, said once in the journal, then goes."""
        attrs = dict(self.hass.states.get("climate.vt_sejour").attributes)
        self.hass.states.async_set("climate.vt_sejour", "heat", {**attrs, "temperature": 21.5, "timed_preset_manager": {
            "is_active": True, "preset": "none", "is_manual_override": True, "end_time": "2026-12-21T16:00:00+01:00"}})
        entry, c = await self._planning("climate.vt_sejour")
        self.assertEqual(self.sent, [])
        self.assertEqual(c.journal[-1]["statut"], "derogation")
        said = len(c.journal)
        c._build()
        await self.hass.async_block_till_done()
        self.assertEqual((self.sent, len(c.journal)), ([], said), "said once")
        self.hass.states.async_set("climate.vt_sejour", "heat", attrs)
        await self.hass.async_block_till_done()
        c._build()
        await self.hass.async_block_till_done()
        self.assertEqual(self.sent, [("set_preset_mode", {"entity_id": "climate.vt_sejour", "preset_mode": "comfort"})])
        self.assertTrue(await self.hass.config_entries.async_unload(entry.entry_id))

    async def test_a_timed_boost_does_not_hold_the_planning(self):
        """A preset timed by Versatile Thermostat (not by hand) keeps the preset asked for: the change goes."""
        attrs = dict(self.hass.states.get("climate.vt_sejour").attributes)
        self.hass.states.async_set("climate.vt_sejour", "heat", {**attrs, "timed_preset_manager": {
            "is_active": True, "preset": "boost", "original_preset": "eco", "is_manual_override": False,
            "end_time": "2026-12-21T16:00:00+01:00"}})
        entry, c = await self._planning("climate.vt_sejour")
        self.assertEqual(self.sent, [("set_preset_mode", {"entity_id": "climate.vt_sejour", "preset_mode": "comfort"})])
        self.assertTrue(await self.hass.config_entries.async_unload(entry.entry_id))

    async def test_a_planning_that_cannot_be_read_is_refused_and_nothing_changes(self):
        entry, c = await self._setup()
        bad = {"plannings": {"a": {"nom": "A", "jours": "tous", "reste": "eco", "plages": [[["09:00", "08:00", "confort"]]],
                                   "thermostats": []}}}
        with self.assertRaises(ValueError):
            await c.async_set_settings({"planning": bad})
        self.assertEqual(c.model, {"plannings": {}})
        self.assertTrue(await self.hass.config_entries.async_unload(entry.entry_id))


class MadeUpHouse(SetsTheFlame, DrivesTheStove, HomeAssistantWithAHouse):
    """The made-up house with its own integrations: rooms, a stove's device, Versatile Thermostat."""

    async def test_it_finds_the_house_and_says_it(self):
        entry, c = await self._setup()
        d = c.data
        self.assertTrue(d["pret"])
        self.assertTrue(d["maison"]["titre"].startswith("Le poêle chauffe, flamme 3."), d["maison"]["titre"])
        self.assertEqual({r["id"] for r in d["pieces"]}, {"sejour", "bureau"})
        self.assertEqual(d["poele"]["thermostat"], "climate.vt_poele")
        self.assertEqual(d["poele"]["prise"], "sensor.prise_du_poele_puissance")
        self.assertEqual(d["granules"]["jours"], 50)
        self.assertEqual(d["planning"]["lignes"][0]["nom"], "Poêle")
        found = {e["id"]: e for e in d["extensions"]}
        self.assertEqual(found["versatile_thermostat"]["trouve"], 3)
        self.assertEqual(found["hestia_weather"]["trouve"], 0)
        self.assertLess(c.last_build_ms, 100)
        # Its few entities, under stable keys.
        self.assertEqual(self.state("sensor.hestia_heating_maison_etat"), "chauffe")
        self.assertEqual(self.state("sensor.hestia_heating_poele_etat"), "chauffe")
        self.assertEqual(self.state("sensor.hestia_heating_poele_flamme"), "3")
        self.assertEqual(self.state("binary_sensor.hestia_heating_poele_alarme"), "off")
        self.assertEqual(self.state("sensor.hestia_heating_poele_granules_jours"), "50")
        self.assertEqual(self.state("binary_sensor.hestia_heating_piece_bureau_en_chauffe"), "on")
        unique = {e.unique_id for e in er.async_entries_for_config_entry(er.async_get(self.hass), entry.entry_id)}
        self.assertIn(f"{entry.entry_id}_piece_bureau_en_chauffe", unique)
        self.assertEqual(self.calls, [], "nothing is sent while the planning Hestia does not command")
        self.assertTrue(await self.hass.config_entries.async_unload(entry.entry_id))

    async def test_the_diagnostics_say_what_was_found_without_what_is_private(self):
        from custom_components.hestia_heating.diagnostics import async_get_config_entry_diagnostics
        entry, c = await self._setup()
        await c.async_set_settings({"prix_kwh": 0.25, "surface_chauffee": 120})
        d = await async_get_config_entry_diagnostics(self.hass, entry)
        self.assertEqual(d["reglages"]["prix_kwh"], "**REDACTED**")
        self.assertEqual(d["reglages"]["surface_chauffee"], "**REDACTED**")
        self.assertIn("climate.vt_poele", {t["entity_id"] for t in d["trouve"]["thermostats"]})
        self.assertEqual(d["trouve"]["poele"]["profil"], c.found.stove["profile"].id)
        self.assertEqual(d["pilote"]["mode"], "ombre")
        self.assertTrue(d["pret"])
        json.dumps(d)                           # the file Home Assistant writes
        self.assertEqual(self.calls, [], "the diagnostics send nothing")

    async def test_smartpi_and_ihp_are_read_and_never_called(self):
        """1.4.0b1: what SmartPI learnt of the bureau and IHP's next preheating, read on the bureau's room; nothing sent
        to them, and the stove's « chauffée par le poêle » for SmartPI's perturbation."""
        hass = self.hass
        entities = er.async_get(hass)
        attrs = dict(hass.states.get("climate.vt_bureau").attributes)
        hass.states.async_set("climate.vt_bureau", "heat", {
            **attrs, "vtherm_over_switch": {"function": "smartpi"}, "unavailable_underlying_entities": ["switch.radiateur_bureau"],
            "specific_states": {**(attrs.get("specific_states") or {}), "regulation_diagnostics": "sensor.bureau_smartpi"}})
        hass.states.async_set("sensor.bureau_smartpi", "stable", {"schema_version": 2, "live": {
            "model": {"a": 0.08, "tau_min": 900, "deadtime_heat_s": 1200, "confidence": "ab_ok"},
            "summary": {"step": "ready", "step_progress_percent": 100}}})
        hass.config.components.update({"intelligent_heating_pilot"})
        ihp = ConfigEntry(domain="intelligent_heating_pilot", title="IHP bureau", data={"vtherm_entity_id": "climate.vt_bureau"},
                          options={}, unique_id=None, version=1, minor_version=1, source="user", discovery_keys={},
                          subentries_data=None)
        hass.config_entries._entries[ihp.entry_id] = ihp
        for platform, key, state in (("sensor", "anticipated_start_time", "2026-12-21T06:40:00+01:00"),
                                     ("sensor", "next_schedule_time", "2026-12-21T07:00:00+01:00"),
                                     ("sensor", "global_learned_heating_slope", "1.7"), ("sensor", "dead_time", "25"),
                                     ("sensor", "prediction_confidence", "80"), ("switch", "preheating_enabled", "on")):
            e = entities.async_get_or_create(platform, "intelligent_heating_pilot", f"{ihp.entry_id}_{key}",
                                             suggested_object_id=f"ihp_bureau_{key}")
            hass.states.async_set(e.entity_id, state, {})
        entry, c = await self._setup()
        bureau = next(r for r in c.data["pieces"] if r["id"] == "bureau")
        self.assertEqual((bureau["smartpi"]["gain_h"], bureau["smartpi"]["garde_h"], bureau["smartpi"]["reagit_min"]),
                         (4.8, 15.0, 20))
        self.assertEqual((bureau["ihp"]["pente"], bureau["ihp"]["temps_mort_min"], bureau["ihp"]["confiance"]), (1.7, 25, 80))
        self.assertEqual(bureau["vt"]["muets"], ["switch.radiateur_bureau"])
        self.assertEqual(bureau["vt"]["regulation"], "régulé par SmartPI")
        rows = {r["id"]: r for r in c.data["extensions"]}
        self.assertEqual((rows["vtherm_smartpi"]["trouve"], rows["intelligent_heating_pilot"]["trouve"]), (1, 1))
        self.assertFalse([x for x in self.calls if x.get("domain") in
                          ("versatile_thermostat", "intelligent_heating_pilot", "vtherm_smartpi")])
        # Switched off in Extensions: not read any more.
        await c.async_set_settings({"extensions": {"vtherm_smartpi": False, "intelligent_heating_pilot": False}})
        await hass.async_block_till_done()
        bureau = next(r for r in c.data["pieces"] if r["id"] == "bureau")
        self.assertEqual((bureau["smartpi"], bureau["ihp"]), (None, None))
        # The stove burns: its room is warmed by it.
        self.assertEqual(self.state("binary_sensor.hestia_heating_piece_sejour_poele_chauffe"), "on")
        heats = {p["id"] for p in ((c.data["poele"].get("chauffe") or {}).get("pieces") or [])}
        self.assertEqual(self.state("binary_sensor.hestia_heating_piece_bureau_poele_chauffe"),
                         "on" if "bureau" in heats else "off")
        self.assertTrue(await hass.config_entries.async_unload(entry.entry_id))

    async def test_a_change_of_a_thermostat_is_followed(self):
        entry, c = await self._setup()
        attrs = dict(self.hass.states.get("climate.vt_bureau").attributes, hvac_action="idle", power_percent=0)
        self.hass.states.async_set("climate.vt_bureau", "heat", attrs)
        await asyncio.sleep(1.5)
        await self.hass.async_block_till_done()
        self.assertEqual(self.state("binary_sensor.hestia_heating_piece_bureau_en_chauffe"), "off")
        self.assertEqual(c.data["maison"]["titre"], "Le poêle chauffe, flamme 3.")
        self.assertTrue(await self.hass.config_entries.async_unload(entry.entry_id))

    async def test_the_interface_for_the_other_bricks(self):
        entry, c = await self._setup()
        api = self.hass.data[API_KEY]
        self.assertEqual(api.version, 1)
        kinds = {s["id"]: s["type"] for s in api.sources()}
        self.assertEqual(kinds["climate.vt_poele"], "poele")
        self.assertEqual(kinds["climate.vt_bureau"], "radiateur")
        self.assertEqual(api.maison()["etat"], "chauffe")
        # 0.2: what Hestia Énergie reads instead of guessing the stove from a « gas » source.
        counters = {s["id"]: s["energie_stat"] for s in api.sources()}
        self.assertEqual(counters["climate.vt_bureau"], "sensor.vt_bureau_energy")
        self.assertIsNone(counters["climate.vt_sejour"])
        stove = api.poele()
        self.assertEqual((stove["etat"], stove["flamme"], stove["thermostat"]), ("chauffe", 3, "climate.vt_poele"))
        # 0.6: the stove's energy is Hestia's count of its pellets, never its thermostat's counter.
        self.assertEqual(stove["energie_stat"], "sensor.hestia_heating_poele_energie")
        self.assertEqual(counters["climate.vt_poele"], "sensor.hestia_heating_poele_energie")
        pellets = {s["id"]: s["granules_stat"] for s in api.sources()}
        self.assertEqual(pellets["climate.vt_poele"], "sensor.hestia_heating_poele_granules_brules")
        self.assertEqual(stove["conso"]["debit_kg_h"], 1.07)
        self.assertEqual(set(stove["conso"]["brasier"]), {"kg", "seuil_kg", "a_nettoyer"})
        self.assertEqual(stove["granules"]["stat"], "sensor.granules_saison")
        self.assertEqual(stove["granules"]["jours"], 50)
        heard = []
        remove = api.add_listener(lambda: heard.append(1), brick="hestia_energy")
        attrs = dict(self.hass.states.get("climate.vt_bureau").attributes, current_temperature=18.6)
        self.hass.states.async_set("climate.vt_bureau", "heat", attrs)
        await asyncio.sleep(1.5)
        await self.hass.async_block_till_done()
        self.assertTrue(heard)
        remove()
        # 1.6.5: « lue » in Extensions says Chauffage reads Hestia Énergie's interface, and an old switch cuts nothing.
        def energy():
            return next(e for e in c._extensions() if e["id"] == "hestia_energy")
        self.assertEqual(energy()["trouve"], 0)
        self.hass.data["hestia_energy_api"] = type("Api", (), {"version": 1})()
        c.settings["extensions"] = {"hestia_energy": False}
        self.assertEqual((energy()["trouve"], energy()["utilisee"]), (1, True))
        del self.hass.data["hestia_energy_api"]
        self.assertTrue(await self.hass.config_entries.async_unload(entry.entry_id))
        self.assertEqual(api.sources(), [])
        self.assertIsNone(api.poele())

    async def test_the_house_s_journal_and_the_day_s_cost(self):
        """1.1.0b1: the house card's figures. Today is counted look by look (each room's minutes of heating, the stove's
        burning), its kWh, kilos and euros read from the hourly statistics; a past day is read once from the recorder;
        Hestia Énergie gets the day's cost by the interface (`cout_chauffage`). Reading sends nothing."""
        from custom_components.hestia_heating import reader
        entry, c = await self._setup()
        await c.async_set_settings({"prix_kwh": 0.25})
        j = c.house_journal
        now = dt_util.now().replace(minute=20, second=0, microsecond=0)
        if now > dt_util.now():
            now -= timedelta(hours=1)
        j.today = None
        j.observe(c.data, now - timedelta(minutes=4), None, [])
        j.observe(c.data, now, None, [])
        bureau = j.today["pieces"]["bureau"]
        heats = next(r for r in c.data["pieces"] if r["id"] == "bureau")["etat"] == "chauffe"
        self.assertAlmostEqual(sum(bureau["min"]), 4.0 if heats else 0.0, places=3)
        self.assertAlmostEqual(sum(j.today["poele_min"]), 4.0, places=3, msg="the stove burns in the made-up house")

        async def hours(hass, stat, unit, first, end):
            begin = end.replace(minute=0, second=0, microsecond=0)
            return [(begin, 0.5 if unit == "kWh" else 1.0)]

        async def days(hass, stat, unit, first, end):
            return {end.date().isoformat(): 3.0}
        with patch.object(reader, "hourly_totals", side_effect=hours), patch.object(reader, "daily_totals", side_effect=days):
            await j.async_refresh()
        api = self.hass.data[API_KEY]
        cost = api.cout_chauffage()
        counters = j._counters()
        self.assertNotIn("sensor.vt_poele_energy", counters, "the stove's thermostat counts no electricity")
        self.assertEqual(cost["electrique_kwh"], 0.5 * len(counters))
        self.assertEqual(cost["electrique_eur"], round(0.5 * len(counters) * 0.25, 2))
        self.assertEqual(cost["granules_kg"], 1.0)
        self.assertEqual(cost["prix"], "reglages")
        self.assertEqual(api.cout_chauffage(dt_util.now().date()), cost)
        self.assertIsNone(api.cout_chauffage("2001-01-01"))
        # A past day, read from the recorder: the bureau heated from 6 h to 7 h 30.
        yesterday = (dt_util.now() - timedelta(days=1)).replace(hour=0, minute=0, second=0, microsecond=0)

        async def past(hass, start, end, climates, texts, powers=None):
            points = {i: [(start, {"t": 18.0, "c": 19.0, "chauffe": False, "dehors": 5.0}),
                          (start + timedelta(hours=6), {"t": 18.0, "c": 19.0, "chauffe": True, "dehors": 5.0}),
                          (start + timedelta(hours=7, minutes=30), {"t": 19.0, "c": 19.0, "chauffe": False, "dehors": 5.0})]
                      for i in climates}
            return points, {t: [(start, "off")] for t in texts}

        async def rows(hass, stat, unit, first, end):
            return [(first + timedelta(hours=6), 0.75)] if unit == "kWh" else []
        with patch.object(reader, "past_day", side_effect=past), patch.object(reader, "hourly_rows", side_effect=rows):
            await j._learn_day(yesterday.date().isoformat())
        day = j.days[yesterday.date().isoformat()]
        self.assertEqual(day["pieces"]["bureau"]["min"][6:8], [60.0, 30.0])
        self.assertEqual(day["dehors"][3], 5.0)
        self.assertEqual(day["kwh"], 0.75 * len(counters))
        from custom_components.hestia_heating.engine import tuning
        self.assertAlmostEqual(day["kg"], round(0.75 / tuning.kwh_per_kg(), 3), places=3,
                               msg="no statistics for the kilos: they come back from the stove's energy (26/11)")
        self.assertEqual(api.cout_chauffage(yesterday.date())["electrique_eur"], round(0.75 * len(counters) * 0.25, 2))
        self.assertEqual(day["lecture"], 2)
        # 1.2.0b2 (29/11, the house): Versatile Thermostat leaves its outdoor temperature out of the recorder, so the
        # days read back had none, and no degree-day. Hestia Weather's station gives it; the looks' hours are kept.
        two = (yesterday - timedelta(days=1)).date().isoformat()
        j.days[two] = {"jour": two, "dehors": [None] * 12 + [7.0] * 12, "poele_min": [0.0] * 24, "pieces": {},
                       "source": "historique"}
        self.assertEqual(j._missing(dt_util.now()), two, "a day without its outdoor temperature is read once more")

        async def past_no_out(hass, start, end, climates, texts, powers=None):
            points, words = await past(hass, start, end, climates, texts)
            return {i: [(at, {**v, "dehors": None}) for at, v in p] for i, p in points.items()}, words

        async def station(hass, place, start):
            return [3.0] * 24
        with patch.object(reader, "past_day", side_effect=past_no_out), patch.object(reader, "hourly_rows", side_effect=rows), \
                patch.object(reader, "outdoor_hours", side_effect=station):
            await j._learn_day(two)
        self.assertEqual(j.days[two]["dehors"], [3.0] * 12 + [7.0] * 12)
        self.assertEqual(j.days[two]["lecture"], 2)
        self.assertNotEqual(j._missing(dt_util.now()), two, "read once more, not again")
        house = j.house()
        self.assertEqual(set(house), {"maintenant", "aujourdhui", "froid_egal", "hier_meme_heure", "maison", "jours", "apprend",
                                      "energies", "bilan", "fiche", "heures"})
        # 1.6.0: the circle of the house card, yesterday hour by hour as the recorder told it.
        self.assertEqual(house["heures"]["hier"]["kwh"][6], 0.75 * len(counters))
        self.assertEqual(house["heures"]["hier"]["kwh"][7], 0.0)
        self.assertEqual(len(house["heures"]["hier"]["kwh"]), 24)
        self.assertEqual(set(house["bilan"]["maison"]), {"jour", "semaine", "mois"})
        self.assertEqual(house["jours"][-1]["jour"], dt_util.now().date().isoformat())
        self.assertEqual(self.calls, [], "the journal only reads")
        self.assertTrue(await self.hass.config_entries.async_unload(entry.entry_id))
        self.assertIsNone(api.cout_chauffage())

    async def test_ma_maison_fills_only_what_is_missing(self):
        """1.2.0b22: « Ma maison » is read, never written; since 1.2.0b26 its surface comes first."""
        from custom_components.hestia_heating import socle
        entry, c = await self._setup()
        await socle.async_set_house(self.hass, {"annee": "1975_2000", "type": "maison", "chauffage": "gaz", "surface": 110})
        await self.hass.async_block_till_done()
        self.assertEqual(c.sheet["annee"], "1975_2000")
        self.assertEqual((c.data["fiche"]["surface"], c.data["fiche"]["surface_source"]), (110, "fiche"))
        self.assertEqual(c.data["fiche"]["chauffage"]["principal"]["cle"], "gaz")
        # 1.2.0b26: the sheet's surface first; Réglages' own only while the sheet says none.
        c.settings["surface_chauffee"] = 95
        c.take_sheet({**c.sheet, "murs": "lourds"})
        self.assertEqual((c.data["fiche"]["surface"], c.data["fiche"]["surface_source"]), (110, "fiche"))
        c.take_sheet({k: v for k, v in c.sheet.items() if k not in ("surface", "surface_source")})
        self.assertEqual((c.data["fiche"]["surface"], c.data["fiche"]["surface_source"]), (95, "reglages"))
        self.assertEqual((await socle.async_home(self.hass))["house"].get("murs"), None, "Chauffage never writes the sheet")
        self.assertEqual(self.calls, [])
        self.assertTrue(await self.hass.config_entries.async_unload(entry.entry_id))

    async def test_the_cards_view_is_lighter(self):
        entry, c = await self._setup()
        view = card_view(c.data)
        self.assertEqual(set(view), set(CARD_KEYS))
        self.assertNotIn("extensions", view)
        self.assertNotIn("thermostats", view["planning"])
        self.assertNotIn("scheduler", view["planning"])
        self.assertTrue(await self.hass.config_entries.async_unload(entry.entry_id))

    async def test_the_card_s_power_button_says_what_the_stove_s_integration_refused(self):
        """1.2.0b8 (Frank, 29 November): « Allumer » pressed twice, nothing said. The stove's integration logged the
        cloud's refusal and returned as if the order had passed: the card now hears it."""
        import logging
        entry, c = await self._setup()
        order = c.data["poele"]["boutons"]["allumer"]
        domain, service = order["service"].split(".", 1)
        calls = []

        async def refused(call):
            calls.append(dict(call.data))
            logging.getLogger("custom_components.aguaiot.climate").error(
                "Failed to turn on device: Error while request device writing")
        self.hass.services.async_register(domain, service, refused)
        result = await c.async_stove_button("allumer")
        self.assertFalse(result["ok"])
        self.assertIn("Error while request device writing", result["erreur"])
        self.assertEqual(calls[0]["entity_id"], order["entity_id"])

        async def taken(call):
            logging.getLogger("custom_components.other").error("not the stove's")
        self.hass.services.async_register(domain, service, taken)
        self.assertEqual(await c.async_stove_button("allumer"), {"ok": True, "erreur": None})
        with self.assertRaises(ValueError):
            await c.async_stove_button("demarrer")
        self.assertTrue(await self.hass.config_entries.async_unload(entry.entry_id))

    async def test_a_second_press_does_not_send_the_order_again(self):
        """1.6.3 (Frank, 29 December: « on appuie 2 fois sur le bouton et je pense que plusieurs demandes partent »):
        the same press again within 90 s, the stove unchanged, sends nothing; after 90 s, it is sent again."""
        from custom_components.hestia_heating import coordinator as coordinator_module
        entry, c = await self._setup()
        order = c.data["poele"]["boutons"]["allumer"]
        domain, service = order["service"].split(".", 1)
        calls = []

        async def taken(call):
            calls.append(dict(call.data))
        self.hass.services.async_register(domain, service, taken)
        self.assertEqual(await c.async_stove_button("allumer"), {"ok": True, "erreur": None})
        self.assertEqual(await c.async_stove_button("allumer"), {"ok": True, "erreur": None, "deja": True})
        self.assertEqual(len(calls), 1)
        with patch.object(coordinator_module.time, "monotonic", return_value=coordinator_module.time.monotonic() + 91):
            self.assertEqual(await c.async_stove_button("allumer"), {"ok": True, "erreur": None})
        self.assertEqual(len(calls), 2)
        self.assertTrue(await self.hass.config_entries.async_unload(entry.entry_id))

    async def test_the_card_s_power_button_does_not_start_a_dirty_fire_pot(self):
        """1.2.0b15 (Frank, 30 November: « le brasier est sale… le bouton allumage me laisse quand même démarrer »)."""
        entry, c = await self._setup()
        order = c.data["poele"]["boutons"]["allumer"]
        domain, service = order["service"].split(".", 1)
        calls = []

        async def taken(call):
            calls.append(dict(call.data))
        self.hass.services.async_register(domain, service, taken)
        c.data["poele"].setdefault("conso", {})["brasier"] = {"a_nettoyer": True}
        with self.assertRaises(ValueError) as said:
            await c.async_stove_button("allumer")
        self.assertIn("J’ai nettoyé", str(said.exception))
        self.assertEqual(calls, [])
        self.assertTrue(await self.hass.config_entries.async_unload(entry.entry_id))

    async def test_the_card_s_auto_switch(self):
        """0.8: « Gestion auto » off, the pilot only looks and remembers its mode; on again, it takes it back (else the
        flame only, the gentlest mode that acts)."""
        entry, c = await self._setup()
        self.assertEqual(c.settings["pilote"], "ombre")
        self.assertEqual(await c.async_auto(True), "flamme")
        self.assertEqual(c.settings["pilote"], "flamme")
        self.assertEqual(await c.async_auto(True), "flamme", "already on: nothing changes")
        self.assertEqual(await c.async_auto(False), "ombre")
        self.assertEqual((c.settings["pilote"], c.settings["pilote_auto"]), ("ombre", "flamme"))
        await c.async_set_settings({"pilote": "eteint"})
        self.assertEqual(await c.async_auto(False), "eteint", "a pilot switched off in Réglages stays off")
        self.assertEqual(await c.async_auto(True), "flamme")
        await self.hass.async_block_till_done()
        self.assertTrue(await self.hass.config_entries.async_unload(entry.entry_id))

    async def test_the_clock_s_day_and_the_drawers_history(self):
        """0.8: the clock asks for the last 24 hours (not since midnight), the drawers for the days' totals of the stove's
        own pellet count and of a room's energy counter."""
        from custom_components.hestia_heating import reader
        entry, c = await self._setup()
        hourly, wanted = [], []

        async def hours(hass, stat, unit, first, now):
            hourly.append((stat, unit, first))
            begin = now.replace(minute=0, second=0, microsecond=0)
            return [(begin - timedelta(hours=1), 0.66), (begin, 0.3)]

        async def history(hass, start, end, asked, text=()):
            wanted.append([name for name, _, _ in asked])
            return {}
        with patch.object(reader, "day_history", side_effect=history), patch.object(reader, "hourly_totals", side_effect=hours):
            day = await c.async_day("poele", 24)
            since_midnight = await c.async_day("poele")
        start = dt_util.parse_datetime(day["debut"])
        self.assertAlmostEqual((dt_util.now() - start).total_seconds(), 24 * 3600, delta=60)
        self.assertEqual((day["debut_min"], day["fenetre_min"]), (start.hour * 60 + start.minute, 1440))
        self.assertNotIn("fenetre_min", since_midnight, "the tab's day is still since midnight")
        # 0.8.0b3: the clock's hours, with the stove's set point (drawn while it burns) and each hour's kilos.
        self.assertIn("consigne", wanted[0])
        self.assertNotIn("consigne", wanted[1], "the tab's day of the stove is unchanged")
        self.assertEqual([(stat, unit) for stat, unit, _ in hourly], [("sensor.hestia_heating_poele_granules_brules", "kg")],
                         "the hours are read for the clock only, not for the tab's day")
        self.assertEqual((hourly[0][2].minute, hourly[0][2].second), (0, 0), "from a whole hour")
        self.assertNotIn("energie", since_midnight)
        now_min = (day["debut_min"] + day["fenetre_min"]) % 1440
        self.assertEqual(day["energie"]["unite"], "kg")
        self.assertEqual([round(v, 2) for _, v in day["energie"]["heures"]], [0.66, 0.3])
        self.assertEqual(day["energie"]["heures"][-1][0], 1440 - now_min % 60,
                         "an hour's minute counts from the clock's start, like the curves")
        asked = []

        async def totals(hass, stat, unit, first, now):
            asked.append((stat, unit))
            return {now.date().isoformat(): 4.7, (now - timedelta(days=1)).date().isoformat(): 5.2}
        with patch.object(reader, "daily_totals", side_effect=totals):
            stove = await c.async_history("poele")
            room = await c.async_history("piece/bureau")
            again = await c.async_history("poele")
        self.assertEqual(asked, [("sensor.hestia_heating_poele_granules_brules", "kg"), ("sensor.vt_bureau_energy", "kWh")],
                         "the stove's own count, the bureau's own counter; the second ask comes from the cache")
        self.assertIs(again, stove)
        self.assertEqual(len(stove["jours"]), 14)
        self.assertEqual(stove["jours"][-1], {"jour": dt_util.now().date().isoformat(), "valeur": 4.7})
        self.assertEqual(room["unite"], "kWh")
        self.assertEqual(self.calls, [], "reading sends nothing")
        self.assertTrue(await self.hass.config_entries.async_unload(entry.entry_id))

    async def test_the_days_wait_for_hestia_energie_while_it_starts(self):
        """1.0.1b1: a card asked while Hestia Énergie was not ready kept « Donnez le prix du kWh » ten minutes. The
        days read without its prices are kept one minute only; an hour it cannot price leaves its day without euros
        instead of losing all its prices."""
        import time as clock
        from custom_components.hestia_heating import reader
        entry, c = await self._setup()
        start = dt_util.now().replace(minute=0, second=0, microsecond=0) - timedelta(hours=4)

        class Energy:
            version = 1
            ready = False

            def tariff(self, at=None):
                if not self.ready:
                    return None
                if at == start + timedelta(hours=1):
                    raise ValueError("no price for this hour")
                return {"price": 0.2, "period": "hp", "color": None}
        api = Energy()
        self.hass.data[reader.ENERGY_API] = api

        async def totals(hass, stat, unit, first, now):
            return {now.date().isoformat(): 2.0}

        async def hourly(hass, stat, unit, first, now):
            return [(start + timedelta(hours=n), 0.5) for n in range(4)]
        try:
            with patch.object(reader, "daily_totals", side_effect=totals), \
                    patch.object(reader, "hourly_totals", side_effect=hourly):
                waiting = await c.async_history("piece/bureau")
                self.assertNotIn("energie", waiting)
                self.assertLessEqual(c._days["histoire/piece/bureau"][0] - clock.monotonic(), 61,
                                     "read without Énergie's prices: kept a minute only")
                api.ready = True
                c._days["histoire/piece/bureau"] = (clock.monotonic() - 1, waiting)
                priced = await c.async_history("piece/bureau")
            self.assertIn("energie", priced)
            self.assertGreater(c._days["histoire/piece/bureau"][0] - clock.monotonic(), 500, "with its prices: ten minutes")
            prices = reader.energy_prices(self.hass, [start + timedelta(hours=n) for n in range(3)])
            self.assertEqual([p and p["price"] for p in prices], [0.2, None, 0.2], "one hour without a price, not none")
            self.assertEqual(self.calls, [], "reading sends nothing")
        finally:
            self.hass.data.pop(reader.ENERGY_API, None)
        self.assertTrue(await self.hass.config_entries.async_unload(entry.entry_id))

    async def test_the_gas_heating_is_read_from_energie_and_weather(self):
        """1.1.0b7: the gas Hestia Énergie counts each day (`days`), against Hestia Weather's cold: the heating in it
        goes to the day's cost and to the house card; nothing is sent."""
        import math
        from custom_components.hestia_heating import reader
        entry, c = await self._setup()
        today = dt_util.now().date()
        cold = {}
        for n in range(1, 366):
            day = today - timedelta(days=n)
            dju = max(0.0, 7 + 7 * math.cos((day.timetuple().tm_yday - 15) / 365 * 2 * math.pi))
            cold[day] = round(dju if dju > 2 else 0.0, 1)

        class Energy:
            version = 1

            def tariff(self, at=None):
                return None

            def days(self, start, end):
                return [{"day": d, "electricity_kwh": 9.0, "electricity_complete": True, "gas_kwh": 8 + 6 * v,
                         "gas_quantity": (8 + 6 * v) / 11.2, "gas_complete": True, "gas_unit": "m³"}
                        for d, v in cold.items() if start <= d <= end]

            def gas_price(self):
                return 0.12

        class Weather:
            version = 1
            asked = 0

            def places(self):
                return [{"entry_id": "lieu", "title": "Maison"}]

            async def degree_days(self, day, place):
                self.asked += 1
                return {"heating": cold[day]} if day in cold else None
        weather = Weather()
        self.hass.data[reader.ENERGY_API] = Energy()
        self.hass.data[reader.WEATHER_API] = weather
        try:
            c.weather = {"etat": "oui", "lieu": "lieu", "nom": "Maison"}
            await c.energy_share.async_update(dt_util.now())
            self.assertEqual(c.energy_share.share["gaz"]["etat"], "pret")
            asked = weather.asked
            await c.energy_share.async_update(dt_util.now())
            self.assertEqual(weather.asked, asked, "the past days' cold is asked once")
            day = today - timedelta(days=330)
            cost = entry.runtime_data and self.hass.data[API_KEY].cout_chauffage(day)
            self.assertAlmostEqual(cost["gaz_kwh"], 6 * cold[day], delta=1)
            self.assertAlmostEqual(cost["gaz_eur"], cost["gaz_kwh"] * 0.12, delta=0.01)
            self.assertEqual(cost["chauffage_eur"], round((cost.get("electrique_eur") or 0) + (cost.get("granules_eur") or 0)
                                                          + cost["gaz_eur"], 2))
            self.assertEqual(self.calls, [], "reading sends nothing")
        finally:
            self.hass.data.pop(reader.ENERGY_API, None)
            self.hass.data.pop(reader.WEATHER_API, None)
        self.assertTrue(await self.hass.config_entries.async_unload(entry.entry_id))

    async def test_a_gas_boiler_s_days_reach_the_house_card(self):
        """1.2.0b27: a house heated by a gas boiler through radiators fed with water. The gas each past day burnt to
        heat (told from Hestia Énergie's gas and Hestia Weather's cold) joins the house card's days, its tiles and the
        rooms the boiler heats; the journal stores none of it, and `cout_chauffage` still counts it once."""
        from custom_components.hestia_heating import reader
        entry, c = await self._setup()
        today = dt_util.now().date()
        cold = {today - timedelta(days=n): (12.0 if n % 2 else 9.0) if n < 200 else 0.0 for n in range(1, 366)}

        class Energy:
            version = 1

            def tariff(self, at=None):
                return None

            def days(self, start, end):
                return [{"day": d, "gas_kwh": 8 + 6 * v, "gas_complete": True} for d, v in cold.items()
                        if start <= d <= end]

            def gas_price(self):
                return 0.12

        class Weather:
            version = 1

            def places(self):
                return [{"entry_id": "lieu", "title": "Maison"}]

            async def degree_days(self, day, place):
                return {"heating": cold[day]} if day in cold else None
        j = c.house_journal
        self.assertEqual(j._water_rooms(), {}, "no gas told yet: no room on a boiler")
        self.hass.data[reader.ENERGY_API] = Energy()
        self.hass.data[reader.WEATHER_API] = Weather()
        try:
            c.weather = {"etat": "oui", "lieu": "lieu", "nom": "Maison"}
            await c.energy_share.async_update(dt_util.now())
            self.assertTrue(c.energy_share.gas_heats())
            # The bureau's thermostat drives a radiator fed with water (Réglages › Thermostats).
            await c.async_set_settings({"types": {"climate.vt_bureau": "vanne"}})
            await self.hass.async_block_till_done()
            self.assertEqual(j._water_rooms(), {"bureau": 1500.0}, "with the power its thermostat declares")
            # Fourteen past days as the journal holds them: the bureau heats 20 minutes an hour, 6 °C outside.
            for n in range(1, 15):
                day = (today - timedelta(days=n)).isoformat()
                j.days[day] = {"jour": day, "dehors": [6.0] * 24, "poele_min": [0.0] * 24, "source": "historique",
                               "lecture": 2, "pieces": {"bureau": {"t": [19.0] * 24, "c": [19.0] * 24, "min": [20.0] * 24}}}
            j.forget()
            house = j.house()
            yesterday = (today - timedelta(days=1)).isoformat()
            row = next(d for d in house["jours"] if d["jour"] == yesterday)
            self.assertAlmostEqual(row["gaz_kwh"], 6 * cold[today - timedelta(days=1)], delta=1)
            self.assertAlmostEqual(row["eur_gaz"], row["gaz_kwh"] * 0.12, delta=0.01)
            self.assertAlmostEqual(row["chaleur_gaz_kwh"], row["gaz_kwh"] * 0.9, delta=0.01)
            self.assertIsNone(house["jours"][-1]["gaz_kwh"], "today's gas is not known before the day is over")
            self.assertTrue(house["jours"][-1]["gaz_inconnu"])
            self.assertFalse(row["gaz_inconnu"])
            self.assertNotIn("gaz_kwh", j.days[yesterday], "the journal stores none of it")
            week = house["bilan"]["maison"]["semaine"]["tuiles"]
            gas_week = sum(d["eur_gaz"] for d in house["jours"][-8:-1])
            self.assertAlmostEqual(week["cout"]["eur"], gas_week, delta=0.02)
            self.assertIsNotNone(week["efficacite"]["an_kwh"])
            self.assertAlmostEqual(house["bilan"]["pieces"]["bureau"]["semaine"]["tuiles"]["cout"]["eur"], gas_week,
                                   delta=0.02, msg="the only room on the boiler takes all its gas")
            cost = self.hass.data[API_KEY].cout_chauffage(yesterday)
            self.assertEqual(cost["chauffage_eur"], cost["gaz_eur"], "the interface counts the gas once, as before")
            self.assertEqual(self.calls, [], "reading sends nothing")
        finally:
            self.hass.data.pop(reader.ENERGY_API, None)
            self.hass.data.pop(reader.WEATHER_API, None)
        self.assertTrue(await self.hass.config_entries.async_unload(entry.entry_id))

    async def test_the_gas_read_live_by_hestia_energie(self):
        """1.2.0b28 (Frank, 7 December: the gas meter is Hestia Énergie's): Hestia Énergie reads the gas meters live
        and gives `gas_now` and `gas_day`. Today's gas shows before the day is over, the card says what the boiler
        burns now and shares it between the rooms on the boiler that heat now. Without them nothing changes; nothing
        is stored, nothing is sent, and Chauffage has no gas setting of its own."""
        from custom_components.hestia_heating import reader
        entry, c = await self._setup()
        today = dt_util.now().date()
        midnight = dt_util.start_of_local_day()
        cold = {today - timedelta(days=n): (12.0 if n % 2 else 9.0) if n < 200 else 0.0 for n in range(1, 366)}
        live = {"kw": None, "days": {}}

        class Energy:
            version = 1

            def tariff(self, at=None):
                return None

            def days(self, start, end):
                return [{"day": d, "gas_kwh": 8 + 6 * v, "gas_quantity": (8 + 6 * v) / 11.2, "gas_unit": "m³",
                         "gas_complete": True} for d, v in cold.items() if start <= d <= end]

            def gas_price(self):
                return 0.12

        class EnergyLive(Energy):
            def gas_now(self):
                return {"kw": live["kw"], "meters": ["sensor.gaz"]}

            def gas_day(self, when=None):
                hours = live["days"].get(when or today)
                if hours is None:
                    return None
                kwh = sum(h for _, h in hours)
                return {"unit": "m³", "kwh_per_unit": 11.2, "quantity": kwh / 11.2, "kwh": kwh, "euros": None,
                        "complete": True, "hours": [{"start": s, "quantity": h / 11.2, "kwh": h, "live": False}
                                                    for s, h in hours]}

        class Weather:
            version = 1

            def places(self):
                return [{"entry_id": "lieu", "title": "Maison"}]

            async def degree_days(self, day, place):
                return {"heating": cold[day]} if day in cold else None
        self.hass.data[reader.ENERGY_API] = Energy()
        self.hass.data[reader.WEATHER_API] = Weather()
        j = c.house_journal
        try:
            c.weather = {"etat": "oui", "lieu": "lieu", "nom": "Maison"}
            await c.energy_share.async_update(dt_util.now())
            await c.async_set_settings({"types": {"climate.vt_bureau": "vanne"}})
            await self.hass.async_block_till_done()
            self.assertNotIn("compteur_gaz", c.settings, "no gas setting in Chauffage")
            j.forget()
            before = j.house()
            self.assertIsNone(before["maintenant"]["gaz_kw"], "a Hestia Énergie without gas_now: as before")
            self.assertIsNone(before["jours"][-1]["gaz_kwh"])

            self.hass.data[reader.ENERGY_API] = EnergyLive()
            live["kw"] = 6.72
            live["days"] = {today: [(midnight, 5.6)],
                            today - timedelta(days=1): [(midnight - timedelta(hours=18), 11.2),
                                                        (midnight - timedelta(hours=6), 33.6)]}
            j.forget()
            house = j.house()
            now_ = house["maintenant"]
            self.assertEqual(now_["gaz_kw"], 6.72)
            heats = next(s for s in c.data["sources"] if s["id"] == "climate.vt_bureau")["etat"] == "chauffe"
            self.assertEqual([(r["id"], r["kw"]) for r in now_["gaz_pieces"]],
                             [("bureau", 6.72)] if heats else [],
                             "the only room on the boiler takes the gas while it heats")
            last = house["jours"][-1]
            self.assertEqual(last["gaz_kwh"], 5.6)
            self.assertFalse(last["gaz_inconnu"], "today's gas is known now")
            self.assertEqual(last["eur_gaz"], round(5.6 * 0.12, 2))
            self.assertTrue(house["aujourdhui"]["gaz_direct"])
            self.assertNotIn("gaz_kwh", j.today, "the journal stores none of it")
            self.assertEqual(c.gas_live.hours((today - timedelta(days=1)).isoformat())[6], 11.2,
                             "yesterday's gas hour by hour, for « hier à la même heure »")
            # The boiler stopped: nothing is shared.
            live["kw"] = 0.0
            j.forget()
            house = j.house()
            self.assertEqual(house["maintenant"]["gaz_kw"], 0.0)
            self.assertEqual(house["maintenant"]["gaz_pieces"], [])
            # A Hestia Énergie in trouble never stops the card.
            live["days"] = None
            j.forget()
            self.assertIsNotNone(j.house())
            self.assertEqual(self.calls, [], "reading sends nothing")
        finally:
            self.hass.data.pop(reader.ENERGY_API, None)
            self.hass.data.pop(reader.WEATHER_API, None)
        self.assertTrue(await self.hass.config_entries.async_unload(entry.entry_id))

    async def test_the_clock_of_a_thermostat_without_demand_reads_what_it_does(self):
        """1.2.0b27: a Versatile Thermostat over a radiator valve gives no `power_percent`: its room's clock drew no
        heating. Its `hvac_action` is read instead, for it only."""
        from custom_components.hestia_heating import reader
        entry, c = await self._setup()
        wanted = []
        start = dt_util.now() - timedelta(hours=3)

        async def history(hass, first, end, asked, text=()):
            wanted.append([(name, attribute) for name, _, attribute in asked])
            self.assertIn("action", text, "kept as text")
            return {name: [(start, "idle"), (start + timedelta(hours=1), "heating"), (start + timedelta(hours=2), "idle")]
                    if name == "action" else [] for name, _, _ in asked}
        with patch.object(reader, "day_history", side_effect=history):
            with_demand = await c.async_day("piece/bureau", 24)
        self.assertNotIn(("action", "hvac_action"), wanted[0], "a thermostat that gives its demand is read as before")
        self.assertNotIn("action", with_demand["series"])
        state = self.hass.states.get("climate.vt_bureau")
        self.hass.states.async_set("climate.vt_bureau", state.state,
                                   {k: v for k, v in state.attributes.items() if k != "power_percent"})

        def demand():
            return next(x for x in c.data["sources"] if x["id"] == "climate.vt_bureau")["demande_pct"]
        # The change is followed after a short pause: waited for, a slow machine included.
        for _ in range(60):
            await asyncio.sleep(0.1)
            await self.hass.async_block_till_done()
            if demand() is None:
                break
        self.assertIsNone(demand())
        c._days.clear()
        with patch.object(reader, "day_history", side_effect=history):
            day = await c.async_day("piece/bureau", 24)
        self.assertIn(("action", "hvac_action"), wanted[1])
        self.assertEqual([v for _, v in day["series"]["demande"]], [0.0, 100.0, 0.0])
        self.assertNotIn("action", day["series"])
        self.assertEqual(self.calls, [], "reading sends nothing")
        self.assertTrue(await self.hass.config_entries.async_unload(entry.entry_id))

    async def test_the_price_of_a_kwh_is_a_setting(self):
        entry, c = await self._setup()
        self.assertIsNone(card_view(c.data)["prix_kwh"])
        with self.assertRaises(ValueError):
            await c.async_set_settings({"prix_kwh": 5})
        await c.async_set_settings({"prix_kwh": 0.2516})
        await self.hass.async_block_till_done()
        self.assertEqual(card_view(c.data)["prix_kwh"], 0.2516)
        self.assertTrue(await self.hass.config_entries.async_unload(entry.entry_id))

    async def test_the_technical_panel_s_settings(self):
        """1.0.0b3: the stove's figures (Avancé), the flame left to the user, the ÉCO Stop wanted, what a thermostat
        drives and what heats the house; each checked, and the figures read by the engine once saved."""
        from custom_components.hestia_heating.engine import tuning
        entry, c = await self._setup()
        try:
            for wrong in ({"avance": {"garde": 11}}, {"avance": {"palier_3": 80}}, {"flamme_manuelle": "oui"},
                          {"poele_eco_stop": 1}, {"types": {"climate.vt_bureau": "volcan"}},
                          {"types": {"sensor.x": "clim"}}, {"equipements": ["cheminee"]}):
                with self.assertRaises(ValueError, msg=wrong):
                    await c.async_set_settings(wrong)
            self.assertEqual(tuning.get("garde"), 0)
            await c.async_set_settings({"avance": {"garde": 5, "consigne_poele": 22}, "poele_eco_stop": False,
                                        "flamme_manuelle": True, "types": {"climate.vt_bureau": "plancher"},
                                        "equipements": ["radiateur", "poele"]})
            await self.hass.async_block_till_done()
            self.assertEqual((tuning.get("garde"), tuning.get("consigne_poele")), (5, 22))
            self.assertEqual(tuning.stove_setting({"role": "eco_stop"})["service"], "switch.turn_off")
            self.assertEqual(next(s for s in c.data["sources"] if s["id"] == "climate.vt_bureau")["type"], "plancher")
            self.assertEqual(c.settings["equipements"], ["radiateur", "poele"])
            self.assertEqual(c.data["changements"], {"modes": 0, "flamme": 0, "allumer": 0, "eteindre": 0,
                                                     "ventilation": 0, "autres": 0, "total": 0})
            self.assertTrue(c.data["poele"]["lues"])
            await c.async_set_settings({"avance": {}, "types": None})
            self.assertEqual(tuning.get("garde"), 0)
            # 1.2.0b18 (issue 38): a thermostat's power sensor, chosen on its room's page, says when it heats.
            for wrong in ({"puissances": {"climate.vt_sejour": "light.x"}}, {"compteurs": {"sensor.x": "sensor.y"}},
                          {"puissances": ["sensor.x"]}):
                with self.assertRaises(ValueError, msg=wrong):
                    await c.async_set_settings(wrong)
            self.hass.states.async_set("sensor.pompe_puissance", "0.9", {"unit_of_measurement": "kW",
                                                                         "device_class": "power"})
            sejour = lambda: next(s for s in c.data["sources"] if s["id"] == "climate.vt_sejour")
            self.assertEqual(sejour()["etat"], "repos")
            await c.async_set_settings({"puissances": {"climate.vt_sejour": "sensor.pompe_puissance"},
                                        "compteurs": {"climate.vt_sejour": "sensor.pompe_energie"}})
            await self.hass.async_block_till_done()
            self.assertEqual((sejour()["etat"], sejour()["puissance_w"], sejour()["energie_stat"]),
                             ("chauffe", 900, "sensor.pompe_energie"))
            self.hass.states.async_set("sensor.pompe_puissance", "0.01", {"unit_of_measurement": "kW",
                                                                          "device_class": "power"})
            await self.hass.async_block_till_done()
            self.assertIsNotNone(c._pending, "the sensor is listened to")
            c._rebuild()
            self.assertEqual(sejour()["etat"], "repos")
            # 1.2.0b20 (issue 38): the room's clock draws its heating from the power sensor when the thermostat gives
            # no demand.
            from custom_components.hestia_heating import reader
            await c.async_set_settings({"puissances": {"climate.vt_bureau": "sensor.pompe_puissance"}})
            await self.hass.async_block_till_done()
            asked = []

            async def history(hass, start, end, wanted, text=()):
                asked.append(wanted)
                return {"demande": [(start, None)], "puissance": [(start, 0.01), (start + timedelta(hours=1), 0.8),
                                                                   (start + timedelta(hours=2), None)]}
            with patch.object(reader, "day_history", side_effect=history), \
                    patch.object(reader, "hourly_totals", return_value=[]):
                day = await c.async_day("piece/bureau", 24)
            self.assertIn(("puissance", "sensor.pompe_puissance", None), asked[0])
            self.assertEqual(day["series"]["demande"], [[0, 0.0], [60, 100.0], [120, None]])
            await c.async_set_settings({"puissances": {}, "compteurs": {}})
        finally:
            tuning.set_values(None)
        self.assertTrue(await self.hass.config_entries.async_unload(entry.entry_id))

    async def test_the_daily_orders_come_from_the_stove_integrations_options(self):
        """The stove integration lets so many orders through a day, set in its own options: Hestia reads it there."""
        stove_entry = next(e for e in self.hass.config_entries._entries.values() if e.domain == "aguaiot")
        object.__setattr__(stove_entry, "options", {"max_eeprom_writes_per_day": 25})
        entry, c = await self._setup()
        self.assertEqual((c.data["poele"]["ecritures_max"], c.data["poele"]["ecritures_lues"]), (25, True))

    async def test_without_the_option_the_profiles_figure(self):
        entry, c = await self._setup()
        self.assertEqual((c.data["poele"]["ecritures_max"], c.data["poele"]["ecritures_lues"]), (20, False))

    async def test_the_stove_pilot_in_the_shade_only_watches(self):
        """0.4: the pilot says what Hestia would do and what the house did; it never calls a service."""
        self._boost_for_an_hour()
        entry, c = await self._setup()
        self.assertEqual(c.data["poele"]["pilote"]["action"], "garder")
        hass = self.hass

        async def change(entity_id, state, **attrs):
            hass.states.async_set(entity_id, state, {**hass.states.get(entity_id).attributes, **attrs})
            await asyncio.sleep(1.5)
            await hass.async_block_till_done()
        await change("climate.vt_poele", "heat", preset_mode="frost")
        self.assertEqual(c.data["poele"]["pilote"]["action"], "arreter")
        await change("sensor.poele_status", "Éteindre")
        await change("climate.vt_poele", "heat", preset_mode="boost", current_temperature=ASK_ROOM)
        # The house is at 20 °C, the mild season, the stove's room a little under the boost: Hestia would ask.
        self.assertEqual(c.data["poele"]["pilote"]["action"], "demander")
        said = [(j["qui"], j["texte"], j["accord"]) for j in c.data["poele"]["pilote"]["journal"]]
        self.assertEqual(said, [("hestia", "Hestia arrêterait le poêle.", None), ("maison", "La maison a éteint le poêle.", True),
                                ("hestia", "Hestia demanderait votre accord pour démarrer le poêle (saison douce).", None)])
        self.assertEqual(c.data["poele"]["pilote"]["accord_jour"], {"oui": 1, "sur": 1})
        self.assertTrue(c.pilot_memory["saison_douce"])
        self.assertNotIn("journal", card_view(c.data)["poele"]["pilote"])
        self.assertEqual(self.calls, [], "the pilot in the shade never calls a service")
        with self.assertRaises(ValueError):
            await c.async_set_settings({"pilote": "actif"})
        await c.async_set_settings({"pilote": "eteint"})
        await hass.async_block_till_done()
        self.assertEqual(c.data["poele"]["pilote"], {"mode": "eteint"})
        self.assertTrue(await hass.config_entries.async_unload(entry.entry_id))

    async def test_in_flame_mode_hestia_sets_the_flame_and_only_it(self):
        entry, c = await self._flame_mode("number.poele_power")
        self.assertEqual(self.sent, [("number", "set_value", {"entity_id": "number.poele_power", "value": 5})])
        p = c.data["poele"]["pilote"]
        self.assertEqual((p["mode"], p["commande"]["envois"], p["commande"]["attente"]), ("flamme", 1, 5))
        self.assertEqual(c.data["poele"]["pilote"]["journal"][-1]["texte"], "Hestia met la flamme à 5.")
        # The stove follows: Hestia's own change, not the house's; nothing sent again.
        self.hass.states.async_set("number.poele_power", "5", {})
        await asyncio.sleep(1.5)
        await self.hass.async_block_till_done()
        said = [j["texte"] for j in c.data["poele"]["pilote"]["journal"]]
        self.assertIn("La flamme est passée à 5, comme Hestia l’a demandé.", said)
        self.assertNotIn("La maison a mis la flamme à 5.", said)
        self.assertEqual(len(self.sent), 1)
        self.assertIsNone(c.data["poele"]["pilote"]["commande"]["lache"])
        with self.assertRaises(ValueError):
            await c.async_set_settings({"pilote_flamme_basse": "switch.poele"})
        self.assertTrue(await self.hass.config_entries.async_unload(entry.entry_id))

    async def test_in_whole_mode_hestia_asks_then_lights_the_stove(self):
        entry, c = await self._whole_mode("sensor.poele_status", "climate.poele")
        hass = self.hass
        p = c.data["poele"]["pilote"]
        self.assertEqual((p["mode"], p["action"]), ("entier", "demander"))
        self.assertTrue(c.data["poele"]["pilotable"])
        # The question, on the phones (with its buttons) and in Home Assistant's notifications.
        asked = [s for s in self.sent if s[0] == "notify"]
        self.assertEqual(len(asked), 1)
        self.assertEqual(asked[0][2]["data"], {"tag": "hestia_poele_saison", "actions": [
            {"action": "HESTIA_POELE_OUI", "title": "Oui, allumer"}, {"action": "HESTIA_POELE_NON", "title": "Non"}]})
        self.assertIn(("persistent_notification", "create"), [s[:2] for s in self.sent])
        self.assertEqual(p["conduite"]["question"]["reponses"], ["oui", "non"])
        self.assertFalse([s for s in self.sent if s[0] in ("climate", "switch", "number")], "nothing to the stove yet")
        # « Oui » on the phone: the question goes, the stove's own set point to 28 °C (1.0.0b9), then the order to light
        # 2 s later.
        self.sent.clear()
        hass.bus.async_fire("mobile_app_notification_action", {"action": "HESTIA_POELE_OUI"})
        await hass.async_block_till_done()
        self.assertIn(("notify", "telephones", {"message": "clear_notification", "data": {"tag": "hestia_poele_saison"}}),
                      self.sent)
        self.assertIn(("climate", "set_temperature", {"entity_id": "climate.poele", "temperature": 28}), self.sent)
        self.assertNotIn("set_hvac_mode", [s[1] for s in self.sent])
        await asyncio.sleep(2.5)
        await hass.async_block_till_done()
        self.assertEqual([s for s in self.sent if s[1] == "set_hvac_mode"],
                         [("climate", "set_hvac_mode", {"entity_id": "climate.poele", "hvac_mode": "heat"})])
        said = [j["texte"] for j in c.data["poele"]["pilote"]["journal"]]
        self.assertIn("Hestia allume le poêle (vous avez dit oui).", said)
        self.assertEqual(c.data["poele"]["pilote"]["conduite"]["demarrages"], 1)
        # The stove takes it: Hestia's start, said so; nothing sent to its thermostat, nor to the flame.
        hass.states.async_set("climate.poele", "heat", {"current_temperature": 19.5, "temperature": 25})
        hass.states.async_set("sensor.poele_status", "Allumage", {})
        await asyncio.sleep(1.5)
        await hass.async_block_till_done()
        said = [j["texte"] for j in c.data["poele"]["pilote"]["journal"]]
        self.assertIn("Le poêle s’allume, comme Hestia l’a demandé.", said)
        self.assertNotIn("La maison a démarré le poêle.", said)
        self.assertFalse([s for s in self.sent if s[2].get("entity_id") == "climate.vt_poele"])
        self.assertIsNone(c.data["poele"]["pilote"]["conduite"]["sequence"])
        with self.assertRaises(ValueError):
            await c.async_set_settings({"pilote_notifier": "phone"})
        with self.assertRaises(ValueError):
            await c.async_answer("peut-etre")
        self.assertTrue(await hass.config_entries.async_unload(entry.entry_id))

    async def test_the_card_says_hestia_s_safety_and_lifts_it(self):
        """1.2.0b31 (Frank, 15 December: « rien ne m'empêche ni m'indique cette sécurité… je devrais pouvoir débrayer
        cette sécurité depuis la carte »): the stove's thermostat off with « Par Hestia » is said on the card, and its
        « Allumer » switches the thermostat on again, in boost, instead of lighting a stove Hestia would stop."""
        entry, c = await self._whole_mode("sensor.poele_status", "climate.poele")
        hass = self.hass
        hass.states.async_set("climate.vt_poele", "off", {**hass.states.get("climate.vt_poele").attributes})
        await asyncio.sleep(1.5)
        await hass.async_block_till_done()
        safety = c.data["poele"]["securite"]
        self.assertEqual(safety["raison"], "eteint")
        self.assertFalse(safety["alarme"])
        self.assertIn("Hestia arrête le poêle s’il s’allume", safety["texte"])
        self.sent.clear()
        self.assertEqual(await c.async_stove_button("allumer"), {"ok": True, "erreur": None})
        self.assertEqual([s for s in self.sent if s[0] == "climate"], [
            ("climate", "set_hvac_mode", {"entity_id": "climate.vt_poele", "hvac_mode": "heat"}),
            ("climate", "set_preset_mode", {"entity_id": "climate.vt_poele", "preset_mode": "boost"})])
        # Still in alarm: nothing sent, the card says to acknowledge it on the stove first.
        self.sent.clear()
        c.data["poele"]["securite"]["alarme"] = True
        with self.assertRaises(ValueError) as said:
            await c.async_stove_button("allumer")
        self.assertIn("encore en alarme", str(said.exception))
        self.assertEqual(self.sent, [])
        # The thermostat on again: no safety.
        hass.states.async_set("climate.vt_poele", "heat", {**hass.states.get("climate.vt_poele").attributes,
                                                           "preset_mode": "boost"})
        await asyncio.sleep(1.5)
        await hass.async_block_till_done()
        self.assertIsNone(c.data["poele"]["securite"])
        self.assertTrue(await hass.config_entries.async_unload(entry.entry_id))

    async def test_flame_plus_one_goes_to_the_front_fan(self):
        """1.0, Réglages « Ventilation »: the level the driver chose, through the profile's own fan setting."""
        entry, c = await self._whole_mode("sensor.poele_status", "climate.poele")
        self.assertEqual(c.data["poele"]["ventilation_niveaux"], ["1", "2", "3", "4", "5"])
        with self.assertRaises(ValueError):
            await c.async_set_settings({"pilote_ventilation": "6"})
        await c.async_set_settings({"pilote_ventilation": "flamme"})
        self.assertEqual(c._calls_of({"geste": "ventilation", "valeur": "4"}, c.data["poele"]),
                         [("climate", "set_fan_mode", {"entity_id": "climate.poele_vent_front", "fan_mode": "4"})])
        # 1.1.0b5: the front fan dead (unavailable after a restart, 26 November) and the main one alive: the order goes to
        # the main one, and back to the front one once it answers again.
        registry = er.async_get(self.hass)
        stove_dev = registry.async_get("climate.poele_vent_front").device_id
        stove_cfg = registry.async_get("climate.poele_vent_front").config_entry_id
        registry.async_get_or_create("climate", "aguaiot", "essai_vent_main", suggested_object_id="poele_vent_main",
                                     device_id=stove_dev, config_entry=self.hass.config_entries.async_get_entry(stove_cfg))
        self.hass.states.async_set("climate.poele_vent_main", "heat", {"fan_mode": "5",
                                                                       "fan_modes": ["Off", "1", "2", "3", "4", "5", "Auto"]})
        self.hass.states.async_set("climate.poele_vent_front", "unavailable", {"restored": True})
        c._discover()
        c._build()
        await self.hass.async_block_till_done()
        self.assertEqual(c._calls_of({"geste": "ventilation", "valeur": "2"}, c.data["poele"]),
                         [("climate", "set_fan_mode", {"entity_id": "climate.poele_vent_main", "fan_mode": "2"})])
        self.assertEqual(c.data["poele"]["ventilation"], "5")
        # 1.1.0b6, the brick's health: the dead front fan is a souci after 10 minutes, on the card and said once.
        down = c._health_facts(c.data)["indisponibles"]
        self.assertEqual([(d["entite"], d["remplace_par"]) for d in down],
                         [("climate.poele_vent_front", self.hass.states.get("climate.poele_vent_main").name)])
        self.sent.clear()
        later = dt_util.now() + timedelta(minutes=11)
        view = dict(c.data, poele=dict(c.data["poele"]))
        c._health(view, later)
        await self.hass.async_block_till_done()
        self.assertEqual([s["sujet"] for s in view["poele"]["soucis"]], ["indisponible"])
        self.assertIn(("persistent_notification", "create"), [s[:2] for s in self.sent])
        self.assertEqual(len([s for s in self.sent if s[0] == "notify"]), 1)
        self.sent.clear()
        c._health(view, later + timedelta(minutes=1))
        await self.hass.async_block_till_done()
        self.assertEqual(self.sent, [], "said once")
        self.hass.states.async_set("climate.poele_vent_front", "heat", {"fan_mode": "3",
                                                                         "fan_modes": ["OFF", "AUTO", "1", "2", "3", "4", "5"]})
        c._build()
        await self.hass.async_block_till_done()
        self.assertEqual(c._calls_of({"geste": "ventilation", "valeur": "2"}, c.data["poele"]),
                         [("climate", "set_fan_mode", {"entity_id": "climate.poele_vent_front", "fan_mode": "2"})])
        # Réglages can save every setting the tab shows (the card's « Gestion auto » has its own command).
        self.assertEqual(set(DEFAULTS) - set(SETTING_KEYS), {"pilote_auto"})
        self.assertTrue(await self.hass.config_entries.async_unload(entry.entry_id))

    async def test_the_last_message_and_the_test_message(self):
        """1.1.0b8: on 27 November a question did not reach the phone. Réglages shows the last message sent and Home
        Assistant's error; « Envoyer un essai » sends one, with a button that answers nothing."""
        entry, c = await self._whole_mode("sensor.poele_status", "climate.poele")
        await self.hass.async_block_till_done()
        self.assertEqual((c.phone_last["service"], c.phone_last["erreur"]), ("notify.telephones", None))
        self.assertEqual(c.phone_last["titre"], "Saison douce : allumer le poêle ?")
        self.sent.clear()
        last = await c.async_test_phone()
        self.assertEqual(self.sent[0][:2], ("notify", "telephones"))
        self.assertEqual(self.sent[0][2]["data"]["actions"], [{"action": "HESTIA_ESSAI", "title": "Bien reçu"}])
        self.assertEqual((last["titre"], last["erreur"]), ("Hestia Chauffage : essai", None))

        async def broken(call):
            raise RuntimeError("téléphone inconnu")
        self.hass.services.async_register("notify", "telephones", broken)
        last = await c.async_test_phone()
        self.assertEqual(last["erreur"], "téléphone inconnu")
        await c.async_set_settings({"pilote_notifier": None})
        with self.assertRaises(ValueError):
            await c.async_test_phone()
        self.assertTrue(await self.hass.config_entries.async_unload(entry.entry_id))

    async def test_whole_mode_survives_a_restart_without_its_sequences(self):
        entry, c = await self._whole_mode("sensor.poele_status", "climate.poele")
        self.assertIsNotNone(c.pilot_memory["conduite"].get("question"))
        self.assertTrue(await self.hass.config_entries.async_unload(entry.entry_id))
        await self.hass.async_block_till_done()
        entry, c = await self._setup()
        self.assertNotIn("question", c.pilot_memory["conduite"])
        self.assertEqual(c.pilot_memory["conduite"]["demarrages"], 0)
        self.assertTrue(await self.hass.config_entries.async_unload(entry.entry_id))

    async def test_a_low_flame_switch_asks_for_flame_one(self):
        self.hass.states.async_set("input_boolean.flamme_au_plus_bas", "off", {"friendly_name": "Flamme au plus bas"})
        entry, c = await self._setup()
        self.assertEqual(c.found.switches[0]["entity_id"], "input_boolean.flamme_au_plus_bas")
        await c.async_set_settings({"pilote_flamme_basse": "input_boolean.flamme_au_plus_bas"})
        await self.hass.async_block_till_done()
        self.hass.states.async_set("input_boolean.flamme_au_plus_bas", "on", {"friendly_name": "Flamme au plus bas"})
        await asyncio.sleep(1.5)
        await self.hass.async_block_till_done()
        p = c.data["poele"]["pilote"]
        self.assertEqual((p["action"], p["flamme"], p["flamme_basse"]), ("flamme", 1, "Flamme au plus bas"))
        self.assertEqual(self.calls, [], "in the shade, nothing is sent")
        self.assertTrue(await self.hass.config_entries.async_unload(entry.entry_id))

    async def test_the_pilot_reads_the_house_on_the_thermometer_chosen(self):
        """The pilot weighs the house on the automations' own sensor once chosen, else on the rooms' average."""
        hass = self.hass
        hass.states.async_set("sensor.moyenne_des_pieces", "17.2", {"device_class": "temperature",
                              "unit_of_measurement": "°C", "friendly_name": "Moyenne des pièces"})
        hass.states.async_set("sensor.cave", "12", {"device_class": "temperature", "unit_of_measurement": "°C",
                                                    "friendly_name": "Cave"})
        # The stove's own temperatures are never offered.
        hass.states.async_set("sensor.poele_smoke_temperature", "140", {"device_class": "temperature"})
        entry, c = await self._setup()
        offered = [t["entity_id"] for t in c.found.thermometers]
        self.assertEqual(offered[:2], ["sensor.moyenne_des_pieces", "sensor.cave"])
        self.assertNotIn("sensor.poele_smoke_temperature", offered)
        average = c.data["poele"]["pilote"]["maison_c"]
        self.assertEqual(average, c.data["maison"]["temperature"])
        self.assertIsNone(c.data["poele"]["pilote"]["thermometre"])
        await c.async_set_settings({"pilote_thermometre": "sensor.moyenne_des_pieces"})
        await hass.async_block_till_done()
        p = c.data["poele"]["pilote"]
        self.assertEqual((p["maison_c"], p["thermometre"], p["thermometre_lu"]), (17.2, "Moyenne des pièces", True))
        # Listened to: a change of the sensor is weighed at once.
        hass.states.async_set("sensor.moyenne_des_pieces", "unavailable", {"device_class": "temperature",
                              "friendly_name": "Moyenne des pièces"})
        await asyncio.sleep(1.5)
        await hass.async_block_till_done()
        p = c.data["poele"]["pilote"]
        self.assertEqual((p["maison_c"], p["thermometre_lu"]), (None, False))
        with self.assertRaises(ValueError):
            await c.async_set_settings({"pilote_thermometre": "climate.vt_poele"})
        await c.async_set_settings({"pilote_thermometre": None})
        await hass.async_block_till_done()
        self.assertEqual(c.data["poele"]["pilote"]["maison_c"], average)
        self.assertEqual(self.calls, [])
        self.assertTrue(await hass.config_entries.async_unload(entry.entry_id))

    async def test_the_pilot_keeps_its_journal_a_week_through_a_restart(self):
        """The pilot's journal of the last 7 days is kept in the planning's state: a restart loses nothing."""
        from homeassistant.helpers.storage import Store
        from custom_components.hestia_heating.const import PLANNING_STATE_KEY
        today = dt_util.now().date()
        day = lambda n: (today - timedelta(days=n)).isoformat()  # noqa: E731
        old = [
            {"jour": day(8), "heure": "07:00", "qui": "maison", "texte": "La maison a démarré le poêle.", "accord": False},
            {"jour": day(2), "heure": "07:00", "qui": "hestia", "texte": "Hestia démarrerait le poêle.", "accord": None},
            {"jour": day(2), "heure": "07:01", "qui": "maison", "texte": "La maison a démarré le poêle.", "accord": True},
            {"jour": day(1), "heure": "21:00", "qui": "hestia", "texte": "Hestia garderait la flamme 3.", "accord": None},
            {"jour": day(1), "heure": "21:05", "qui": "maison", "texte": "La maison a mis la flamme 2.", "accord": False},
        ]
        await Store(self.hass, 1, PLANNING_STATE_KEY).async_save({"thermostats": {}, "pilote": {}, "journal_pilote": old})
        entry, c = await self._setup()
        week = c.data["poele"]["pilote"]["accord_semaine"]
        self.assertEqual((week["oui"], week["sur"], week["depuis"]), (1, 2, day(2)), "the 8-day-old gesture is dropped")
        self.assertEqual(week["ecarts"], [{"jour": day(1), "heure": "21:05", "texte": "La maison a mis la flamme 2.",
                                           "hestia": "Hestia garderait la flamme 3."}])
        self.assertEqual(c.data["poele"]["pilote"]["accord_jour"], {"oui": 0, "sur": 0})
        self.assertTrue(all(j["jour"] == today.isoformat() for j in c.data["poele"]["pilote"]["journal"]))
        self.assertEqual(len(c.pilot_journal), 4 + sum(1 for j in c.pilot_journal if j["jour"] == today.isoformat()))
        self.assertNotIn("accord_semaine", card_view(c.data)["poele"]["pilote"])
        self.assertTrue(await self.hass.config_entries.async_unload(entry.entry_id))

    async def test_the_pellets_are_counted_kept_and_the_fire_pot_cleaned(self):
        """0.6: the kilos and the energy of the stove, kept through a restart (the time stopped counts nothing), the
        fire pot's count started by « J'ai nettoyé », the settings checked."""
        from homeassistant.helpers.storage import Store
        from custom_components.hestia_heating.const import PLANNING_STATE_KEY
        before = (dt_util.now() - timedelta(minutes=3)).isoformat()
        await Store(self.hass, 1, PLANNING_STATE_KEY).async_save({"thermostats": {}, "granules": {
            "total_kg": 20.0, "total_brut": 20.0, "kg_jour": 0.0, "kg_saison": 20.0, "correction": 1.0,
            "debit": 1.6, "a": before, "jour": dt_util.now().date().isoformat()}})
        entry, c = await self._setup()
        self.assertEqual(c.pellets_memory["total_kg"], 20.0, "the 3 minutes Home Assistant was stopped count nothing")
        self.assertEqual(c.pellets_memory["debit"], 1.07)
        self.assertEqual(c.pellets_memory["sacs"], 6.0)
        self.assertEqual(self.state("sensor.hestia_heating_poele_granules_brules"), "20.0")
        self.assertEqual(self.state("sensor.hestia_heating_poele_energie"), "83.52")
        energy = self.hass.states.get("sensor.hestia_heating_poele_energie").attributes
        self.assertEqual((energy["device_class"], energy["state_class"], energy["unit_of_measurement"]),
                         ("energy", "total_increasing", "kWh"))
        self.assertEqual(self.state("sensor.hestia_heating_poele_brasier"), "unknown")
        self.assertEqual(self.state("binary_sensor.hestia_heating_poele_brasier_a_nettoyer"), "unknown")
        self.assertEqual(c.data["poele"]["conso"]["prix_kg"], 0.367)
        await c.async_fire_pot_cleaned()
        await self.hass.async_block_till_done()
        self.assertEqual(c.pellets_memory["sacs_nettoyage"], 6.0)
        self.assertEqual(self.state("sensor.hestia_heating_poele_brasier"), "0.0")
        self.assertEqual(self.state("binary_sensor.hestia_heating_poele_brasier_a_nettoyer"), "off")
        saved = await Store(self.hass, 1, PLANNING_STATE_KEY).async_load()
        self.assertIsNotNone(saved["granules"]["nettoye_le"], "« J'ai nettoyé » is written at once")
        with self.assertRaises(ValueError):
            await c.async_set_settings({"brasier_kg": 100})
        with self.assertRaises(ValueError):
            await c.async_set_settings({"granules_prix_sac": "cinq"})
        await c.async_set_settings({"brasier_kg": 20, "granules_prix_sac": 6.0})
        await self.hass.async_block_till_done()
        self.assertEqual(c.data["poele"]["conso"]["brasier"]["seuil_kg"], 20)
        self.assertEqual(c.data["poele"]["conso"]["prix_source"], "reglages")
        self.assertEqual(self.calls, [], "counting sends nothing")
        self.assertTrue(await self.hass.config_entries.async_unload(entry.entry_id))

    async def test_a_setting_changes_what_is_read(self):
        entry, c = await self._setup()
        await c.async_set_settings({"sources": {"climate.vt_bureau": False}})
        await self.hass.async_block_till_done()
        self.assertEqual([r["id"] for r in c.data["pieces"]], ["sejour"])
        await c.async_set_settings({"poele_prise": None, "extensions": {"suivi_stock_pellet": False}})
        await self.hass.async_block_till_done()
        self.assertIsNone(c.data["granules"])
        self.assertTrue(await self.hass.config_entries.async_unload(entry.entry_id))


class CopiedHouse(SendsThePlanning, SetsTheFlame, DrivesTheStove, HomeAssistantWithAHouse):
    """The same house copied by Remote Home Assistant, as in the lab: no device, no room, no integration of its own.
    The thermostats say they are Versatile Thermostats by their attributes, the stove by the ids of its entities."""

    def _house(self):
        hass = self.hass
        entities = er.async_get(hass)
        hass.config.components.add("remote_homeassistant")

        def copy(entity_id, state, attrs):
            domain, object_id = entity_id.split(".")
            entities.async_get_or_create(domain, "remote_homeassistant", entity_id, suggested_object_id=object_id)
            hass.states.async_set(entity_id, state, attrs)

        for c in m.climates()[:3]:
            copy(c["entity_id"], c["state"], c["attributes"])
        stems = {"etat": "sensor.essai_status", "alarme": "sensor.essai_alarm", "fumees": "sensor.essai_smoke_temperature",
                 "flamme": "number.essai_power", "flamme_reelle": "sensor.essai_real_power",
                 "ecritures": "sensor.sejour_essai_eeprom_writes_today", "eco_stop": "switch.essai_essai_eco_stop"}
        for role, r in m.stove()["roles"].items():
            copy(stems[role], r["state"], {})
        for climate in ("climate.essai", "climate.essai_vent_front"):
            copy(climate, "off", {"current_temperature": 19.5, "hvac_modes": ["off", "heat"], "friendly_name": climate[8:]})
        # Not the stove: a washing machine with a status but no flame.
        copy("sensor.lave_linge_status", "Arrêt", {})
        # Not the stove's plug: the power its thermostat reckons, and a power named after the stove that is no plug.
        copy("sensor.vt_poele_mean_power_cycle", "0", {"device_class": "power", "friendly_name": "Thermostat poêle"})
        copy("sensor.poele_conso_estimee", "0", {"device_class": "power", "friendly_name": "Poêle estimé"})
        copy("sensor.prise_du_poele_puissance", "42", {"device_class": "power", "friendly_name": "Prise poêle"})
        for key, r in m.pellets().items():
            copy(r["entity_id"], r["state"], {**r["attributes"], "suivi_stock_pellet_key": key})

    async def test_a_copied_stove_is_never_sent_a_flame(self):
        entry, c = await self._flame_mode("number.essai_power")
        self.assertEqual(self.sent, [])
        self.assertTrue(c.data["poele"]["pilote"]["commande"]["copie"])
        self.assertTrue(c.found.stove["copie"])
        self.assertTrue(await self.hass.config_entries.async_unload(entry.entry_id))

    async def test_the_card_s_auto_switch_stays_off_on_a_copy(self):
        """0.8: the stove card's « Gestion auto » never switches the pilot on for a copied stove."""
        entry, c = await self._setup()
        self.assertTrue(c.data["poele"]["copie"])
        self.assertEqual(await c.async_auto(True), "ombre")
        self.assertEqual(c.settings["pilote"], "ombre")
        self.assertTrue(await self.hass.config_entries.async_unload(entry.entry_id))

    async def test_a_copied_stove_s_power_button_sends_nothing(self):
        """1.2.0b8: « Allumer » through Hestia is refused for a copied stove, as the card greys it out."""
        entry, c = await self._setup()
        with self.assertRaises(ValueError):
            await c.async_stove_button("allumer")
        self.assertTrue(await self.hass.config_entries.async_unload(entry.entry_id))

    async def test_a_copied_stove_is_never_driven(self):
        """The lab copies the home: the whole pilot sends nothing, not even a notice."""
        entry, c = await self._whole_mode("sensor.essai_status", "climate.essai")
        self.hass.bus.async_fire("mobile_app_notification_action", {"action": "HESTIA_POELE_OUI"})
        await asyncio.sleep(2.5)
        await self.hass.async_block_till_done()
        self.assertEqual(self.sent, [])
        conduite = c.data["poele"]["pilote"]["conduite"]
        self.assertTrue(conduite["copie"])
        self.assertEqual(conduite["texte"], "Ce poêle est recopié d’une autre maison : Hestia ne lui envoie rien.")
        self.assertTrue(await self.hass.config_entries.async_unload(entry.entry_id))

    async def test_it_finds_the_house_and_says_it(self):
        entry, c = await self._setup()
        d = c.data
        self.assertEqual(d["poele"]["etat"], "chauffe")
        self.assertEqual(d["poele"]["flamme"], 3)
        self.assertEqual(d["poele"]["ecritures"], 4)
        self.assertEqual(d["poele"]["thermostat"], "climate.vt_poele")
        self.assertEqual(d["poele"]["prise"], "sensor.prise_du_poele_puissance")
        self.assertNotIn("sensor.vt_poele_mean_power_cycle", {p["entity_id"] for p in c.found.plugs})
        self.assertEqual(d["poele"]["nom"], "Essai")
        # The stove's own climates are not thermostats of the house; each thermostat without a room is its own.
        ids = {s["id"] for s in d["sources"]}
        self.assertEqual(ids, {"climate.vt_poele", "climate.vt_sejour", "climate.vt_bureau"})
        self.assertEqual({s["id"]: s["type"] for s in d["sources"]}["climate.vt_poele"], "poele")
        self.assertEqual(len(d["pieces"]), 3)
        # The card's mode buttons stay greyed out: a press would reach the other house.
        self.assertTrue(all(r["recopie"] for r in d["pieces"]))
        self.assertTrue(d["maison"]["titre"].startswith("Le poêle chauffe, flamme 3."), d["maison"]["titre"])
        vt = next(e for e in d["extensions"] if e["id"] == "versatile_thermostat")
        self.assertEqual((vt["trouve"], vt["installee"]), (3, True))
        self.assertEqual(d["granules"]["jours"], 50)
        self.assertEqual(self.calls, [], "nothing is sent while the planning Hestia does not command")
        self.assertTrue(await self.hass.config_entries.async_unload(entry.entry_id))

    async def test_a_change_of_a_thermostat_is_followed(self):
        entry, c = await self._setup()
        attrs = dict(self.hass.states.get("climate.vt_bureau").attributes, hvac_action="idle", power_percent=0)
        self.hass.states.async_set("climate.vt_bureau", "heat", attrs)
        await asyncio.sleep(1.5)
        await self.hass.async_block_till_done()
        self.assertEqual(c.data["maison"]["titre"], "Le poêle chauffe, flamme 3.")
        self.assertTrue(await self.hass.config_entries.async_unload(entry.entry_id))

    async def test_a_copied_thermostat_is_never_sent_anything(self):
        """A lab copies the home: an order to a copied thermostat could reach the real one."""
        entry, c = await self._planning("climate.vt_sejour")
        self.assertEqual(self.sent, [])
        self.assertEqual(c.journal[-1]["statut"], "recopie")
        self.assertTrue(c.data["planning"]["labo"])
        self.assertTrue(await self.hass.config_entries.async_unload(entry.entry_id))



class TheStovesDayCurve(unittest.TestCase):
    def test_the_flame_is_zero_while_the_stove_does_not_burn(self):
        at = lambda h, mi=0: datetime(2026, 11, 22, h, mi)
        flames = [(at(0), 1.0), (at(18, 59), 5.0), (at(20, 16), 1.0)]
        states = [(at(0), "Éteindre"), (at(18, 45), "Allumage"), (at(20, 38), "Extinction")]
        curve = _burning_only(flames, states, m.PROFILE)
        self.assertEqual(curve, [(at(0), 0.0), (at(18, 45), 1.0), (at(18, 59), 5.0), (at(20, 16), 1.0), (at(20, 38), 0.0)])
        # Without the stove's states, the curve stays as read.
        self.assertEqual(_burning_only(flames, [], m.PROFILE), flames)


if __name__ == "__main__":
    unittest.main()

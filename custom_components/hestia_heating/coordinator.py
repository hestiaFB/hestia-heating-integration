"""The brick's heart: what was found, the latest view of the house, and who listens to it.

Cheap by design (rule 7 of CLAUDE.md): the registries are walked again only when an entity, a device or a room
changes; the states of the few dozen entities found are listened to, and one change rebuilds the view after a short
pause that gathers a burst of changes (a Versatile Thermostat writes several attributes at once). The view itself is
plain Python on dictionaries (engine/house.py), well under a millisecond.
"""
from __future__ import annotations

import asyncio
import logging
import time
from datetime import date, datetime, timedelta
from pathlib import Path

from homeassistant.const import EVENT_HOMEASSISTANT_STARTED
from homeassistant.core import Context, CoreState, HomeAssistant, callback
from homeassistant.helpers import area_registry as ar, device_registry as dr, entity_registry as er
from homeassistant.helpers.event import async_call_later, async_track_state_change_event, async_track_time_interval
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from . import home_sheet, reader, stove_errors
from .house_journal import HouseJournal
from .energy_share import EnergyShare
from .gas_live import GasLive
from .const import DOMAIN, PLANNING_STATE_KEY, STORE_KEY, STORE_VERSION, VERSION
from .engine import driver, extensions, granules, health, home, home_planning, house, money, phrases, pilot, profiles, sources, tuning

_LOGGER = logging.getLogger(__name__)

# A burst of changes is gathered for this long before the view is rebuilt.
PAUSE_S = 1.0
# 1.6.3 (Frank, 29 December: « on appuie 2 fois sur le bouton et je pense que plusieurs demandes partent »): the same
# press on « Allumer » or « Éteindre » again within this time, the stove not changed meanwhile, sends nothing again
# (through Bluetooth the stove shows an order taken 20 to 30 s later; another browser or phone may press too).
PRESS_HOLD_S = 90.0
# The registries changed: walked again after this pause (a reload adds and removes many entities at once).
DISCOVER_PAUSE_S = 5.0
# The sentences say « in 12 min », « until 22 h 30 »: rebuilt each minute even when nothing changes.
TICK = timedelta(minutes=1)
# A day's curve read from the recorder is kept this long.
DAY_CACHE_S = 120
# The days' totals (the cards' drawers, 0.8: kWh of a room, kilos of pellets) come from the long-term statistics,
# which grow once an hour: kept this long, for this many days.
HISTORY_CACHE_S = 600
HISTORY_RETRY_S = 60
HISTORY_DAYS = 14
DEFAULTS = {"sources": {}, "extensions": {}, "poele_thermostat": None, "poele_prise": None, "weather_place": None,
            "planning": None, "pilote": "ombre", "pilote_thermometre": None,
            "planning_autorises": [], "pilote_flamme_basse": None,
            "brasier_kg": None, "granules_prix_sac": None, "granules_poids_sac": None,
            "pilote_notifier": None, "poele_prise_switch": None, "couper_prise": True,
            "prix_kwh": None, "pilote_auto": None, "trop_chaud_ecart": None, "pilote_ventilation": "auto",
            "pilote_simulateur": False,
            # 1.0.0b3, the panel made technical: « La flamme : Manuel » while Hestia lights and stops the stove; the
            # stove's figures (Réglages › Avancé, engine/tuning.py); what each thermostat drives when the guess is
            # wrong; the ÉCO Stop wanted; what heats the house (the guide's first step).
            "flamme_manuelle": False, "avance": {}, "types": {}, "poele_eco_stop": True, "equipements": None,
            # 1.2.0b1, the report card: the heated surface (m²) until the socle's « Ma maison » gives it, and the
            # degree-days of a normal year here (None: France's mean).
            "surface_chauffee": None, "dju_an": None,
            # 1.2.0b3: the rooms left out of those the stove heats through its own (all the others by default).
            "poele_pieces_exclues": [], "poele_maison": "suggestion",
            # 1.2.0b18 (issue 38): each thermostat's power sensor (it heats over 50 W) and its energy counter, chosen
            # on its room's page when Hestia cannot tell. Only read.
            "puissances": {}, "compteurs": {}}
# What heats a house, as the guide asks it (1.0.0b3).
EQUIPMENT = ("radiateur", "poele", "clim", "plancher")
# What the pellets settings may be (Réglages): the fire pot's threshold, a bag's price and weight.
PELLET_LIMITS = {"brasier_kg": (5, 60), "granules_prix_sac": (0.5, 50), "granules_poids_sac": (5, 30),
                 "prix_kwh": (0.01, 2), "trop_chaud_ecart": pilot.OVER_LIMITS,
                 "surface_chauffee": (10, 2000), "dju_an": (500, 5000)}
# What became of a change of a planning Hestia, for each thermostat, as the journal says it.
FATE = {"envoye": "envoyé", "deja": "déjà réglé", "ombre": "en pause, rien envoyé", "bloque": "bloqué par Scheduler",
        "recopie": "thermostat recopié, jamais commandé", "eteint": "thermostat éteint, laissé tel quel",
        "sans_prereglage": "préréglage absent du thermostat", "verrou": "pas permis sur la page de sa pièce, rien envoyé",
        "derogation": "consigne changée à la main : envoyé à la fin de la dérogation"}
JOURNAL_MAX = 60
# The stove's pilot in « Conseil » (key ombre): its journal says what Hestia would have done and what the house did. Kept a week,
# through a restart, so that several days can be weighed (« d'accord 46 fois sur 48 »).
PILOT_SHOWN = 20
PILOT_DAYS = 7
PILOT_KEEP = 500
PILOT_GAPS = 5
# The pellets' count changes every minute while the stove burns: written at most every 5 minutes (a stop of Home
# Assistant loses at most that), at once when a bag, the factor, the fire pot or the day changes.
PELLETS_SAVE_S = 300
PELLETS_KEYS = ("sacs", "correction", "nettoye_le", "jour", "saison")
PELLET_WORDS = {"brasier_kg": "seuil du brasier (kg)", "granules_prix_sac": "prix d’un sac (€)",
                "granules_poids_sac": "poids d’un sac (kg)", "prix_kwh": "prix du kWh d’électricité (€)",
                "trop_chaud_ecart": "écart « pièce trop chaude » (°C)", "surface_chauffee": "surface chauffée (m²)",
                "dju_an": "degrés-jours d’une année"}
# The card's « Gestion auto » (0.8): off, the pilot only looks (« ombre ») and remembers the mode it had; on again, it
# takes that mode back, else the gentlest one that acts (« flamme »).
AUTO_MODES = ("flamme", "entier")
# The whole pilot (0.7): what a person answers on the phone (the companion app's actions) and the buttons' words; a
# gesture waits this long for Home Assistant's answer.
ANSWER_EVENT = "mobile_app_notification_action"
ACTION_TITLES = {"HESTIA_POELE_OUI": "Oui, allumer", "HESTIA_POELE_NON": "Non", "HESTIA_POELE_NETTOYE": "J’ai nettoyé",
                 "HESTIA_POELE_COUPER": "Couper la prise", "HESTIA_POELE_IGNORER": "Ignorer"}
GESTURE_TIMEOUT_S = 30
TAG = "hestia_poele_"


class HeatingCoordinator:
    def __init__(self, hass: HomeAssistant, entry) -> None:
        self.hass = hass
        self.entry = entry
        self._last_press: tuple | None = None   # the card's last « Allumer » / « Éteindre » (1.6.3)
        self.store = Store(hass, STORE_VERSION, STORE_KEY)
        # The last change of a planning Hestia dealt with, per thermostat: a change that starts later is sent (or caught
        # up after a stop of Home Assistant).
        self.state_store = Store(hass, 1, PLANNING_STATE_KEY)
        self.applied: dict[str, dict] = {}
        self.journal: list[dict] = []
        # The stove's pilot: its memory and its journal of the week (kept with the planning's state).
        self.pilot_memory: dict = {}
        self.pilot_journal: list[dict] = []
        # The pellets counted by Hestia (engine/granules.py), kept with the planning's state.
        self.pellets_memory: dict = {}
        self._pellets_saved = 0.0
        # The brick's health (1.1.0b6, engine/health.py): its soucis seen and said, kept with the planning's state.
        self.health_memory: dict = {}
        # The whole pilot: the answers given since the last look, since when Home Assistant runs (None when this brick
        # started after it), the next look it asked for, and the phone notices that carry buttons.
        self.answers: dict[str, str] = {}
        self.ha_since: str | None = None
        self._wake = None
        self._asked: set[str] = set()
        self._gestures: asyncio.Task | None = None
        self.settings: dict = dict(DEFAULTS)
        self.model: dict = home_planning.default()
        # The planning's changes held by a dérogation, by thermostat (1.4.0b1): the change's time, said once.
        self._held: dict[str, str] = {}
        self.profiles: list[profiles.Profile] = []
        self.found = reader.Found()
        self.weather: dict = {"etat": "non"}
        self.phone_last: dict | None = None
        self.data: dict = {"pret": False}
        self._listeners: list = []
        self._stop_listeners: list = []
        self._unsubs: list = []
        self._tracked: set[str] = set()
        self._track_unsub = None
        self._weather_unsub = None
        self._pending = None
        self._discover_pending = None
        self._days: dict[str, tuple[float, dict]] = {}
        self.last_build_ms: float | None = None
        # The house's journal, hour by hour (1.1.0b1): the house card's figures and the day's cost for Hestia Énergie.
        self.house_journal = HouseJournal(self)
        # The heating's share of the gas and the electricity Hestia Énergie counts (1.1.0b7).
        self.energy_share = EnergyShare(self)
        # 1.2.0b28: the home's gas read live, from Hestia Énergie (gas_live.py).
        self.gas_live = GasLive(self)
        # « Ma maison » (socle 1.25, 1.2.0b22): what the household said on the hub, read only (engine/home.py).
        self.sheet: dict = {}

    # --- listeners -----------------------------------------------------------------------------------------------

    def take_sheet(self, sheet: dict) -> None:
        """« Ma maison » read again: the view and the house card follow at once."""
        if sheet == self.sheet:
            return
        self.sheet = sheet
        self.house_journal.forget()
        if self.data.get("pret") is not None and "pieces" in self.data:
            self.data["fiche"] = self._sheet_view(self.data)
            self._notify()

    def _sheet_view(self, view: dict) -> dict:
        """What the cards and the tab show of the sheet: the heated surface and its source, what heats unseen."""
        area, source = home.surface(self.settings.get("surface_chauffee"), self.sheet)
        return {"surface": area, "surface_source": source, "fiche_surface": self.sheet.get("surface"),
                "chauffage": home.unseen_heating(self.sheet, bool(view.get("poele")),
                                                 self.energy_share.gas_heats())}

    def add_listener(self, update):
        self._listeners.append(update)

        def remove():
            if update in self._listeners:
                self._listeners.remove(update)
        return remove

    def add_stop_listener(self, stopped):
        """Called once when the brick stops (reloaded, removed): the cards then follow the new one."""
        self._stop_listeners.append(stopped)

        def remove():
            if stopped in self._stop_listeners:
                self._stop_listeners.remove(stopped)
        return remove

    def _notify(self) -> None:
        for update in list(self._listeners):
            update()

    # --- life ----------------------------------------------------------------------------------------------------

    async def async_prepare(self) -> None:
        stored = await self.store.async_load() or {}
        self.settings = {**DEFAULTS, **{k: v for k, v in stored.items() if k in DEFAULTS}}
        try:
            tuning.set_values(tuning.clean(self.settings.get("avance")), self.settings.get("poele_eco_stop"))
        except ValueError:
            # Figures that no longer fit their bounds (a newer version narrowed them): the defaults, said once.
            _LOGGER.warning("Hestia Chauffage : réglages avancés hors limites, valeurs par défaut")
            tuning.set_values({}, self.settings.get("poele_eco_stop"))
        self.model = home_planning.loaded(self.settings.get("planning"))
        state = await self.state_store.async_load() or {}
        self.applied = state.get("thermostats") or {}
        # The thermostat seen before a restart is not a « before »: a thermostat restored off (or in boost) by the
        # restart is neither a switch-off nor a step up, as for the house's own automations.
        self.pilot_memory = {k: v for k, v in (state.get("pilote") or {}).items() if k not in ("mode", "preset")}
        # The whole pilot's sequences are not carried over a restart: only its day's count and its lock are.
        for key in ("conduite", "conduite_blanc"):
            if key in self.pilot_memory:
                self.pilot_memory[key] = driver.kept(self.pilot_memory[key])
        self.pilot_journal = [j for j in state.get("journal_pilote") or [] if isinstance(j, dict) and j.get("jour") and j.get("qui")]
        # The rate seen before the stop is not carried over it: the time Home Assistant was stopped counts nothing.
        pellets = state.get("granules")
        self.pellets_memory = {**pellets, "debit": 0.0} if isinstance(pellets, dict) else {}
        self.health_memory = state.get("sante") if isinstance(state.get("sante"), dict) else {}
        await self.house_journal.async_load()
        await self.energy_share.async_load()
        folder = Path(__file__).parent / "profiles"
        self.profiles = await self.hass.async_add_executor_job(profiles.load_all, folder)
        self._discover()
        self._build()

    async def async_start(self) -> None:
        hass = self.hass
        for event in (er.EVENT_ENTITY_REGISTRY_UPDATED, dr.EVENT_DEVICE_REGISTRY_UPDATED, ar.EVENT_AREA_REGISTRY_UPDATED):
            self._unsubs.append(hass.bus.async_listen(event, self._registry_changed))
        self._unsubs.append(async_track_time_interval(hass, self._tick, TICK))
        self._unsubs.append(hass.bus.async_listen(ANSWER_EVENT, self._phone_answer))
        if hass.state is not CoreState.running:
            # The stove's integration or Versatile Thermostat may load after this brick: walked again once all is up.
            self._unsubs.append(hass.bus.async_listen_once(EVENT_HOMEASSISTANT_STARTED, self._ha_started))
        self._listen()
        try:
            self._unsubs.append(await home_sheet.async_follow(hass, self))
        except Exception:  # noqa: BLE001 - the sheet never keeps the brick from starting
            _LOGGER.warning("Hestia Chauffage ne suit pas la fiche « Ma maison »", exc_info=True)
        self.house_journal.start()
        self.energy_share.start()

    async def async_stop(self) -> None:
        # Reloaded: the count of the last minutes is written now, before the new brick reads it.
        await self.state_store.async_save(self._state())
        await self.house_journal.async_stop()
        await self.energy_share.async_stop()
        for unsub in self._unsubs:
            unsub()
        self._unsubs.clear()
        for handle in (self._track_unsub, self._weather_unsub, self._pending, self._discover_pending, self._wake):
            if handle:
                handle()
        self._track_unsub = self._weather_unsub = self._pending = self._discover_pending = self._wake = None
        for stopped in list(self._stop_listeners):
            stopped()
        self._stop_listeners.clear()

    @callback
    def _ha_started(self, _event=None) -> None:
        # Home Assistant just started: the whole pilot takes the stove back in hand 3 minutes later (engine/driver.py).
        self.ha_since = dt_util.now().isoformat()
        self._started()

    @callback
    def _started(self, _event=None) -> None:
        self._discover()
        self._listen()
        self._build()

    @callback
    def _registry_changed(self, _event=None) -> None:
        if self._discover_pending:
            self._discover_pending()
        self._discover_pending = async_call_later(self.hass, DISCOVER_PAUSE_S, self._rediscover)

    @callback
    def _rediscover(self, _now=None) -> None:
        self._discover_pending = None
        self._started()

    @callback
    def _tick(self, _now=None) -> None:
        self._build()

    def _discover(self) -> None:
        self.found = reader.discover(self.hass, self.profiles, self.settings)
        off = (self.settings.get("extensions") or {}).get("hestia_weather") is False
        self.weather = {"etat": "coupee"} if off else reader.weather_place(self.hass, self.settings.get("weather_place"))

    def _listen(self) -> None:
        """Listens to the states of what was found, and to Hestia Weather's place; nothing else."""
        tracked = self.found.tracked()
        if tracked != self._tracked or self._track_unsub is None:
            if self._track_unsub:
                self._track_unsub()
            self._tracked = tracked
            self._track_unsub = async_track_state_change_event(self.hass, list(tracked), self._changed) if tracked else None
        if self._weather_unsub:
            self._weather_unsub()
        self._weather_unsub = reader.weather_listen(self.hass, self.weather.get("lieu"), self._changed_weather)

    @callback
    def _changed(self, _event=None) -> None:
        if self._pending is None:
            self._pending = async_call_later(self.hass, PAUSE_S, self._rebuild)

    @callback
    def _changed_weather(self) -> None:
        self._changed()

    @callback
    def _rebuild(self, _now=None) -> None:
        self._pending = None
        self._build()

    def _build(self) -> None:
        started = time.perf_counter()
        hourly = reader.weather_hourly(self.hass, self.weather.get("lieu")) if self.weather.get("etat") == "oui" else None
        try:
            snap = reader.snapshot(self.hass, self.found, self.settings, hourly)
            today = snap["now"].date().isoformat()
            self.journal = [j for j in self.journal if j.get("jour") == today]
            answers = dict(self.answers)
            snap.update(home_planning=self.model, applied=self.applied, journal=self.journal,
                        pilote=self.settings.get("pilote"), pilote_memoire=self.pilot_memory,
                        flamme_manuelle=self.settings.get("flamme_manuelle") is True,
                        types=self.settings.get("types") or {},
                        trop_chaud=self.settings.get("trop_chaud_ecart"),
                        poele_pieces_exclues=self.settings.get("poele_pieces_exclues") or [],
                        poele_maison=self.settings.get("poele_maison") or "suggestion",
                        espaces=self.sheet.get("espaces"),
                        poele_apprend=self.house_journal.stove_reach(),
                        simulateur=self.settings.get("pilote_simulateur") is True,
                        autorises=self.settings.get("planning_autorises") or [],
                        granules_memoire=self.pellets_memory, granules_reglages=self._pellet_settings(),
                        pret=self.hass.state is CoreState.running,
                        conduite={"reponses": answers, "prise_switch": self.found.plug_switch,
                                  "couper_prise": self.settings.get("couper_prise") is not False,
                                  "ha_depuis": self.ha_since,
                                  "ventilation": self.settings.get("pilote_ventilation")})
            view = house.build(snap)
            due, waiting = view["planning"].pop("_dus"), view["planning"].pop("_sans_repere")
            # Orders only once Home Assistant runs: a thermostat that loads after this brick is not yet there.
            if (due or waiting) and self.hass.state is CoreState.running:
                self._planning_orders(due, waiting, snap["now"])
                view = house.build(snap)
                view["planning"].pop("_dus")
                view["planning"].pop("_sans_repere")
            self._pilot(view.pop("_pilote", None), view.get("poele"), today)
            self._pellets(view.pop("_granules", None))
            # The answers were given to this look: the next one does not see them again.
            for key in answers:
                if self.answers.get(key) == answers[key]:
                    self.answers.pop(key, None)
        except Exception:  # noqa: BLE001 - a strange state never stops the brick: the last good view stays
            _LOGGER.exception("Hestia Chauffage n'a pas pu lire la maison")
            return
        view["pret"] = True
        view["version"] = VERSION
        view["mis_a_jour"] = dt_util.now().isoformat()
        view["meteo"] = {k: self.weather.get(k) for k in ("etat", "nom")}
        # The price of a kWh of electricity (Réglages, 0.8): the cards' « Argent » for a room, and the stove's against
        # the same heat bought as electricity. None: the cards say where to set it.
        view["prix_kwh"] = self.settings.get("prix_kwh")
        # Hestia Énergie's price of a kWh now (1.0.0b8): when it is installed, the cards count the money at its prices.
        now_price = (reader.energy_prices(self.hass, [dt_util.now()]) or [None])[0]
        view["prix_energie"] = {"kwh": now_price["price"], "periode": now_price["period"], "couleur": now_price["color"]} \
            if now_price and now_price.get("price") is not None else None
        view["extensions"] = self._extensions(view.get("pieces"))
        view["changements"] = self._changes(today)
        try:
            self._health(view, snap["now"])
        except Exception:  # noqa: BLE001 - the checks never stop the brick
            _LOGGER.exception("Hestia Chauffage n'a pas pu contrôler sa santé")
        view["fiche"] = self._sheet_view(view)
        self.data = view
        try:
            self.house_journal.observe(view, snap["now"], hourly, snap["climates"])
        except Exception:  # noqa: BLE001 - the journal never stops the brick
            _LOGGER.exception("Hestia Chauffage n'a pas pu tenir le journal de la maison")
        self.last_build_ms = round((time.perf_counter() - started) * 1000, 2)
        self._notify()

    def _pilot(self, state: dict | None, stove: dict | None, today: str) -> None:
        """Keep the pilot's memory and its journal of the week, and put today's journal and the week's tally in the
        stove's view. In « flamme » and « entier » modes, make the orders the view gives (never during the start of
        Home Assistant, never to a copy) and look again when the whole pilot asks."""
        if state is not None:
            since = (date.fromisoformat(today) - timedelta(days=PILOT_DAYS - 1)).isoformat()
            kept = [j for j in self.pilot_journal if j["jour"] >= since]
            new = [{"jour": today, **e} for e in state["evenements"]]
            changed = state["memoire"] != self.pilot_memory or bool(new) or len(kept) != len(self.pilot_journal)
            self.pilot_memory = state["memoire"]
            self.pilot_journal = (kept + new)[-PILOT_KEEP:]
            if changed:
                self._save_state()
            if state.get("ordre"):
                self._flame_order(state["ordre"])
            if state.get("ordres"):
                self._drive(state["ordres"], stove)
            self._wake_in(state.get("reveil"))
        if stove and stove.get("pilote", {}).get("mode") in ("ombre", "flamme", "entier"):
            day = [j for j in self.pilot_journal if j["jour"] == today]
            stove["pilote"]["journal"] = day[-PILOT_SHOWN:]
            stove["pilote"]["accord_jour"] = _tally(day)
            stove["pilote"]["accord_semaine"] = {**_tally(self.pilot_journal), "depuis": min(
                (j["jour"] for j in self.pilot_journal), default=today), "ecarts": _gaps(self.pilot_journal)}

    def _changes(self, today: str) -> dict:
        """What Hestia changed today, counted (the panel's overview, 1.0.0b3): the thermostats' modes it set, and what
        it sent to the stove, from the pilot's journal (only gestures actually sent)."""
        modes = sum(len(j.get("thermostats") or []) for j in self.journal
                    if j.get("jour") == today and j.get("statut") == "envoye")
        counts = {"modes": modes, "flamme": 0, "allumer": 0, "eteindre": 0, "ventilation": 0, "autres": 0}
        for e in self.pilot_journal:
            if e.get("jour") != today or e.get("qui") != "hestia" or not e.get("envoye"):
                continue
            text = e.get("texte") or ""
            key = ("flamme" if text.startswith("Hestia met la flamme") else
                   "ventilation" if text.startswith("Hestia met la ventilation") else
                   "allumer" if text.startswith("Hestia allume") else
                   "eteindre" if text.startswith(("Hestia éteint", "Hestia renvoie l’ordre d’arrêt", "Le poêle chauffe encore"))
                   else "autres")
            counts[key] += 1
        counts["total"] = sum(counts.values())
        return counts

    def _flame_order(self, order: dict) -> None:
        """« Flamme » mode: the stove's flame, as the house's modulation sets it (number.set_value), without waiting
        for the answer; the pilot checks 5 minutes later that the flame followed. Only once Home Assistant runs."""
        if self.hass.state is not CoreState.running:
            return
        _LOGGER.info("Pilote du poêle : flamme %s (%s)", order["valeur"], order["entity_id"])
        self.hass.async_create_task(self.hass.services.async_call(
            "number", "set_value", {"entity_id": order["entity_id"], "value": order["valeur"]}, blocking=False,
            context=Context()))

    # --- the whole pilot (0.7): its gestures, its notices, the answers ---------------------------------------------

    def _wake_in(self, seconds: float | None) -> None:
        """The next look the whole pilot asked for (2 s after the settings, 15 s between two stop orders…)."""
        if self._wake:
            self._wake()
            self._wake = None
        if seconds is not None and seconds < TICK.total_seconds():
            self._wake = async_call_later(self.hass, seconds, self._woken)

    @callback
    def _woken(self, _now=None) -> None:
        self._wake = None
        self._build()

    @callback
    def _phone_answer(self, event) -> None:
        """A button of a Hestia notice pressed on a phone (HESTIA_POELE_…)."""
        action = str((event.data or {}).get("action") or "")
        answer = next((k for k, v in driver.ANSWERS.items() if v == action), None)
        if answer is not None:
            self.hass.async_create_task(self.async_answer(answer))

    async def async_answer(self, answer: str) -> None:
        """An answer to the whole pilot, from a phone or from the Poêle page. « nettoye » also starts the fire pot's
        count again (« J'ai nettoyé »)."""
        if answer not in driver.ANSWERS:
            raise ValueError("réponse inconnue")
        if answer == "nettoye":
            await self.async_fire_pot_cleaned()
            return
        self.answers[answer] = dt_util.now().isoformat()
        self._build()

    def _drive(self, orders: list[dict], stove: dict | None) -> None:
        """The whole pilot's gestures, one after the other in one task (the settings, then the order to light; hors gel
        then on). Only once Home Assistant runs, never to an entity copied from another Home Assistant."""
        if self.hass.state is not CoreState.running or not stove:
            return
        self._run([c for o in orders for c in self._calls_of(o, stove)])

    def _run(self, calls: list[tuple[str, str, dict]]) -> None:
        """Calls made one after the other in one task, after the ones before them."""
        if not calls:
            return
        previous = self._gestures

        async def run() -> None:
            if previous and not previous.done():
                await asyncio.wait({previous}, timeout=GESTURE_TIMEOUT_S)
            for domain, service, data in calls:
                if not self.hass.services.has_service(domain, service):
                    _LOGGER.warning("Pilote du poêle : le service %s.%s n'existe pas", domain, service)
                    if domain == "notify":
                        self._phone_said(service, data, f"le service notify.{service} n'existe pas")
                    continue
                try:
                    await asyncio.wait_for(self.hass.services.async_call(domain, service, data, blocking=True,
                                                                         context=Context()), GESTURE_TIMEOUT_S)
                except Exception as err:  # noqa: BLE001 - one gesture that fails does not stop the next ones
                    _LOGGER.warning("Pilote du poêle : %s.%s n'a pas abouti (%s)", domain, service, err)
                    if domain == "notify":
                        self._phone_said(service, data, str(err) or type(err).__name__)
                    continue
                if domain == "notify":
                    self._phone_said(service, data, None)

        self._gestures = self.hass.async_create_task(run())

    def _phone_said(self, service: str, data: dict, error: str | None) -> None:
        """The last message sent to the phones (1.1.0b8: on 27 November a question did not reach Frank's phone):
        when, which, and Home Assistant's error if the call failed. Réglages shows it beside the notifier."""
        if (data or {}).get("message") == "clear_notification":
            return
        self.phone_last = {"a": dt_util.now().isoformat(), "service": f"notify.{service}",
                           "titre": (data or {}).get("title"), "erreur": error}
        if error is None:
            _LOGGER.info("Message envoyé par notify.%s : %s", service, (data or {}).get("title"))

    async def async_test_phone(self) -> dict:
        """« Envoyer un message d'essai » (Réglages, 1.1.0b8): the notifier chosen, with a button as the questions
        have, so that a phone that shows no button is seen too. The button answers nothing."""
        notifier = self._notifier()
        if not notifier:
            raise ValueError("Aucun service de notification choisi")
        data = {"title": f"{health.TITLE} : essai",
                "message": "Si vous lisez ce message, Hestia peut vous prévenir et vous poser ses questions.",
                "data": {"tag": TAG + "essai", "actions": [{"action": "HESTIA_ESSAI", "title": "Bien reçu"}]}}
        if not self.hass.services.has_service("notify", notifier):
            self._phone_said(notifier, data, f"le service notify.{notifier} n'existe pas")
            return self.phone_last
        try:
            await asyncio.wait_for(self.hass.services.async_call("notify", notifier, data, blocking=True,
                                                                 context=Context()), GESTURE_TIMEOUT_S)
        except Exception as err:  # noqa: BLE001 - said in Réglages
            self._phone_said(notifier, data, str(err) or type(err).__name__)
        else:
            self._phone_said(notifier, data, None)
        return self.phone_last

    def _sendable(self, entity_id: str | None) -> bool:
        if not entity_id:
            return False
        entry = er.async_get(self.hass).async_get(entity_id)
        if entry is not None and entry.platform == reader.REMOTE:
            _LOGGER.warning("Pilote du poêle : %s est recopié d'une autre maison, rien ne lui est envoyé", entity_id)
            return False
        return self.hass.states.get(entity_id) is not None

    def _calls_of(self, order: dict, stove: dict) -> list[tuple[str, str, dict]]:
        """[(domain, service, data)] for one gesture of engine/driver.py: none when it must not be made."""
        gesture = order.get("geste")
        if gesture == "notifier":
            return self._notice(order)
        if gesture == "effacer":
            return self._clear(order["sujet"])
        if (self.found.stove or {}).get("copie"):
            return []
        profile = (self.found.stove or {}).get("profile")
        orders = profile.orders if profile else {}
        entities = stove.get("entites") or {}
        if gesture == "thermostat":
            target = stove.get("thermostat")
            if not self._sendable(target):
                return []
            _LOGGER.info("Pilote du poêle : %s %s", order["service"], target)
            return [("climate", order["service"], {"entity_id": target, **(order.get("donnees") or {})})]
        if gesture in ("allumer", "eteindre"):
            spec = orders.get(gesture) or {}
            target = entities.get(spec.get("role"))
            if not spec.get("service") or not self._sendable(target):
                return []
            _LOGGER.info("Pilote du poêle : %s (%s)", gesture, target)
            domain, service = spec["service"].split(".", 1)
            return [(domain, service, {"entity_id": target, **(spec.get("donnees") or {})})]
        if gesture == "reglage":
            spec = next((s for s in orders.get("reglages") or () if s.get("role") == order.get("role")), None)
            target = entities.get(order.get("role"))
            if not spec or not self._sendable(target):
                return []
            # The stove's own set point and its ÉCO Stop as Réglages want them (1.0.0b3).
            spec = tuning.stove_setting(spec)
            domain, service = spec["service"].split(".", 1)
            return [(domain, service, {"entity_id": target, **(spec.get("donnees") or {})})]
        if gesture == "ventilation":
            # « Flamme + 1 » (1.0): the profile's own ventilation setting, with the level the driver chose.
            spec = next((s for s in orders.get("reglages") or () if s.get("role") == "ventilation"), None)
            target = entities.get("ventilation")
            if not spec or not spec.get("attribut") or not self._sendable(target):
                return []
            domain, service = spec["service"].split(".", 1)
            return [(domain, service, {"entity_id": target, **(spec.get("donnees") or {}),
                                       spec["attribut"]: order["valeur"]})]
        if gesture == "recharger":
            entry_id = (self.found.stove or {}).get("entry_id")
            if not orders.get("recharger") or not entry_id:
                return []
            _LOGGER.info("Pilote du poêle : intégration du poêle rechargée")
            return [("homeassistant", "reload_config_entry", {"entry_id": entry_id})]
        if gesture == "prise":
            target = self.found.plug_switch
            if not self._sendable(target):
                return []
            _LOGGER.warning("Pilote du poêle : prise du poêle coupée (%s)", target)
            return [("switch", "turn_off", {"entity_id": target})]
        return []

    def _notifier(self) -> str | None:
        target = self.settings.get("pilote_notifier") or ""
        return target[7:] if target.startswith("notify.") else None

    def _notice(self, order: dict) -> list[tuple[str, str, dict]]:
        """A notice: in Home Assistant's notifications when it lasts, and on the phones of the notifier chosen in
        Réglages, with its buttons."""
        subject = TAG + order["sujet"]
        out = []
        if order.get("persistante"):
            out.append(("persistent_notification", "create", {"notification_id": subject, "title": order["titre"],
                                                              "message": order["texte"]}))
        notifier = self._notifier()
        if notifier:
            data: dict = {"tag": subject}
            if order.get("actions"):
                data["actions"] = [{"action": a, "title": ACTION_TITLES.get(a, a)} for a in order["actions"]]
                self._asked.add(order["sujet"])
            out.append(("notify", notifier, {"title": order["titre"], "message": order["texte"], "data": data}))
        return out

    def _clear(self, subject: str) -> list[tuple[str, str, dict]]:
        """A notice no longer true: out of Home Assistant's notifications, and off the phones when it carried buttons
        (the companion app's « clear_notification »)."""
        out = [("persistent_notification", "dismiss", {"notification_id": TAG + subject})]
        notifier = self._notifier()
        if notifier and subject in self._asked:
            self._asked.discard(subject)
            out.append(("notify", notifier, {"message": "clear_notification", "data": {"tag": TAG + subject}}))
        return out

    # --- the brick's health (1.1.0b6) ---------------------------------------------------------------------------

    def _health(self, view: dict, now: datetime) -> None:
        """What engine/health.py checks, read here: the soucis go in the view (`sante`, and the stove's card), the
        notices are sent (Home Assistant's notifications, the phones), never anything else."""
        shown, memory, orders = health.check(self._health_facts(view), self.health_memory, now)
        lasting = {k: v for k, v in memory.items() if k in health.SUBJECTS}
        if lasting != {k: v for k, v in self.health_memory.items() if k in health.SUBJECTS}:
            self._save_state()
        self.health_memory = memory
        view["sante"] = shown
        if view.get("poele"):
            view["poele"]["soucis"] = shown
        if orders and self.hass.state is CoreState.running:
            self._run([c for o in orders for c in (self._notice(o) if o["geste"] == "notifier" else self._clear(o["sujet"]))])

    def _health_facts(self, view: dict) -> dict:
        hass, found, stove = self.hass, self.found, view.get("poele") or {}
        found_stove = found.stove or {}
        names = lambda i: (hass.states.get(i).name if hass.states.get(i) else i)  # noqa: E731
        # The entities the stove is read by, their spares, its thermostat and its plug; the rooms' thermostats.
        roles = found_stove.get("roles") or {}
        spare_of = {i: role for role, ids in (found_stove.get("relais") or {}).items() for i in ids}
        ids = list(dict.fromkeys([*roles.values(), *spare_of, stove.get("thermostat"), stove.get("prise"),
                                  found.plug_switch, *(c["entity_id"] for c in found.climates)]))
        down = []
        for entity_id in ids:
            state = hass.states.get(entity_id) if entity_id else None
            if state is None or state.state != "unavailable":
                continue
            role = spare_of.get(entity_id)
            instead = roles.get(role) if role else None
            alive = instead and instead != entity_id and (hass.states.get(instead) or state).state not in ("unavailable", "unknown")
            down.append({"entite": entity_id, "nom": state.name, "depuis": dt_util.as_local(state.last_changed).isoformat(),
                         "remplace_par": names(instead) if alive else None})
        # The fan by Hestia: the level it asked last, while the stove lights or burns.
        fan = None
        if self.settings.get("pilote_ventilation") == "flamme" and stove.get("etat") in ("allumage", "chauffe"):
            memory = self.pilot_memory
            seq = ((memory.get("conduite") or {}).get("ventilation") if self.settings.get("pilote") == "entier"
                   else memory.get("ventilation_seule")) or {}
            fan = {"voulu": seq.get("voulu"), "a": seq.get("a"), "actuel": stove.get("ventilation")}
        # The room's temperature as the stove's thermostat reads it.
        probe = None
        thermostat = hass.states.get(stove["thermostat"]) if stove.get("thermostat") else None
        if thermostat is not None:
            room = next((r for r in view.get("pieces") or [] if r.get("id") == stove.get("piece")), None)
            value = thermostat.attributes.get("current_temperature")
            probe = {"valeur": value if isinstance(value, (int, float)) else None, "en_chauffe": stove.get("etat") == "chauffe",
                     "nom": (room or {}).get("nom")}
        # Hestia's own sensors the house card counts from, when the recorder leaves them out.
        unrecorded = []
        if stove and "recorder" in hass.config.components:
            from homeassistant.components.recorder import is_entity_recorded
            for key, label in (("poele_granules_brules", "les granulés brûlés"), ("poele_energie", "l’énergie du poêle")):
                entity_id = self._own_entity("sensor", key)
                try:
                    if entity_id and not is_entity_recorded(hass, entity_id):
                        unrecorded.append(f"{label} ({entity_id})")
                except Exception:  # noqa: BLE001 - a recorder not ready yet says nothing
                    pass
        # The other bricks, installed and in use, that do not answer.
        bricks = []
        off = self.settings.get("extensions") or {}
        if "hestia_weather" in hass.config.components and off.get("hestia_weather") is not False \
                and reader.weather_place(hass, self.settings.get("weather_place"))["etat"] != "oui":
            bricks.append("Hestia Weather ne donne pas son lieu : le froid à venir n’est pas compté.")
        if "hestia_energy" in hass.config.components \
                and getattr(hass.data.get(reader.ENERGY_API), "version", None) != reader.ENERGY_API_VERSION:
            bricks.append("Hestia Énergie ne répond pas : l’argent est compté au prix réglé ici.")
        # 1.4.0b1: the radiators a Versatile Thermostat drives that no longer answer, room by room (never a copy).
        copies = {c["entity_id"] for c in found.climates if c["platform"] == reader.REMOTE}
        radiators = [{"piece": r["nom"], "entites": [names(e) for e in r["vt"]["muets"]]}
                     for r in view.get("pieces") or [] if (r.get("vt") or {}).get("muets")
                     and not all(i in copies for i in r.get("sources") or ())]
        return {"pret": hass.state is CoreState.running, "copie": bool(found_stove.get("copie")), "radiateurs": radiators,
                "indisponibles": down, "ventilation": fan, "sonde": probe, "non_enregistres": unrecorded,
                "briques": bricks, "reservoir": stove.get("reservoir")}

    def _pellet_settings(self) -> dict:
        s = self.settings
        return {"brasier_kg": s.get("brasier_kg"), "prix_sac": s.get("granules_prix_sac"),
                "poids_sac": s.get("granules_poids_sac")}

    def _pellets(self, memory: dict | None) -> None:
        if memory is None:
            return
        at_once = any(memory.get(k) != self.pellets_memory.get(k) for k in PELLETS_KEYS)
        self.pellets_memory = memory
        if at_once or time.monotonic() - self._pellets_saved >= PELLETS_SAVE_S:
            self._pellets_saved = time.monotonic()
            self._save_state()

    async def async_stove_button(self, gesture: str, context: Context | None = None) -> dict:
        """The card's « Allumer » or « Éteindre » (1.2.0b8): the user's press, sent with the user's context, the order
        rebuilt here from the stove's view (never taken from the browser). What the stove's integration logs while
        the call runs comes back to the card: some integrations log a cloud's refusal and return as if it had passed.
        Refused for a stove copied from another house. {"ok": bool, "erreur": text or None}."""
        stove = self.data.get("poele") or {}
        if not stove:
            raise ValueError("Pas de poêle trouvé.")
        if stove.get("copie"):
            raise ValueError("Poêle recopié d’une autre maison : rien ne lui est envoyé.")
        # 1.2.0b15 (Frank, 30 November: « le brasier est sale avec le message d'alerte… le bouton allumage me laisse
        # quand même démarrer le poêle »): no start by the card while the fire pot is to be cleaned.
        if gesture == "allumer" and ((stove.get("conso") or {}).get("brasier") or {}).get("a_nettoyer"):
            raise ValueError("Brasier à nettoyer : appuyez d’abord sur « J’ai nettoyé ».")
        # 1.2.0b31: Hestia's safety (the stove's thermostat off, « Par Hestia »): no start while the stove is still in
        # alarm; otherwise « Allumer » lifts the safety (its order, built by the view, switches the thermostat on again, in boost).
        safety = stove.get("securite") or {}
        if gesture == "allumer" and safety.get("alarme"):
            raise ValueError("Le poêle est encore en alarme : acquittez-la sur le poêle, puis levez la sécurité.")
        order = (stove.get("boutons") or {}).get(gesture)
        if not order:
            raise ValueError(f"Ce poêle n’a pas d’ordre « {gesture} ».")
        lit = bool(stove.get("allume"))
        last = self._last_press
        if last and last[0] == gesture and last[2] == lit and time.monotonic() - last[1] < PRESS_HOLD_S:
            return {"ok": True, "erreur": None, "deja": True}
        self._last_press = (gesture, time.monotonic(), lit)
        profile = (self.found.stove or {}).get("profile") if self.found else None
        names = stove_errors.loggers_of(getattr(profile, "integration", None))
        with stove_errors.catch(names) as said:
            step = order
            while step:
                domain, service = step["service"].split(".", 1)
                try:
                    await self.hass.services.async_call(
                        domain, service, {**(step.get("donnees") or {}), "entity_id": step["entity_id"]},
                        blocking=True, context=context)
                except Exception as err:  # noqa: BLE001 - whatever the service raised is the answer to the press
                    self._last_press = None
                    return {"ok": False, "erreur": f"le poêle n’a pas pris l’ordre : {err}"}
                step = step.get("puis")
        why = stove_errors.refusal(said)
        if why is not None:
            # Refused: a new press may try again at once.
            self._last_press = None
        return {"ok": why is None, "erreur": why}

    async def async_fire_pot_cleaned(self) -> None:
        """« J'ai nettoyé » : the fire pot's count starts again now. Written at once. The whole pilot hears it too (its
        lock of the fire pot is lifted)."""
        bags = granules.bags_of(self.data.get("granules"), self.settings.get("granules_poids_sac"))
        self.pellets_memory = granules.cleaned(self.pellets_memory, bags, dt_util.now())
        self.answers["nettoye"] = dt_util.now().isoformat()
        await self.state_store.async_save(self._state())
        self._build()

    def _state(self) -> dict:
        return {"thermostats": self.applied, "pilote": self.pilot_memory, "journal_pilote": self.pilot_journal,
                "granules": self.pellets_memory, "sante": self.health_memory}

    def _save_state(self) -> None:
        self.state_store.async_delay_save(self._state, 5)

    def _extensions(self, rooms: list[dict] | None = None) -> list[dict]:
        """What the brick reads, installed or not, and switched on or off in Extensions."""
        found, installed = self.found, self.found.installed
        off = self.settings.get("extensions") or {}
        stove = found.stove
        rooms = rooms if rooms is not None else (self.data or {}).get("pieces") or []
        rows = [
            {"id": reader.VT, "groupe": "Thermostats", "nom": "Versatile Thermostat", "installee": installed.get(reader.VT, False),
             "usage": "Chaque pièce : consigne, demande, puissance, fenêtre, délestage.",
             "sans": "Les autres thermostats sont lus quand même, avec moins de détails.",
             "lien": "https://github.com/jmcollin78/versatile_thermostat",
             "trouve": sum(1 for c in found.climates if c.get("vt"))},
            # 1.4.0b2 (Frank): their own section, right under the thermostats; they learn the rooms, they are not ones.
            {"id": extensions.SMARTPI_DOMAIN, "groupe": "Apprentissage des pièces", "nom": "Versatile Thermostat SmartPI",
             "installee": installed.get(extensions.SMARTPI_DOMAIN, False),
             "usage": "Ce que la pièce a appris : vitesse de chauffe, tenue de la chaleur, temps de réaction. Lu seulement.",
             "sans": "Pas d’onglet « Appris » pour les radiateurs.", "lien": "https://github.com/kipk/vtherm_smartpi",
             "trouve": sum(1 for r in rooms if r.get("smartpi"))},
            {"id": extensions.IHP, "groupe": "Apprentissage des pièces", "nom": "Intelligent Heating Pilot",
             "installee": installed.get(extensions.IHP, False),
             "usage": "L’heure où la préchauffe commence, et la vitesse de montée apprise. Lu seulement.",
             "sans": "La montée en température vient du journal de Hestia.",
             "lien": "https://github.com/RastaChaum/Intelligent-Heating-Pilot",
             "trouve": sum(1 for r in rooms if r.get("ihp"))},
        ]
        for p in self.profiles:
            rows.append({"id": p.integration, "groupe": "Poêle", "nom": p.name, "installee": installed.get(p.integration, False),
                         "usage": "L’état du poêle, sa flamme, ses fumées et son alarme, par le profil « " + p.name + " ».",
                         "sans": "Pas de page Poêle.", "lien": p.link,
                         "trouve": 1 if stove and stove["profile"].id == p.id else 0})
        rows += [
            {"id": reader.PELLETS, "groupe": "Poêle", "nom": "Suivi Stock Pellet", "installee": installed.get(reader.PELLETS, False),
             "usage": "Le stock de granulés et les jours qu’il reste.", "sans": "Pas de stock de granulés.",
             "lien": "https://github.com/Kmaxjojo/suivi_stock_pellet", "trouve": len(found.pellets)},
            {"id": reader.SCHEDULER, "groupe": "Planning", "nom": "Scheduler", "installee": installed.get(reader.SCHEDULER, False),
             "usage": "Le planning des pièces qui le suivent, lu sans rien y changer.",
             "sans": "Pas de prochain changement ni de journée dessinée.",
             "lien": "https://github.com/nielsfaber/scheduler-component", "trouve": len(found.schedules)},
            {"id": "hestia_weather", "groupe": "Briques Hestia-FB", "nom": "Hestia Weather",
             "installee": installed.get("hestia_weather", False), "usage": "Le froid de la nuit et de demain.",
             "sans": "Le froid à venir n’est pas dit.", "lien": "https://github.com/hestiaFB/hestia-weather-integration",
             "trouve": 1 if self.weather.get("etat") == "oui" else 0, "lieu": self.weather.get("lieu"),
             "lieu_nom": self.weather.get("nom"), "lieux": self.weather.get("lieux") or []},
            {"id": "hestia_energy", "groupe": "Briques Hestia-FB", "nom": "Hestia Énergie",
             "installee": installed.get("hestia_energy", False),
             "usage": "Le prix de l’électricité heure par heure, et le gaz de la maison.",
             "sans": "Le prix du kWh se donne dans Réglages, et la part du gaz n’est pas dite.",
             "lien": "https://github.com/hestiaFB/hestia-energy-integration",
             "trouve": 1 if getattr(self.hass.data.get(reader.ENERGY_API), "version", None) == reader.ENERGY_API_VERSION else 0},
        ]
        for row in rows:
            # Hestia Énergie has no switch any more (1.6.5): it never cut anything, its prices were read all the same.
            row["utilisee"] = row["id"] == "hestia_energy" or off.get(row["id"]) is not False
            # Copied from another Home Assistant (a lab), an integration is not installed here but its entities are read.
            row["installee"] = row["installee"] or row["trouve"] > 0
        return rows

    # --- the plannings Hestia: what is sent, and only that --------------------------------------------------------

    def _planning_orders(self, due: list[dict], waiting: list[str], now: datetime) -> None:
        """Each thermostat whose planning changed level since the last change dealt with: sent when its planning is
        « Actif », else written in the journal as what Hestia would have done (« En pause »)."""
        baseline = now.replace(tzinfo=None, second=0, microsecond=0).isoformat()
        for thermostat in waiting:
            self.applied[thermostat] = {"a": baseline}
        for order in due:
            fates: dict[str, list[str]] = {}
            for target in order["cibles"]:
                # 1.4.0b1: a set point changed by hand on a Versatile Thermostat (its « dérogation manuelle ») would be
                # cancelled by a preset: the change waits for its end, said once in the journal, then goes.
                held = (order["actif"] and target["autorise"] and not target["bloque"] and not target["recopie"]
                        and target.get("vt") and (target.get("derogation") or {}).get("main"))
                if held:
                    if self._held.get(target["id"]) != order["a"]:
                        self._held[target["id"]] = order["a"]
                        fates.setdefault("derogation", []).append(target["nom"])
                    continue
                self._held.pop(target["id"], None)
                self.applied[target["id"]] = {"a": order["a"], "niveau": order["niveau"], "planning": order["planning"]}
                if target["bloque"]:
                    fate = "bloque"
                elif target["recopie"]:
                    fate = "recopie"
                elif not order["actif"]:
                    fate = "ombre"
                elif not target["autorise"]:
                    fate = "verrou"
                else:
                    fate = self._send(target)
                fates.setdefault(fate, []).append(target["nom"])
            at = datetime.fromisoformat(order["a"])
            for fate, names in fates.items():
                self.journal.append({"jour": now.date().isoformat(), "heure": phrases.hour(at), "planning": order["nom"],
                                     "thermostats": names, "niveau": home_planning.WORDS[order["niveau"]],
                                     "statut": fate, "texte": FATE[fate]})
                if fate in ("envoye", "eteint", "sans_prereglage", "recopie"):
                    _LOGGER.info("Planning Hestia « %s », %s pour %s : %s", order["nom"], order["niveau"],
                                 ", ".join(names), FATE[fate])
        self.journal = self.journal[-JOURNAL_MAX:]
        self._save_state()

    def _send(self, target: dict) -> str:
        """One thermostat: its preset (a Versatile Thermostat), else its set point. Never switched on or off, never
        an entity copied from another Home Assistant (a lab copies the home: an order could reach the real one)."""
        hass, entity_id = self.hass, target["id"]
        entry = er.async_get(hass).async_get(entity_id)
        if entry is not None and entry.platform == reader.REMOTE:
            return "recopie"
        state = hass.states.get(entity_id)
        if state is None or state.state in ("off", "unavailable", "unknown"):
            return "eteint"
        attrs = state.attributes
        if target["vt"]:
            if target["preset"] not in (attrs.get("preset_modes") or ()):
                return "sans_prereglage"
            if attrs.get("preset_mode") == target["preset"]:
                return "deja"
            service, data = "set_preset_mode", {"entity_id": entity_id, "preset_mode": target["preset"]}
        else:
            try:
                current = float(attrs.get("temperature"))
            except (TypeError, ValueError):
                current = None
            if current is not None and abs(current - target["consigne"]) < 0.05:
                return "deja"
            service, data = "set_temperature", {"entity_id": entity_id, "temperature": target["consigne"]}
        hass.async_create_task(hass.services.async_call("climate", service, data, blocking=False, context=Context()))
        return "envoye"

    # --- settings ------------------------------------------------------------------------------------------------

    async def async_set_settings(self, changes: dict) -> None:
        """Raises ValueError (in French) when the planning sent is not readable: nothing is saved then."""
        settings = dict(self.settings)
        if "pilote" in changes and changes["pilote"] not in pilot.MODES:
            raise ValueError("mode du pilote inconnu")
        allowed = changes.get("planning_autorises", [])
        if not isinstance(allowed, list) or not all(isinstance(t, str) and t.startswith("climate.") for t in allowed):
            raise ValueError("thermostats autorisés illisibles")
        left_out = changes.get("poele_pieces_exclues", [])
        if not isinstance(left_out, list) or not all(isinstance(r, str) for r in left_out):
            raise ValueError("pièces chauffées par le poêle illisibles")
        if changes.get("poele_maison", "suggestion") not in ("non", "suggestion", "oui"):
            raise ValueError("« le poêle chauffe aussi les autres pièces » illisible")
        low = changes.get("pilote_flamme_basse")
        if low is not None and not (isinstance(low, str) and low.startswith("input_boolean.")):
            raise ValueError("interrupteur « flamme au plus bas » illisible")
        sensor = changes.get("pilote_thermometre")
        if sensor is not None and not (isinstance(sensor, str) and sensor.startswith("sensor.")):
            raise ValueError("thermomètre de la maison illisible")
        notifier = changes.get("pilote_notifier")
        if notifier is not None and not (isinstance(notifier, str) and notifier.startswith("notify.")):
            raise ValueError("service de notification illisible")
        cut = changes.get("poele_prise_switch")
        if cut is not None and not (isinstance(cut, str) and cut.startswith("switch.")):
            raise ValueError("interrupteur de la prise illisible")
        if "couper_prise" in changes and not isinstance(changes["couper_prise"], bool):
            raise ValueError("« couper la prise sans réponse » : oui ou non")
        if "pilote_simulateur" in changes and not isinstance(changes["pilote_simulateur"], bool):
            raise ValueError("simulateur du mode Entier : oui ou non")
        if "pilote_ventilation" in changes and changes["pilote_ventilation"] not in driver.FAN_MODES:
            raise ValueError("ventilation : « auto », « flamme » ou « manuel »")
        for key in ("flamme_manuelle", "poele_eco_stop"):
            if key in changes and not isinstance(changes[key], bool):
                raise ValueError(f"{key} : oui ou non")
        if "avance" in changes:
            changes = {**changes, "avance": tuning.clean(changes["avance"])}
        kinds = changes.get("types") or {}
        if not isinstance(kinds, dict) or not all(isinstance(k, str) and k.startswith("climate.") and v in sources.KINDS
                                                  for k, v in kinds.items()):
            raise ValueError("type d’un thermostat illisible")
        for key, words in (("puissances", "capteur de puissance"), ("compteurs", "compteur d’énergie")):
            chosen = changes.get(key) or {}
            if not isinstance(chosen, dict) or not all(
                    isinstance(k, str) and k.startswith("climate.") and isinstance(v, str) and v.startswith("sensor.")
                    for k, v in chosen.items()):
                raise ValueError(f"{words} d’un thermostat illisible")
        kit = changes.get("equipements")
        if kit is not None and not (isinstance(kit, list) and all(k in EQUIPMENT for k in kit)):
            raise ValueError("ce qui chauffe la maison : illisible")
        for key, (low_v, high_v) in PELLET_LIMITS.items():
            value = changes.get(key)
            if value is not None and (isinstance(value, bool) or not isinstance(value, (int, float))
                                      or not low_v <= value <= high_v):
                raise ValueError(f"{PELLET_WORDS[key]} : entre {low_v} et {high_v}, ou vide")
        if "planning" in changes:
            model = home_planning.clean(changes["planning"])
            changes = {**changes, "planning": model}
            # Saved: the level in force is not sent again; the next changes are.
            self.applied = {}
            self.model = model
        for key, value in changes.items():
            if key in DEFAULTS:
                settings[key] = value
        self.settings = settings
        tuning.set_values(settings.get("avance"), settings.get("poele_eco_stop"))
        await self.store.async_save(settings)
        self._started()

    async def async_auto(self, on: bool) -> str:
        """The card's « Flamme : Automatique » (« Gestion auto » before 1.0.0b3): off, the pilot goes back to looking
        only (« ombre ») and keeps the mode it had; on, it takes that mode back (else « flamme »; « entier » only for a
        stove the profile can light and stop). While Hestia lights and stops the stove (« entier »), only the flame
        changes hands (`flamme_manuelle`). Returns the mode now in force. Never switched on for a stove copied from
        another house (a lab)."""
        mode = self.settings.get("pilote") or "ombre"
        if on and (self.data.get("poele") or {}).get("copie"):
            return mode
        if mode == "entier":
            if (self.settings.get("flamme_manuelle") is True) == on:
                await self.async_set_settings({"flamme_manuelle": not on})
            return mode
        if on:
            wanted = self.settings.get("pilote_auto") if self.settings.get("pilote_auto") in AUTO_MODES else "flamme"
            if wanted == "entier" and not (self.data.get("poele") or {}).get("pilotable"):
                wanted = "flamme"
            if mode in AUTO_MODES:
                return mode
            await self.async_set_settings({"pilote": wanted})
            return wanted
        if mode not in AUTO_MODES:
            return mode
        await self.async_set_settings({"pilote": "ombre", "pilote_auto": mode})
        return "ombre"

    # --- a day's curves (the panel's and the card's charts) ------------------------------------------------------

    async def async_day(self, target: str, hours: int | None = None) -> dict:
        """Today's curves since midnight for a room (`piece/<id>`) or the stove (`poele`): temperature and set point,
        flame. With `hours` (the cards' clock, 0.8), the last hours instead, up to now. Read from the recorder at most
        every two minutes per target."""
        key = target if not hours else f"{target}@{hours}"
        cached = self._days.get(key)
        if cached and time.monotonic() - cached[0] < DAY_CACHE_S:
            return cached[1]
        now = dt_util.now()
        start = now - timedelta(hours=hours) if hours else now.replace(hour=0, minute=0, second=0, microsecond=0)
        wanted: list[tuple[str, str, str | None]] = []
        if target == "poele":
            stove = self.data.get("poele") or {}
            entities = stove.get("entites") or {}
            flame = entities.get("flamme_reelle") or entities.get("flamme")
            if flame:
                wanted.append(("flamme", flame, None))
                if entities.get("etat"):
                    wanted.append(("etat", entities["etat"], None))
            if stove.get("thermostat"):
                wanted += [("temperature", stove["thermostat"], "current_temperature"),
                           ("demande", stove["thermostat"], "power_percent")]
                if hours:
                    # The clock draws the stove's set point while it burns (0.8.0b3).
                    wanted.append(("consigne", stove["thermostat"], "temperature"))
        elif target.startswith("piece/"):
            room = next((r for r in self.data.get("pieces") or [] if r["id"] == target[6:]), None)
            if room and room.get("principal"):
                wanted += [("temperature", room["principal"], "current_temperature"),
                           ("consigne", room["principal"], "temperature"),
                           ("demande", room["principal"], "power_percent")]
                main = next((s for s in self.data.get("sources") or [] if s["id"] == room["principal"]), None) or {}
                # 1.2.0b27: a thermostat that gives no demand (a Versatile Thermostat over a radiator valve): what it
                # says it does, read only for it.
                if main.get("demande_pct") is None:
                    wanted.append(("action", room["principal"], "hvac_action"))
                # 1.2.0b20 (issue 38): a thermostat that gives no demand, its power sensor chosen on the room's page.
                power = main.get("puissance_capteur")
                if power:
                    wanted.append(("puissance", power, None))
        series = await reader.day_history(self.hass, start, now, wanted, text=("etat", "action")) if wanted else {}
        action = series.pop("action", None)
        if "puissance" in series:
            measured = series.pop("puissance")
            if not any(v is not None for _, v in series.get("demande") or []) and measured:
                unit = getattr(self.hass.states.get(wanted[-1][1]), "attributes", {}).get("unit_of_measurement")
                series["demande"] = sources.demand_of_power(measured, unit)
        if action and not any(v is not None for _, v in series.get("demande") or []):
            series["demande"] = sources.demand_of_action(action)
        if "etat" in series:
            profile = next((p for p in self.profiles if p.id == (self.data.get("poele") or {}).get("profil")), None)
            series["flamme"] = _burning_only(series.get("flamme") or [], series.pop("etat"), profile)
        view = {"debut": start.isoformat(), "maintenant_min": now.hour * 60 + now.minute,
                "series": {name: _minutes(points, start) for name, points in series.items()}}
        if hours:
            # The minutes count from `debut`; the clock places them from the minute of the day it falls on.
            view.update(debut_min=start.hour * 60 + start.minute, fenetre_min=hours * 60)
            # Each hour's kWh or kilos, from the counter's hourly statistics (0.8.0b3: the clock's hours, on hover).
            stat, unit = self._counter_of(target)
            if stat:
                origin = start.replace(second=0, microsecond=0)
                rows = await reader.hourly_totals(self.hass, stat, unit, origin.replace(minute=0), now)
                view["energie"] = {"unite": unit, "heures": [[int((begin - origin).total_seconds() // 60), value]
                                                             for begin, value in rows]}
        self._days[key] = (time.monotonic(), view)
        return view

    def _counter_of(self, target: str) -> tuple[str | None, str | None]:
        """The counter behind a target's kWh or kilos, and its unit: the stove's pellets (Hestia's own count) or a
        room's energy (its thermostat's counter)."""
        if target == "poele":
            return self._own_entity("sensor", "poele_granules_brules"), "kg"
        if target.startswith("piece/"):
            room = next((r for r in self.data.get("pieces") or [] if r["id"] == target[6:]), None)
            main = (room or {}).get("principal")
            stat = next((c.get("energie") for c in self.found.climates if c["entity_id"] == main), None) if main else None
            return stat, "kWh"
        return None, None

    async def async_history(self, target: str) -> dict:
        """The last days' totals for the cards' drawers (0.8), from the long-term statistics: a room's kWh (its
        thermostat's energy counter) or the stove's pellets (Hestia's own count). Today's total adds what the counter
        moved since its last hourly statistic. Kept ten minutes per target."""
        cached = self._days.get("histoire/" + target)
        if cached and time.monotonic() < cached[0]:
            return cached[1]
        stat, unit = self._counter_of(target)
        now = dt_util.now()
        today = now.replace(hour=0, minute=0, second=0, microsecond=0)
        first = min(today - timedelta(days=HISTORY_DAYS - 1), today.replace(day=1))
        days = await reader.daily_totals(self.hass, stat, unit, first, now) if stat else {}
        view = {"unite": unit, "stat": stat, "aujourdhui": today.date().isoformat(),
                "jours": [{"jour": (today - timedelta(days=n)).date().isoformat(),
                           "valeur": days.get((today - timedelta(days=n)).date().isoformat())}
                          for n in range(HISTORY_DAYS - 1, -1, -1)],
                "mois": round(sum(v for d, v in days.items() if d >= today.replace(day=1).date().isoformat()), 2)
                if days else None}
        # With Hestia Énergie (1.0.0b8): each day's euros at its prices, hour by hour, split by period (a room's kWh,
        # or the stove's kilos as the same heat bought as electricity). Without it, the card keeps the price of Réglages.
        if stat and reader.energy_prices(self.hass, []) is not None:
            rows = await reader.hourly_totals(self.hass, stat, unit, first, now)
            prices = reader.energy_prices(self.hass, [at for at, _ in rows])
            if prices is not None:
                per_unit = tuning.kwh_per_kg() if unit == "kg" else 1.0
                euros = money.days(rows, prices, now, per_unit)
                view["energie"] = {"euros": [{"jour": d["jour"], **(euros.get(d["jour"]) or {"total": None})}
                                             for d in view["jours"]],
                                   **(money.seen(prices) or {"prix": {}, "couleur": None})}
        # 1.0.1b1: Hestia Énergie installed but not ready yet (Home Assistant starting): these days, read without its
        # prices, are kept one minute only, so that the cards get its euros as soon as it gives them.
        waiting = stat and "energie" not in view and reader.ENERGY_API in self.hass.data
        self._days["histoire/" + target] = (time.monotonic() + (HISTORY_RETRY_S if waiting else HISTORY_CACHE_S), view)
        return view

    def _own_entity(self, platform: str, key: str) -> str | None:
        return er.async_get(self.hass).async_get_entity_id(platform, DOMAIN, f"{self.entry.entry_id}_{key}")


def _burning_only(flames: list[tuple], states: list[tuple], profile) -> list[tuple]:
    """The flame curve at 0 while the stove does not burn: some stoves report a real flame of 1 while off."""
    if profile is None or not states:
        return flames
    changes = sorted([(at, value, "f") for at, value in flames] + [(at, value, "s") for at, value in states],
                     key=lambda c: (c[0], c[2] == "f"))
    out, flame, burning = [], None, None
    for at, value, kind in changes:
        if kind == "s":
            burning = profile.translate(value)[0] in profiles.BURNING
        else:
            flame = value
        shown = flame if burning or burning is None else 0.0
        if out and out[-1][0] == at:
            out[-1] = (at, shown)
        else:
            out.append((at, shown))
    return out


def _minutes(points: list[tuple[datetime, float | None]], start: datetime, step: int = 5) -> list[list]:
    """[[minute of the day, value]] with one point every `step` minutes at most (the last of each step), and every
    change of a stepped value kept (a flame, a set point)."""
    out: list[list] = []
    for at, value in points:
        minute = max(0, int((at - start).total_seconds() // 60))
        if out and minute // step == out[-1][0] // step and out[-1][1] is not None and value is not None and \
                abs(out[-1][1] - value) < 0.5:
            out[-1] = [out[-1][0], value]
            continue
        out.append([minute, None if value is None else round(value, 2)])
    return out


def _tally(journal: list[dict]) -> dict:
    """How many gestures of the house were the ones Hestia would have made."""
    house = [j for j in journal if j["qui"] == "maison" and j.get("accord") is not None]
    return {"oui": sum(1 for j in house if j["accord"]), "sur": len(house)}


def _gaps(journal: list[dict]) -> list[dict]:
    """The last gestures of the house Hestia would not have made, newest first, each with what Hestia said before."""
    out, said = [], {}
    for j in journal:
        if j["qui"] == "hestia":
            said[j["jour"]] = j.get("texte")
        elif j.get("accord") is False:
            out.append({"jour": j["jour"], "heure": j.get("heure"), "texte": j.get("texte"), "hestia": said.get(j["jour"])})
    return out[::-1][:PILOT_GAPS]

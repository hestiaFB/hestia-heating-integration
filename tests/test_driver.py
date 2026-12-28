"""The whole pilot (engine/driver.py, 0.7), without Home Assistant: the start, the stop, the safeties, the mild
season's question, the lock of the fire pot, the restart; and never anything to a stove copied from another house."""
from __future__ import annotations

from datetime import timedelta
import unittest

import maison_fictive as m
from engine import driver, pilot

NOW = m.NOW                                      # Friday 20 November 2026, 21 h 40
COLD, MILD = 17.5, 18.5                          # the house: cold enough to start without asking, or the mild season
ASK_ROOM = 20.8                                  # the stove's room, mild season: neither clearly needed nor not (ask)
SETTINGS = [{"nom": "Consigne interne à 25 °C", "role": "thermostat", "reserve": None, "a_changer": False},
            {"nom": "ECO Stop", "role": "eco_stop", "reserve": None, "a_changer": True},
            {"nom": "Ventilation en AUTO", "role": "ventilation", "reserve": 6, "a_changer": True}]
SETTLED = [{**s, "a_changer": False} for s in SETTINGS]   # a stove already set as Réglages want it


def stove(etat="eteint", flamme=None, **more):
    base = {"etat": etat, "flamme_reglee": flamme, "flamme": flamme, "flamme_min": 1, "flamme_max": 5, "fumees": 30.0,
            "alarme": False, "alarme_texte": None, "ecritures": 4, "ecritures_max": 25, "prise_w": 3.0,
            "pilotable": True, "allume": etat in ("allumage", "chauffe"), "reglages": SETTINGS}
    return {**base, **more}


HOT = {"fumees": 150.0, "prise_w": 280.0}       # a stove that still burns hard


def thermostat(preset="eco", mode="heat", demand=60, room=19.0, target=21.0, **more):
    return {"preset": preset, "mode": mode, "demande_pct": demand, "temperature": room, "consigne": target,
            "pente": 0.0, "securite": False, **more}


class Pilot:
    """A pilot that looks at the stove again and again, its memory carried from one look to the next."""

    def __init__(self, **ctx):
        self.mem: dict = {}
        self.now = NOW
        self.ctx = {"prise_switch": "switch.prise_du_poele", "couper_prise": True, **ctx}

    def look(self, s, t, after=timedelta(0), house_c=COLD, outlook=None, **ctx):
        self.now += after
        decision, self.mem, _ = pilot.decide(s, t, self.mem, self.now, house_c, outlook=outlook)
        orders, events, status, wake = driver.drive(decision, s, t, self.mem, self.now, {**self.ctx, **ctx})
        self.decision, self.events, self.status, self.wake = decision, events, status, wake
        return orders

    @property
    def run(self) -> dict:
        return self.mem.get("conduite") or {}


def gestures(orders):
    """The orders in short: « allumer », « thermostat:turn_off », « reglage:eco_stop », « notifier:muet »…"""
    out = []
    for o in orders:
        g = o["geste"]
        out.append(f"thermostat:{o['service']}" if g == "thermostat" else f"reglage:{o['role']}" if g == "reglage"
                   else f"notifier:{o['sujet']}" if g == "notifier" else f"effacer:{o['sujet']}" if g == "effacer"
                   else g)
    return out


def boosted(p: Pilot, s=None, house_c=COLD, **t):
    """The thermostat seen in eco, then stepped up to boost a minute later."""
    s = s or stove()
    p.look(s, thermostat("eco", **t), house_c=house_c)
    return p.look(s, thermostat("boost", **t), timedelta(minutes=1), house_c=house_c)


class Start(unittest.TestCase):
    def test_the_settings_then_the_order_to_light_then_it_checks(self):
        p = Pilot()
        orders = boosted(p)
        self.assertEqual(p.decision["action"], "demarrer")
        # Only the settings that changed; the order to light 2 s later.
        self.assertEqual(gestures(orders), ["reglage:eco_stop", "reglage:ventilation"])
        self.assertEqual(p.wake, 2.0)
        self.assertEqual(p.status["texte"], "Hestia prépare l’allumage.")
        orders = p.look(stove(), thermostat("boost"), timedelta(seconds=2))
        self.assertEqual(gestures(orders), ["allumer"])
        self.assertEqual(p.run["demarrages"], 1)
        self.assertEqual(p.events[0]["texte"], "Hestia allume le poêle (le thermostat est passé en boost).")
        self.assertTrue(p.events[0]["envoye"])
        self.assertEqual(p.wake, 180.0)
        # The stove takes it: done, nothing more.
        orders = p.look(stove("allumage", 2, allume=True), thermostat("boost"), timedelta(seconds=40))
        self.assertEqual(orders, [])
        self.assertEqual(p.run["allumage"]["fin"], "ok")
        self.assertIsNone(p.status["sequence"])

    def test_the_ventilation_waits_when_few_orders_are_left(self):
        p = Pilot()
        orders = boosted(p, stove(ecritures=19))       # 25 - 19 = 6 left: the ventilation keeps them
        self.assertEqual(gestures(orders), ["reglage:eco_stop"])

    def test_not_taken_the_integration_is_reloaded_then_the_stove_said_unreachable(self):
        p = Pilot()
        boosted(p)
        p.look(stove(), thermostat("boost"), timedelta(seconds=2))
        orders = p.look(stove(), thermostat("boost"), timedelta(minutes=3))
        self.assertEqual(gestures(orders), ["recharger"])
        self.assertEqual(p.wake, 20.0)
        orders = p.look(stove(), thermostat("boost"), timedelta(seconds=20))
        self.assertEqual(gestures(orders), ["allumer"])
        self.assertEqual(p.run["demarrages"], 1)       # the same start, sent again
        orders = p.look(stove(), thermostat("boost"), timedelta(minutes=3))
        self.assertEqual(gestures(orders), ["notifier:injoignable"])
        self.assertTrue(orders[0]["persistante"])
        self.assertTrue(p.status["injoignable"])
        self.assertEqual(p.status["texte"], "Le dernier ordre d’allumage n’est pas passé.")

    def test_three_starts_a_day_at_most(self):
        p = Pilot()
        for _ in range(3):
            boosted(p)
            p.look(stove(), thermostat("boost"), timedelta(seconds=2))
            p.look(stove("chauffe", 3), thermostat("boost"), timedelta(minutes=1))
            p.look(stove("eteint"), thermostat("eco"), timedelta(minutes=20))
        self.assertEqual(p.run["demarrages"], 3)
        orders = boosted(p)
        self.assertEqual(gestures(orders), ["notifier:refus"])
        self.assertIn("déjà démarré le poêle 3 fois", orders[0]["texte"])
        # The next day, the count starts again.
        p.look(stove(), thermostat("eco"), timedelta(days=1))
        self.assertEqual(p.run["demarrages"], 0)

    def test_a_stove_already_burning_is_not_lit_again(self):
        p = Pilot()
        s = stove("eteint")
        p.look(s, thermostat("eco"))
        # The house's own start in the same moment: the stove lights as the thermostat steps up.
        orders = p.look(stove("allumage", 2), thermostat("boost"), timedelta(minutes=1))
        self.assertNotIn("allumer", gestures(orders))


class Refuse(unittest.TestCase):
    def test_the_fire_pot_full_switches_the_thermostat_off_and_cleaning_switches_it_on(self):
        full = {"a_nettoyer": True, "kg": 16.2, "texte": "Brasier à nettoyer : 16,2 kg brûlés depuis le dernier "
                "nettoyage."}
        p = Pilot()
        s = stove(conso={"brasier": full})
        p.look(s, thermostat("eco"), brasier=full)
        orders = p.look(s, thermostat("boost"), timedelta(minutes=1), brasier=full)
        self.assertEqual(p.decision["action"], "refuser")
        self.assertEqual(gestures(orders), ["thermostat:turn_off", "notifier:nettoyage"])
        self.assertEqual(orders[1]["actions"], ["HESTIA_POELE_NETTOYE"])
        self.assertIn("le brasier est à nettoyer (16,2 kg", orders[1]["texte"])
        self.assertIn("« J’ai nettoyé » le rallumera", orders[1]["texte"])
        self.assertEqual(p.run["verrou"], "brasier")
        # The thermostat off: nothing more is said.
        orders = p.look(s, thermostat("boost", mode="off"), timedelta(minutes=1), brasier=full)
        self.assertEqual(orders, [])
        self.assertIn("brasier à nettoyer", p.status["texte"])
        # « J'ai nettoyé » : hors gel, then on, as the house does.
        orders = p.look(stove(), thermostat("boost", mode="off"), timedelta(minutes=5),
                        reponses={"nettoye": p.now.isoformat()})
        self.assertEqual(gestures(orders), ["effacer:nettoyage", "thermostat:set_preset_mode", "thermostat:turn_on",
                                            "effacer:verrou", "notifier:nettoyage"])
        self.assertEqual(orders[1]["donnees"], {"preset_mode": "frost"})
        self.assertIsNone(p.run["verrou"])

    def test_too_hot_locks_and_the_thermostat_switched_on_by_hand_lifts_it(self):
        p = Pilot()
        orders = boosted(p, room=28.5)
        self.assertEqual(gestures(orders), ["thermostat:turn_off", "notifier:verrou"])
        self.assertEqual(orders[1]["titre"], "Démarrage annulé : pièce trop chaude")
        p.look(stove(), thermostat("boost", mode="off", room=28.5), timedelta(minutes=1))
        orders = p.look(stove(), thermostat("eco", room=22.0), timedelta(minutes=30))
        self.assertEqual(gestures(orders), ["effacer:verrou"])
        self.assertIsNone(p.run["verrou"])

    def test_the_house_warm_enough_is_said_only(self):
        p = Pilot()
        orders = boosted(p, house_c=21.5)
        self.assertEqual(p.decision["action"], "refuser")
        self.assertEqual(gestures(orders), ["notifier:refus"])
        self.assertFalse(orders[0]["persistante"])
        self.assertIsNone(p.run.get("verrou"))
        self.assertFalse(p.events[0]["envoye"])


class MildSeason(unittest.TestCase):
    def ask(self) -> Pilot:
        p = Pilot()
        orders = boosted(p, house_c=MILD, room=ASK_ROOM)
        self.assertEqual(p.decision["action"], "demander")
        self.assertEqual(gestures(orders), ["notifier:saison"])
        self.assertEqual(orders[0]["actions"], ["HESTIA_POELE_OUI", "HESTIA_POELE_NON"])
        self.assertEqual(p.status["question"]["reponses"], ["oui", "non"])
        self.assertEqual(p.status["question"]["reste_min"], 15)
        return p

    def test_yes_starts(self):
        p = self.ask()
        orders = p.look(stove(), thermostat("boost", room=ASK_ROOM), timedelta(minutes=2), house_c=MILD,
                        reponses={"oui": p.now.isoformat()})
        self.assertEqual(gestures(orders), ["effacer:saison", "reglage:eco_stop", "reglage:ventilation"])
        orders = p.look(stove(), thermostat("boost", room=ASK_ROOM), timedelta(seconds=2), house_c=MILD)
        self.assertEqual(gestures(orders), ["allumer"])
        self.assertIn("vous avez dit oui", p.events[0]["texte"])

    def test_no_puts_the_thermostat_back_to_hors_gel(self):
        p = self.ask()
        orders = p.look(stove(), thermostat("boost", room=ASK_ROOM), timedelta(minutes=2), house_c=MILD,
                        reponses={"non": p.now.isoformat()})
        self.assertEqual(gestures(orders), ["effacer:saison", "thermostat:set_preset_mode"])
        self.assertEqual(orders[1]["donnees"], {"preset_mode": "frost"})

    def test_no_answer_keeps_the_boost_and_watches_the_room(self):
        # 1.1.0b8: no longer back to hors gel at once. The boost stays; the stove is lit if the room, carried to the
        # end of the boost, would end too cold.
        p = self.ask()
        orders = p.look(stove(), thermostat("boost", room=ASK_ROOM), timedelta(minutes=15), house_c=MILD)
        self.assertEqual(gestures(orders), ["effacer:saison"])
        self.assertIn("Hestia garde le boost et surveille", p.events[0]["texte"])
        self.assertIsNotNone(p.decision["veille"])
        orders = p.look(stove(), thermostat("boost", room=ASK_ROOM), timedelta(minutes=10), house_c=MILD)
        self.assertEqual(orders, [])
        orders = p.look(stove(), thermostat("boost", room=19.4), timedelta(minutes=10), house_c=MILD)
        self.assertEqual(p.decision["action"], "demarrer")
        self.assertEqual(gestures(orders), ["reglage:eco_stop", "reglage:ventilation"])
        self.assertIn("la pièce du poêle descend trop", " ".join(e["texte"] for e in p.events))
        self.assertIsNone(p.decision["veille"])
        p = self.ask()
        orders = p.look(stove("allumage", 2, reglages=SETTLED), thermostat("boost", room=ASK_ROOM), timedelta(minutes=15), house_c=MILD)
        self.assertEqual(gestures(orders), ["effacer:saison"])

    def test_no_need_is_said_and_the_boost_is_watched(self):
        p = Pilot()
        out = {"heures": [{"time": (NOW + timedelta(hours=h)).isoformat(), "temperature": 15.0} for h in range(6)],
               "dehors_c": 15.0, "fin": NOW + timedelta(hours=1, minutes=30)}
        p.look(stove(), thermostat("eco", room=21.4, target=21.5), house_c=MILD, outlook=out)
        orders = p.look(stove(), thermostat("boost", room=21.4, target=21.5), timedelta(minutes=1), house_c=MILD,
                        outlook=out)
        self.assertEqual((p.decision["action"], p.decision["titre"]), ("refuser", "Pas besoin du poêle"))
        self.assertEqual(gestures(orders), ["notifier:refus"])
        self.assertEqual(orders[0]["titre"], "Pas besoin du poêle")
        self.assertIn("pas besoin du poêle : la pièce du poêle est à 21,4", orders[0]["texte"])
        self.assertIn("à 23 h 10 sans le poêle", orders[0]["texte"])
        # Nothing is locked, the thermostat stays in boost, and the room is watched.
        self.assertIsNone(p.run.get("verrou"))
        orders = p.look(stove(), thermostat("boost", room=21.3, target=21.5), timedelta(minutes=12), house_c=MILD,
                        outlook=out)
        self.assertEqual(orders, [])
        self.assertEqual(p.decision["veille"], {"fin": out["fin"].isoformat()})
        # Too close to the end of the boost: no more start from the watch.
        orders = p.look(stove(), thermostat("boost", room=19.0, target=21.5), timedelta(minutes=50), house_c=MILD,
                        outlook=out)
        self.assertEqual(orders, [])

    def test_clearly_needed_lights_without_asking(self):
        p = Pilot()
        orders = boosted(p, house_c=MILD, room=19.0, target=21.5)
        self.assertEqual(p.decision["action"], "demarrer")
        self.assertIn("sans demander", p.decision["texte"])
        self.assertEqual(gestures(orders), ["reglage:eco_stop", "reglage:ventilation"])

    def test_the_thermostat_leaving_boost_is_a_no_without_order(self):
        p = self.ask()
        orders = p.look(stove(), thermostat("eco", room=ASK_ROOM), timedelta(minutes=3), house_c=MILD)
        self.assertEqual(gestures(orders), ["effacer:saison"])


class Stop(unittest.TestCase):
    def burning(self, **ctx) -> Pilot:
        p = Pilot(**ctx)
        p.look(stove("chauffe", 3, **HOT), thermostat("boost"))
        return p

    def test_the_stop_passes_over_the_cap_and_says_so(self):
        # 1.2.0b10 (Frank, 29 November: « déborder exceptionnellement pour éteindre le poêle, mais il faut l'indiquer »).
        p = self.burning()
        orders = p.look(stove("chauffe", 3, ecritures=25, **HOT), thermostat("frost"), timedelta(minutes=1))
        self.assertEqual(gestures(orders), ["eteindre", "notifier:plafond"])
        self.assertIn("Hestia éteint le poêle au-delà du plafond : les 25 ordres du jour étaient déjà passés.",
                      p.events[-1]["texte"])

    def test_hors_gel_stops_the_stove_and_checks_25_minutes_later(self):
        p = self.burning()
        orders = p.look(stove("chauffe", 3, **HOT), thermostat("frost"), timedelta(minutes=1))
        self.assertEqual(p.decision["action"], "arreter")
        self.assertEqual(gestures(orders), ["eteindre"])
        self.assertEqual(p.wake, 45.0)
        # 1.4.2 (Frank, 28 December): through Bluetooth the stove shows the order taken 20 to 24 s later: no second
        # order meanwhile.
        self.assertEqual(p.look(stove("chauffe", 3, **HOT), thermostat("frost"), timedelta(seconds=24)), [])
        orders = p.look(stove("extinction", **HOT), thermostat("frost"), timedelta(seconds=21))
        self.assertEqual(orders, [])
        self.assertEqual(p.run["arret"]["phase"], "verif")
        self.assertIn("vérification à 22 h 06", p.status["texte"])
        orders = p.look(stove("eteint", fumees=55.0, prise_w=4.0), thermostat("frost"), timedelta(minutes=25))
        self.assertEqual(orders, [])
        self.assertEqual(p.run["arret"]["fin"], "ok")
        self.assertIn("Arrêt vérifié : il est éteint.", p.events[0]["texte"])

    def test_three_orders_then_again_then_the_plug(self):
        p = self.burning()
        hot = stove("chauffe", 3, **HOT)
        sent = [gestures(p.look(hot, thermostat("frost"), timedelta(minutes=1)))]
        sent += [gestures(p.look(hot, thermostat("frost"), timedelta(seconds=45))) for _ in range(3)]
        self.assertEqual(sent, [["eteindre"], ["eteindre"], ["eteindre"], ["notifier:arret"]])
        orders = p.look(hot, thermostat("frost"), timedelta(minutes=25))
        self.assertEqual(gestures(orders), ["notifier:arret", "eteindre"])
        orders = p.look(hot, thermostat("frost"), timedelta(seconds=30))
        self.assertEqual(gestures(orders), ["notifier:alerte"])
        self.assertEqual(orders[0]["actions"], ["HESTIA_POELE_COUPER", "HESTIA_POELE_IGNORER"])
        self.assertEqual(p.status["question"]["reponses"], ["couper", "ignorer"])
        orders = p.look(hot, thermostat("frost"), timedelta(minutes=5))
        self.assertEqual(gestures(orders), ["prise", "notifier:alerte"])
        self.assertEqual(orders[0]["on"], False)
        self.assertEqual(p.run["arret"]["fin"], "prise")

    def test_the_plug_is_not_cut_without_an_answer_when_reglages_say_so(self):
        p = self.burning(couper_prise=False)
        hot = stove("chauffe", 3, **HOT)
        p.look(hot, thermostat("frost"), timedelta(minutes=1))
        for _ in range(3):
            p.look(hot, thermostat("frost"), timedelta(seconds=45))
        p.look(hot, thermostat("frost"), timedelta(minutes=25))
        orders = p.look(hot, thermostat("frost"), timedelta(seconds=30))
        self.assertIn("Hestia ne fait rien", orders[0]["texte"])
        orders = p.look(hot, thermostat("frost"), timedelta(minutes=5))
        self.assertEqual(orders, [])
        # « Ignorer » or « Couper » still work, answered in time.
        p = self.burning(couper_prise=False)
        p.look(hot, thermostat("frost"), timedelta(minutes=1))
        for _ in range(3):
            p.look(hot, thermostat("frost"), timedelta(seconds=45))
        p.look(hot, thermostat("frost"), timedelta(minutes=25))
        p.look(hot, thermostat("frost"), timedelta(seconds=30))
        orders = p.look(hot, thermostat("frost"), timedelta(minutes=1), reponses={"couper": p.now.isoformat()})
        self.assertEqual(gestures(orders), ["prise", "notifier:alerte"])

    def test_the_stop_waits_for_the_stove_to_say_its_state(self):
        p = self.burning()
        orders = p.look(stove("inconnu", **HOT), thermostat("frost"), timedelta(minutes=1))
        self.assertEqual(orders, [])
        self.assertEqual(p.wake, 120.0)
        orders = p.look(stove("inconnu", **HOT), thermostat("frost"), timedelta(minutes=2))
        self.assertEqual(gestures(orders), ["eteindre"])

    def test_the_house_warm_enough_never_stops_a_burning_stove(self):
        # 1.2.0b5: no hors gel, no stop, however long the house stays at its set point.
        p = Pilot()
        hot = stove("chauffe", 3, **HOT)
        p.look(hot, thermostat("boost"), house_c=21.5)
        orders = p.look(hot, thermostat("boost"), timedelta(minutes=2), house_c=21.5)
        orders += p.look(hot, thermostat("boost"), timedelta(hours=2), house_c=22.0)
        self.assertNotIn("eteindre", gestures(orders))
        self.assertNotIn("thermostat:set_preset_mode", gestures(orders))

    def test_a_stop_given_up_when_the_thermostat_asks_again(self):
        p = self.burning()
        hot = stove("chauffe", 3, **HOT)
        self.assertEqual(gestures(p.look(hot, thermostat("frost"), timedelta(minutes=1))), ["eteindre"])
        orders = p.look(hot, thermostat("boost"), timedelta(seconds=10))
        self.assertEqual(orders, [])
        self.assertEqual(p.run["arret"]["fin"], "annule")


class LightingFirst(unittest.TestCase):
    """1.2.0b24 (Frank, 3 December): a boost too short is not worth a start, and hors gel during the lighting waits
    for the flame before the stop."""

    def test_a_boost_ending_within_45_minutes_does_not_light(self):
        p = Pilot()
        p.look(stove(), thermostat("eco"))
        orders = p.look(stove(), thermostat("boost"), timedelta(minutes=1), outlook={"fin": NOW + timedelta(minutes=31)})
        self.assertEqual(p.decision["action"], "refuser")
        self.assertIn("il finit à 22 h 11, dans moins de 45 minutes", p.decision["texte"])
        self.assertNotIn("allumer", gestures(orders))
        p = Pilot()
        p.look(stove(), thermostat("eco"))
        p.look(stove(), thermostat("boost"), timedelta(minutes=1), outlook={"fin": NOW + timedelta(hours=1)})
        self.assertEqual(p.decision["action"], "demarrer")

    def test_hors_gel_while_it_lights_waits_for_the_flame(self):
        p = Pilot()
        boosted(p)
        p.look(stove(), thermostat("boost"), timedelta(seconds=2))
        lit_at = p.now + timedelta(seconds=40)
        lighting = stove("allumage", 2, allume=True, depuis=lit_at.isoformat())
        p.look(lighting, thermostat("boost"), timedelta(seconds=40))
        orders = p.look(lighting, thermostat("frost", demand=0), timedelta(minutes=5))
        self.assertEqual((p.decision["action"], p.decision["titre"]), ("attendre", "Arrêt après l’allumage"))
        self.assertIn("puis arrête le poêle", p.decision["texte"])
        self.assertEqual(orders, [], "neither the stop nor the boost of a stove lit by hand")
        # The flame takes: the stop at once.
        orders = p.look(stove("chauffe", 2, allume=True, **HOT), thermostat("frost", demand=0), timedelta(minutes=8))
        self.assertEqual(gestures(orders), ["eteindre"])

    def test_the_wait_ends_after_30_minutes_and_never_holds_a_switch_off(self):
        p = Pilot()
        boosted(p)
        p.look(stove(), thermostat("boost"), timedelta(seconds=2))
        lighting = stove("allumage", 2, allume=True, depuis=(p.now + timedelta(seconds=40)).isoformat())
        p.look(lighting, thermostat("boost"), timedelta(seconds=40))
        p.look(lighting, thermostat("frost", demand=0), timedelta(minutes=2))
        self.assertEqual(p.decision["action"], "attendre")
        orders = p.look(lighting, thermostat("frost", demand=0), timedelta(minutes=29))
        self.assertEqual(gestures(orders), ["eteindre"])
        # A thermostat switched off is not hors gel: no wait.
        p = Pilot()
        boosted(p)
        p.look(stove(), thermostat("boost"), timedelta(seconds=2))
        lighting = stove("allumage", 2, allume=True, depuis=(p.now + timedelta(seconds=40)).isoformat())
        p.look(lighting, thermostat("boost"), timedelta(seconds=40))
        p.look(lighting, thermostat("boost", mode="off"), timedelta(minutes=2))
        p.look(lighting, thermostat("boost", mode="off"), timedelta(seconds=40))
        self.assertEqual(p.decision["action"], "arreter")


class ByHand(unittest.TestCase):
    """1.0.0b5: the stove lit by hand (on the stove, its app, the card's « Allumer ») while its thermostat is in hors
    gel. On 24 November 2026 Hestia stopped such a stove at once; now it puts the thermostat in boost and drives."""

    def test_the_thermostat_goes_to_boost_and_hestia_drives_from_there(self):
        p = Pilot()
        frost = thermostat("frost", demand=0, target=14.0)
        p.look(stove(), frost, house_c=20.2)
        orders = p.look(stove("allumage", 3, **HOT), frost, timedelta(hours=2), house_c=20.2)
        # With it (1.0.1b4), the settings Hestia sends before its own starts, here the ÉCO Stop.
        self.assertEqual(gestures(orders), ["thermostat:set_preset_mode", "reglage:eco_stop"])
        self.assertEqual(orders[0]["donnees"], {"preset_mode": "boost"})
        self.assertEqual([e["texte"] for e in p.events if e["qui"] == "hestia"],
                         ["Le poêle a été allumé sans Hestia : Hestia passe le thermostat du poêle en boost pour le "
                          "conduire.", "Hestia règle le poêle allumé sans elle : ECO Stop."])
        # Once for this lighting, and its thermostat in boost is not a start (no order to light).
        self.assertEqual(p.look(stove("allumage", 3, **HOT), frost, timedelta(seconds=10), house_c=20.2), [])
        boost = thermostat("boost", demand=50, target=21.0)
        orders = p.look(stove("chauffe", 3, **HOT), boost, timedelta(seconds=30), house_c=20.2)
        self.assertNotIn("allumer", gestures(orders))
        self.assertNotIn("eteindre", gestures(orders))
        # Then hors gel, by the planning or by hand: the stop, with its checks.
        orders = p.look(stove("chauffe", 3, **HOT), frost, timedelta(minutes=30), house_c=20.2)
        self.assertEqual(gestures(orders), ["eteindre"])
        # Off and checked: the next lighting by hand is put in boost again.
        p.look(stove("extinction", **HOT), frost, timedelta(seconds=45), house_c=20.2)
        p.look(stove("eteint", fumees=40.0, prise_w=3.0), frost, timedelta(minutes=25), house_c=20.2)
        self.assertEqual(p.run["arret"]["fin"], "ok")
        orders = p.look(stove("allumage", 3, **HOT), frost, timedelta(hours=1), house_c=20.2)
        self.assertEqual(gestures(orders), ["thermostat:set_preset_mode", "reglage:eco_stop"])

    def test_its_own_set_point_once_for_each_burn_never_the_fan(self):
        # 1.0.1b4: on 26 November a stove lit by hand kept the 25 °C set in it, Réglages wanting 28 °C, and held
        # itself back at flame 1 within the hour. Hestia now sends what it sends before its own starts, but the fan.
        wrong = [{**SETTINGS[0], "nom": "Consigne interne à 28 °C", "a_changer": True}, *SETTINGS[1:]]
        p = Pilot()
        boost = thermostat("boost", demand=50)
        p.look(stove(reglages=wrong), boost)
        orders = p.look(stove("allumage", 1, reglages=wrong), boost, timedelta(hours=1))
        self.assertEqual(gestures(orders), ["reglage:thermostat", "reglage:eco_stop"])
        self.assertIn("Hestia règle le poêle allumé sans elle : Consigne interne à 28 °C, ECO Stop.",
                      [e["texte"] for e in p.events])
        # Once for this burn, even while the stove still shows its old values.
        self.assertEqual(p.look(stove("chauffe", 3, reglages=wrong, **HOT), boost, timedelta(minutes=5)), [])
        # Set as Réglages want it: nothing.
        p = Pilot()
        p.look(stove(reglages=SETTLED), boost)
        self.assertEqual(p.look(stove("chauffe", 3, reglages=SETTLED), boost, timedelta(hours=1)), [])

    def test_not_in_the_first_minutes_after_a_restart_nor_while_hestia_stops_it(self):
        p = Pilot(ha_depuis=NOW.isoformat())
        burning = stove("chauffe", 3, **HOT)
        self.assertEqual(p.look(burning, thermostat("boost")), [])
        self.assertEqual(gestures(p.look(burning, thermostat("boost"), timedelta(minutes=3))), ["reglage:eco_stop"])
        # Hestia stopping it (hors gel): no settings for a stove on its way out.
        p = Pilot()
        p.look(stove("chauffe", 3, reglages=SETTLED, **HOT), thermostat("boost"))
        orders = p.look(burning, thermostat("frost"), timedelta(minutes=1))
        self.assertNotIn("reglage:eco_stop", gestures(orders))

    def test_a_stove_hestia_lit_itself_is_not_set_twice(self):
        p = Pilot()
        self.assertEqual(gestures(boosted(p)), ["reglage:eco_stop", "reglage:ventilation"])
        p.look(stove(), thermostat("boost"), timedelta(seconds=3))
        orders = p.look(stove("allumage", 1), thermostat("boost"), timedelta(minutes=1))
        orders += p.look(stove("chauffe", 3, **HOT), thermostat("boost"), timedelta(minutes=20))
        self.assertNotIn("reglage:eco_stop", gestures(orders))

    def test_not_while_hestia_stops_it_nor_with_its_thermostat_off(self):
        # Hestia's own stop on hors gel: never undone by a boost.
        p = Pilot()
        p.look(stove("chauffe", 3, **HOT), thermostat("boost"))
        orders = p.look(stove("chauffe", 3, **HOT), thermostat("frost"), timedelta(minutes=1))
        orders += p.look(stove("chauffe", 3, **HOT), thermostat("frost"), timedelta(seconds=45))
        self.assertNotIn("thermostat:set_preset_mode", gestures(orders))
        # The thermostat off (a lock, or by hand): no boost either.
        p = Pilot()
        p.look(stove(), thermostat("frost", mode="off"))
        orders = p.look(stove("allumage", 3), thermostat("frost", mode="off"), timedelta(hours=1))
        self.assertNotIn("thermostat:set_preset_mode", gestures(orders))

    def test_the_simulator_says_it_and_sends_nothing(self):
        p = Pilot(blanc=True)
        frost = thermostat("frost", demand=0, target=14.0)
        p.look(stove(), frost, house_c=20.2)
        self.assertEqual(p.look(stove("allumage", 3, **HOT), frost, timedelta(hours=2), house_c=20.2), [])
        said = [(e["qui"], e["texte"]) for e in p.events]
        self.assertIn(("hestia", "Le poêle a été allumé sans Hestia : Hestia passerait le thermostat du poêle en boost "
                                 "pour le conduire."), said)
        self.assertIn(("hestia", "Hestia réglerait le poêle allumé sans elle : ECO Stop."), said)


def safe(p: "Pilot", after=timedelta(0), piece_min=5, dehors_min=61, **more):
    """The stove's thermostat in Versatile Thermostat's safety at the pilot's next look, `after` from now: its room
    probe last spoke `piece_min` minutes before that look, its outdoor one `dehors_min` minutes before the first look."""
    return thermostat("boost", mode="off", demand=0, securite=True, securite_delai_min=60,
                      sonde_piece_a=(p.now + after - timedelta(minutes=piece_min)).isoformat(),
                      sonde_dehors_a=(NOW - timedelta(minutes=dehors_min)).isoformat(), **more)


class ThermostatSafety(unittest.TestCase):
    """1.0.0b7: the stove's thermostat in its own safety. On 25 November 2026 the outdoor station stood still for an
    hour, Versatile Thermostat switched itself off, and Hestia stopped the stove 30 seconds later."""

    def test_the_outdoor_probe_alone_is_not_a_stop_and_said_once(self):
        p = Pilot()
        boost = thermostat("boost", demand=100, target=21.5)
        p.look(stove("chauffe", 5, **HOT), boost)
        orders = p.look(stove("chauffe", 5, **HOT), safe(p), timedelta(minutes=1))
        self.assertIn("Le thermostat du poêle est en sécurité : la sonde dehors ne donne plus de nouvelles. La pièce "
                      "reste surveillée : Hestia garde le poêle au plus bas et attend son retour.",
                      [e["texte"] for e in p.events])
        orders += p.look(stove("chauffe", 5, **HOT), safe(p), timedelta(seconds=40))
        orders += p.look(stove("chauffe", 1, **HOT), safe(p), timedelta(minutes=4))
        self.assertEqual(gestures(orders), [])
        self.assertFalse([e for e in p.events if e["qui"] == "hestia"])      # said once
        # Back on, in boost: said, and nothing sent (no start, no stop).
        orders = p.look(stove("chauffe", 1, **HOT), boost, timedelta(minutes=1))
        self.assertEqual(gestures(orders), [])
        self.assertIn("Le thermostat du poêle est sorti de sa sécurité.", [e["texte"] for e in p.events])
        self.assertIsNone(p.run.get("securite"))

    def test_the_rooms_probe_stops_the_stove(self):
        p = Pilot()
        p.look(stove("chauffe", 3, **HOT), thermostat("boost"))
        p.look(stove("chauffe", 3, **HOT), safe(p, piece_min=61, dehors_min=3), timedelta(minutes=1))
        self.assertIn("Le thermostat du poêle est en sécurité : la sonde de la pièce ne donne plus de nouvelles. "
                      "Hestia arrête le poêle.", [e["texte"] for e in p.events])
        orders = p.look(stove("chauffe", 3, **HOT), safe(p, piece_min=62, dehors_min=3), timedelta(seconds=40))
        self.assertEqual(gestures(orders), ["eteindre"])

    def test_two_hours_of_outdoor_safety_stop_the_stove(self):
        p = Pilot()
        p.look(stove("chauffe", 2, **HOT), thermostat("boost"))
        p.look(stove("chauffe", 1, **HOT), safe(p), timedelta(minutes=1))
        later, last = timedelta(minutes=118), timedelta(minutes=2)
        self.assertEqual(p.look(stove("chauffe", 1, **HOT), safe(p, later), later), [])
        orders = p.look(stove("chauffe", 1, **HOT), safe(p, last), last)
        self.assertEqual(gestures(orders), ["eteindre"])
        self.assertIn("Le thermostat est en sécurité depuis 2 h", p.decision["texte"])


class Safety(unittest.TestCase):
    def test_an_alarm_that_lasts_switches_the_thermostat_off_then_stops(self):
        p = Pilot()
        alarm = stove("chauffe", 3, alarme=True, alarme_texte="Dépression",
                      alarme_depuis=(NOW - timedelta(minutes=3)).isoformat(), **HOT)
        orders = p.look(alarm, thermostat("boost"))
        self.assertEqual(p.decision["action"], "couper")
        self.assertEqual(gestures(orders), ["thermostat:turn_off", "notifier:alarme", "eteindre"])
        self.assertEqual(orders[1]["texte"], "Le poêle est en alarme (Dépression) depuis 2 minutes. Hestia a éteint "
                         "son thermostat et arrête le poêle. Pour le relancer : réglez la cause, puis « Lever la "
                         "sécurité » sur la carte du poêle.")
        self.assertTrue(orders[1]["persistante"])
        # 1.2.0b31: the cut is a lock, said by the status (the card, the stove's sentence).
        self.assertEqual(p.status["verrou"], "alarme")
        # Not again at the next look.
        orders = p.look(alarm, thermostat("boost", mode="off"), timedelta(seconds=45))
        self.assertEqual(gestures(orders), ["eteindre"])
        self.assertEqual(p.status["verrou"], "alarme")

    def test_a_cut_s_lock_is_lifted_by_the_thermostat_on_again(self):
        """1.2.0b31 (Frank, 15 December: A02, the tank empty): the alarm acknowledged on the stove, « Lever la
        sécurité » switches the thermostat on again, in boost: the lock goes, and Hestia lights the stove."""
        p = Pilot()
        alarm = stove("chauffe", 3, alarme=True, alarme_texte="A02",
                      alarme_depuis=(NOW - timedelta(minutes=3)).isoformat(), **HOT)
        p.look(alarm, thermostat("boost"))
        p.look(stove("eteint", alarme=True, alarme_texte="A02"), thermostat("boost", mode="off"), timedelta(minutes=5))
        self.assertEqual(p.status["verrou"], "alarme")
        orders = p.look(stove("eteint"), thermostat("boost"), timedelta(hours=6))
        self.assertIsNone(p.status["verrou"])
        self.assertIn("effacer:verrou", gestures(orders), gestures(orders))
        self.assertEqual(p.decision["action"], "demarrer")

    def test_a_silent_stove_is_said_once_with_its_plug(self):
        p = Pilot()
        silent = stove("inconnu", prise_w=240.0, depuis=(NOW - timedelta(minutes=16)).isoformat())
        orders = p.look(silent, thermostat("boost"))
        self.assertEqual(gestures(orders), ["notifier:muet"])
        self.assertIn("Sa prise tire 240 W", orders[0]["texte"])
        self.assertEqual(orders[0]["actions"], ["HESTIA_POELE_COUPER"])
        self.assertEqual(p.look(silent, thermostat("boost"), timedelta(minutes=1)), [])
        # The person chose to cut the plug.
        orders = p.look(silent, thermostat("boost"), timedelta(minutes=1), reponses={"couper": p.now.isoformat()})
        self.assertEqual(gestures(orders), ["prise"])
        # Back: the notice goes.
        orders = p.look(stove("chauffe", 3, reglages=SETTLED), thermostat("boost"), timedelta(minutes=1))
        self.assertEqual(gestures(orders), ["effacer:muet"])

    def test_the_fire_pot_full_while_it_burns_is_said_once(self):
        full = {"a_nettoyer": True, "kg": 15.1, "texte": "Brasier à nettoyer."}
        p = Pilot()
        orders = p.look(stove("chauffe", 3, reglages=SETTLED), thermostat("boost"), brasier=full)
        self.assertEqual(gestures(orders), ["notifier:nettoyage"])
        self.assertEqual(p.look(stove("chauffe", 3, reglages=SETTLED), thermostat("boost"), timedelta(minutes=1),
                                brasier=full), [])


class Restart(unittest.TestCase):
    def test_a_stove_burning_with_its_thermostat_off_gets_it_back_in_boost(self):
        p = Pilot(ha_depuis=NOW.isoformat())
        burning = stove("chauffe", 3, reglages=SETTLED)
        self.assertEqual(p.look(burning, thermostat("boost", mode="off")), [])
        self.assertEqual(p.wake, 180.0)
        orders = p.look(burning, thermostat("boost", mode="off"), timedelta(minutes=3))
        self.assertEqual(gestures(orders), ["thermostat:set_hvac_mode", "thermostat:set_preset_mode",
                                            "notifier:reprise"])
        self.assertEqual([o.get("donnees") for o in orders[:2]], [{"hvac_mode": "heat"}, {"preset_mode": "boost"}])
        # Once only; and its thermostat back on is not a start.
        orders = p.look(burning, thermostat("boost"), timedelta(minutes=1))
        self.assertEqual(orders, [])
        self.assertNotIn("allumer", gestures(orders))

    def test_the_thermostat_restored_while_the_cloud_is_behind_stops_nothing(self):
        # 1.2.0b9 (Frank, 29 November, 19 h 42): Versatile Thermostat loads the thermostat off without a preset, then
        # restores its boost; the stove's cloud answers a few seconds later, still burning. Hestia locked the
        # thermostat and stopped the stove; now nothing at all.
        p = Pilot()
        burning = stove("chauffe", 3, reglages=SETTLED, **HOT)
        p.look(burning, thermostat("boost"))
        p.ctx["ha_depuis"] = (p.now + timedelta(minutes=1)).isoformat()
        orders = p.look(stove("inconnu"), thermostat(None, mode="off"), timedelta(minutes=1))
        orders += p.look(stove("inconnu"), thermostat("boost"), timedelta(seconds=1))
        orders += p.look(burning, thermostat("boost"), timedelta(seconds=5))
        orders += p.look(burning, thermostat("boost"), timedelta(minutes=2))
        self.assertNotIn("thermostat:turn_off", gestures(orders))
        self.assertNotIn("eteindre", gestures(orders))
        self.assertIsNone(p.run.get("verrou"))

    def test_the_stove_off_after_a_restart_is_left_alone(self):
        p = Pilot(ha_depuis=NOW.isoformat())
        orders = p.look(stove(), thermostat("boost", mode="off"), timedelta(minutes=4))
        self.assertEqual(orders, [])

    def test_only_the_day_count_and_the_lock_go_through_a_restart(self):
        p = Pilot()
        boosted(p, room=28.5)
        kept = driver.kept(p.run)
        self.assertEqual(set(kept), {"jour", "demarrages", "verrou"})
        self.assertEqual(kept["verrou"], "surchauffe")


class Fan(unittest.TestCase):
    """1.0, Réglages « Ventilation »: AUTO before each start (the default), or « flamme + 1 »."""
    LEVELS = {"ventilation_niveaux": ["1", "2", "3", "4", "5"]}

    def fans(self, orders):
        return [o["valeur"] for o in orders if o["geste"] == "ventilation"]

    def test_flame_plus_one_sets_nothing_before_a_start(self):
        p = Pilot(ventilation="flamme")
        self.assertEqual(gestures(boosted(p, stove(**self.LEVELS))), ["reglage:eco_stop"])

    def test_lowest_while_the_smoke_is_cold_then_the_flame_plus_one(self):
        p = Pilot(ventilation="flamme")
        boost = thermostat("boost")
        p.look(stove(**self.LEVELS), thermostat("eco"))
        # Lighting, the fan in AUTO: at its lowest.
        orders = p.look(stove("allumage", ventilation="AUTO", **self.LEVELS), boost, timedelta(minutes=1))
        self.assertEqual(self.fans(orders), ["1"])
        self.assertIn("Hestia met la ventilation à 1 : au plus bas tant que les fumées sont sous 110 °C.",
                      [e["texte"] for e in p.events])
        # Burning, the smoke at 150 °C, flame 3: 4, but not within 10 minutes of the last order.
        hot = stove("chauffe", 3, ventilation="1", **HOT, **self.LEVELS)
        self.assertEqual(self.fans(p.look(hot, boost, timedelta(minutes=4))), [])
        self.assertEqual(p.wake, 360.0)
        self.assertEqual(self.fans(p.look(hot, boost, timedelta(minutes=6))), ["4"])
        # Flame 5: 5 at most; the smoke cooling under 110 °C later does not bring it down to the lowest.
        top = stove("chauffe", 5, ventilation="4", **HOT, **self.LEVELS)
        self.assertEqual(self.fans(p.look(top, boost, timedelta(minutes=10))), ["5"])
        cooler = stove("chauffe", 1, ventilation="5", fumees=95.0, prise_w=120.0, **self.LEVELS)
        self.assertEqual(self.fans(p.look(cooler, boost, timedelta(minutes=10))), ["2"])
        # Stopped: nothing more, and the next burn starts at the lowest again.
        p.look(stove("extinction", ventilation="2", **self.LEVELS), boost, timedelta(minutes=10))
        self.assertIsNone(p.run.get("ventilation"))

    def test_one_step_more_while_the_house_asks_for_heat(self):
        # 1.2.0b3: the stove's room warm, the other rooms cold: flame 3 + 1 + 1 pushes the heat to them.
        p = Pilot(ventilation="flamme")
        boost = thermostat("boost")
        p.look(stove(**self.LEVELS), thermostat("eco"))
        p.look(stove("allumage", ventilation="AUTO", **self.LEVELS), boost, timedelta(minutes=1))
        pushed = stove("chauffe", 3, ventilation="1", pilote={"pour_maison": {"ecart": 2.5, "pousse": True}}, **HOT,
                       **self.LEVELS)
        self.assertEqual(self.fans(p.look(pushed, boost, timedelta(minutes=11))), ["5"])
        self.assertIn("Hestia met la ventilation à 5 : flamme 3 + 1 + 1 pour pousser la chaleur vers les autres pièces.",
                      [e["texte"] for e in p.events])

    def test_the_fan_already_right_or_few_orders_left_nothing_is_sent(self):
        p = Pilot(ventilation="flamme")
        boost = thermostat("boost")
        p.look(stove(**self.LEVELS), thermostat("eco"))
        self.assertEqual(self.fans(p.look(stove("allumage", ventilation="1", **self.LEVELS), boost,
                                          timedelta(minutes=1))), [])
        few = stove("chauffe", 3, ventilation="1", ecritures=25, **HOT, **self.LEVELS)   # none left
        self.assertEqual(self.fans(p.look(few, boost, timedelta(minutes=20))), [])

    def test_the_fan_follows_a_flame_moved_near_the_end_of_the_orders(self):
        # 1.2.0b10 (Frank, 29 November: flame 3, fan 5, « il faut que la ventilation suive la flamme »): the fan follows
        # the flame up to the stove's cap (6 left, then the very last one).
        p = Pilot(ventilation="flamme")
        boost = thermostat("boost")
        p.look(stove(**self.LEVELS), thermostat("eco"))
        p.look(stove("allumage", ventilation="1", **self.LEVELS), boost, timedelta(minutes=1))
        late = stove("chauffe", 3, ventilation="5", ecritures=19, **HOT, **self.LEVELS)   # 6 left
        self.assertEqual(self.fans(p.look(late, boost, timedelta(minutes=20))), ["4"])
        last = stove("chauffe", 2, ventilation="4", ecritures=24, **HOT, **self.LEVELS)   # the last one
        self.assertEqual(self.fans(p.look(last, boost, timedelta(minutes=40))), ["3"])

    def test_the_flame_set_counts_not_a_dip_of_the_real_one(self):
        # 1.0.0b6: on 24 November the real flame showed 1 a moment while 2 was set, and the fan went to 2, then back to
        # 3 ten minutes later: two orders for nothing.
        p = Pilot(ventilation="flamme")
        boost = thermostat("boost")
        p.look(stove(**self.LEVELS), thermostat("eco"))
        dip = {**stove("chauffe", 2, ventilation="3", **HOT, **self.LEVELS), "flamme": 1}
        self.assertEqual(self.fans(p.look(dip, boost, timedelta(minutes=30))), [])

    def test_a_stove_holding_back_by_itself_gets_the_fan_of_its_real_flame(self):
        # 1.0.1b4: on 26 November the stove's own probe reached the 25 °C set in it; it burnt at flame 1 for as long as
        # it stayed there, set at 5, with the fan at 5.
        p = Pilot(ventilation="flamme")
        boost = thermostat("boost")
        p.look(stove(**self.LEVELS), thermostat("eco"))
        held = {**stove("chauffe", 5, ventilation="5", air=24.5, consigne_poele=25.0, reglages=SETTLED, **HOT,
                        **self.LEVELS), "flamme": 1}
        self.assertEqual(self.fans(p.look(held, boost, timedelta(minutes=30))), ["2"])
        self.assertIn("Hestia met la ventilation à 2 : flamme 1 + 1, le poêle se bride lui-même.",
                      [e["texte"] for e in p.events])
        # Its probe down again, its flame back: the fan follows, ten minutes after its last order at the earliest.
        back = stove("chauffe", 5, ventilation="2", air=23.5, consigne_poele=25.0, reglages=SETTLED, **HOT,
                     **self.LEVELS)
        self.assertEqual(self.fans(p.look(back, boost, timedelta(minutes=5))), [])
        self.assertEqual(self.fans(p.look(back, boost, timedelta(minutes=5))), ["5"])
        # A flame still climbing, its probe far under: the flame set counts.
        p = Pilot(ventilation="flamme")
        p.look(stove(**self.LEVELS), thermostat("eco"))
        climbing = {**stove("chauffe", 5, ventilation="5", air=19.0, consigne_poele=25.0, reglages=SETTLED, **HOT,
                             **self.LEVELS), "flamme": 3}
        self.assertEqual(self.fans(p.look(climbing, boost, timedelta(minutes=30))), [])

    def test_auto_or_a_fan_without_levels_is_left_alone(self):
        for ctx, more in (({}, self.LEVELS), ({"ventilation": "flamme"}, {})):
            p = Pilot(**ctx)
            p.look(stove(), thermostat("eco"))
            orders = p.look(stove("chauffe", 3, ventilation="AUTO", **HOT, **more), thermostat("boost"),
                            timedelta(minutes=1))
            self.assertEqual(self.fans(orders), [])


class Simulator(unittest.TestCase):
    """1.0: the same sequences « à blanc » in « Conseil » and « Flamme »: nothing sent, the journal in the conditional,
    and a line of the house when it does not follow."""

    def said(self, p):
        return [(e["qui"], e["texte"], e["accord"]) for e in p.events]

    def test_a_start_rehearsed_and_the_house_does_not_light_it(self):
        p = Pilot(blanc=True)
        everything = boosted(p)
        self.assertIn(("hestia", "Hestia réglerait d’abord : ECO Stop, Ventilation en AUTO.", None), self.said(p))
        everything += p.look(stove(), thermostat("boost"), timedelta(seconds=2))
        self.assertEqual(self.said(p), [("hestia", "Hestia allumerait le poêle (le thermostat est passé en boost).",
                                         None)])
        self.assertTrue(p.status["blanc"])
        self.assertIn("la maison le fait-elle aussi", p.status["texte"])
        everything += p.look(stove(), thermostat("boost"), timedelta(minutes=3))
        # No reload: the house drives. Its silence is a disagreement.
        self.assertEqual(self.said(p), [("maison", "La maison n’a pas allumé le poêle dans les 3 minutes.", False)])
        self.assertEqual(everything, [])
        self.assertEqual(p.run["demarrages"], 1)

    def test_the_house_lights_it_as_hestia_would(self):
        p = Pilot(blanc=True)
        boosted(p)
        p.look(stove(), thermostat("boost"), timedelta(seconds=2))
        self.assertEqual(p.look(stove("allumage"), thermostat("boost"), timedelta(minutes=1)), [])
        self.assertEqual(self.said(p), [])
        self.assertEqual(p.run["allumage"]["fin"], "ok")

    def test_a_stop_rehearsed_waits_for_the_house_s_own(self):
        for house_stops, last in ((True, []), (False, [("maison", "La maison n’a pas éteint le poêle dans les 5 "
                                                                  "minutes.", False)])):
            p = Pilot(blanc=True)
            p.look(stove("chauffe", 3, **HOT), thermostat("boost"))
            self.assertEqual(p.look(stove("chauffe", 3, **HOT), thermostat("frost"), timedelta(minutes=1)), [])
            self.assertIn(("hestia", "Hestia éteindrait le poêle.", None), self.said(p))
            self.assertEqual(p.wake, 300.0)
            after = stove("extinction", 3, **HOT) if house_stops else stove("chauffe", 3, **HOT)
            self.assertEqual(p.look(after, thermostat("frost"), timedelta(minutes=5)), [])
            self.assertEqual(self.said(p), last)
            if house_stops:
                self.assertEqual(p.run["arret"]["phase"], "verif")

    def test_no_lock_no_question_and_a_copy_rehearses_too(self):
        p = Pilot(blanc=True, copie=True)
        everything = boosted(p, stove(), room=29.0)            # too hot: Entier would switch the thermostat off
        self.assertIn(("hestia", "Hestia éteindrait le thermostat du poêle : la pièce du poêle est à 29 °C, au-dessus "
                                 "de 28 °C.", None), self.said(p))
        self.assertIsNone(p.run.get("verrou"))
        q = Pilot(blanc=True)
        everything += boosted(q, house_c=MILD, room=ASK_ROOM)
        self.assertIn(("hestia", "Hestia demanderait votre accord pour démarrer le poêle (saison douce).", None),
                      self.said(q))
        self.assertIsNone(q.run.get("question"))
        everything += q.look(stove(), thermostat("boost", room=ASK_ROOM), timedelta(minutes=20), house_c=MILD,
                             reponses={"non": NOW.isoformat()})
        self.assertEqual(everything, [])

    def test_flame_plus_one_rehearsed_once(self):
        p = Pilot(blanc=True, ventilation="flamme")
        levels = {"ventilation_niveaux": ["1", "2", "3", "4", "5"]}
        p.look(stove(**levels), thermostat("eco"))
        hot = stove("chauffe", 3, ventilation="AUTO", **HOT, **levels)
        self.assertEqual(p.look(hot, thermostat("boost"), timedelta(minutes=1)), [])
        self.assertIn(("hestia", "Hestia mettrait la ventilation à 4 : flamme 3 + 1.", None), self.said(p))
        p.look(hot, thermostat("boost"), timedelta(minutes=15))
        self.assertEqual(self.said(p), [], "said once, though the house keeps AUTO")


class Never(unittest.TestCase):
    def test_nothing_to_a_stove_copied_from_another_house(self):
        p = Pilot(copie=True)
        everything = []
        everything += boosted(p)
        everything += p.look(stove("chauffe", 3, **HOT), thermostat("frost"), timedelta(minutes=1))
        everything += p.look(stove("chauffe", 3, alarme=True, alarme_depuis=NOW.isoformat()), thermostat("boost"),
                             timedelta(minutes=5))
        self.assertEqual(everything, [])
        self.assertEqual(p.status["texte"], "Ce poêle est recopié d’une autre maison : Hestia ne lui envoie rien.")
        self.assertEqual(p.run, {"jour": NOW.date().isoformat(), "demarrages": 0})

    def test_nothing_without_a_thermostat_or_a_profile_that_says_how(self):
        p = Pilot()
        self.assertEqual(boosted(p, stove(pilotable=False)), [])
        self.assertIn("ne dit pas encore comment", p.status["texte"])
        decision, mem, _ = pilot.decide(stove(), None, {}, NOW, COLD)
        orders, _, status, _ = driver.drive(decision, stove(), None, mem, NOW, {})
        self.assertEqual(orders, [])

    def test_the_memory_given_is_not_changed(self):
        """The view can be built twice in one look: the second build starts from the same memory."""
        p = Pilot()
        p.look(stove(), thermostat("eco"))
        before = dict(p.mem)
        decision, mem, _ = pilot.decide(stove(), thermostat("boost"), before, NOW + timedelta(minutes=1), COLD)
        frozen = repr(mem.get("conduite"))
        driver.drive(decision, stove(), thermostat("boost"), dict(mem), NOW + timedelta(minutes=1), {})
        self.assertEqual(repr(mem.get("conduite")), frozen)


if __name__ == "__main__":
    unittest.main()


class FlameOne(unittest.TestCase):
    """1.2.0b14 (Frank, 30 November: « enlever le palier 1, le mettre à la demande (message avec oui non) »)."""
    HOT_ROOM = {"demand": 0, "room": 23.4, "target": 21.5, "pente": 0.8}

    def hot(self, p, after=timedelta(minutes=1), **ctx):
        t = thermostat("boost", **{k: v for k, v in self.HOT_ROOM.items() if k != "pente"})
        t["pente"] = self.HOT_ROOM["pente"]
        return p.look(stove("chauffe", 2, reglages=SETTLED, **HOT), t, after, house_c=21.3, **ctx)

    def test_asked_once_then_oui_lets_the_flame_go_to_one(self):
        p = Pilot()
        orders = self.hot(p)
        self.assertEqual(gestures(orders), ["notifier:flamme1"])
        ask = next(o for o in orders if o["geste"] == "notifier")
        self.assertEqual(ask["titre"], "Passer le poêle en flamme 1 ?")
        self.assertTrue(ask["texte"].endswith("Sans réponse, il reste en flamme 2."))
        self.assertEqual(p.status["question"]["sujet"], "flamme1")
        self.assertEqual(p.decision["flamme"], 2)
        self.assertEqual(gestures(self.hot(p)), [])                          # asked once
        orders = self.hot(p, reponses={"oui": NOW.isoformat()})
        self.assertEqual(gestures(orders), ["effacer:flamme1"])
        self.assertEqual(p.mem["flamme1"]["etat"], "oui")
        self.hot(p)
        self.assertEqual(p.decision["flamme"], 1)

    def test_no_answer_keeps_flame_two_for_the_burn(self):
        p = Pilot()
        self.hot(p)
        orders = self.hot(p, timedelta(minutes=16))
        self.assertEqual(gestures(orders), ["effacer:flamme1"])
        self.assertEqual(p.mem["flamme1"]["etat"], "sans")
        self.assertIn("Pas de réponse en 15 minutes : le poêle reste en flamme 2.", [e["texte"] for e in p.events])
        self.assertEqual(gestures(self.hot(p)), [])
        self.assertEqual(p.decision["flamme"], 2)

    def test_a_minute_without_the_stove_does_not_start_the_wait_again(self):
        """1.4.1 (Frank, 28 December: the flame at 2 at 18 h 14, the stove silent from 18 h 20 to 18 h 21, the fan at 3
        only at 18 h 37): the flame entity's time starts again when it comes back from « unavailable »; the fan
        counts from the flame's real change."""
        p = Pilot(ventilation="flamme")
        levels = {"ventilation_niveaux": ["1", "2", "3", "4", "5"]}
        boost = thermostat("boost", demand=60)
        p.look(stove("allumage", ventilation="1", **levels), boost)
        p.look(stove("chauffe", 5, ventilation="5", **HOT, **levels), boost, timedelta(minutes=20))
        changed = p.now + timedelta(minutes=1)
        down = stove("chauffe", 2, ventilation="5", flamme_depuis=changed.isoformat(), **HOT, **levels)
        fan = lambda orders: [o["valeur"] for o in orders if o["geste"] == "ventilation"]
        self.assertEqual(fan(p.look(down, boost, timedelta(minutes=1))), [])
        # Silent a minute, 6 minutes later: the stove's state unknown, no flame, no fan.
        silent = stove("inconnu", ventilation=None, **levels)
        self.assertEqual(fan(p.look(silent, boost, timedelta(minutes=6))), [])
        self.assertTrue((p.run.get("ventilation") or {}).get("chaud"), "the fan's memory is kept through the silence")
        back = stove("chauffe", 2, ventilation="5", flamme_depuis=(p.now + timedelta(minutes=1)).isoformat(), **HOT,
                     **levels)
        self.assertEqual(fan(p.look(back, boost, timedelta(minutes=1))), [])
        # 15 minutes after the flame's change, not after the stove came back.
        self.assertEqual(fan(p.look(back, boost, timedelta(minutes=8))), ["3"])

    def test_the_fan_waits_for_the_flame_to_settle_before_going_down(self):
        p = Pilot(ventilation="flamme")
        levels = {"ventilation_niveaux": ["1", "2", "3", "4", "5"]}
        boost = thermostat("boost", demand=60)
        p.look(stove("allumage", ventilation="1", **levels), boost)
        p.look(stove("chauffe", 3, ventilation="4", **HOT, **levels), boost, timedelta(minutes=20))
        just = (p.now + timedelta(minutes=20)).isoformat()
        down = stove("chauffe", 2, ventilation="4", flamme_depuis=just, **HOT, **levels)
        self.assertEqual([o for o in p.look(down, boost, timedelta(minutes=25)) if o["geste"] == "ventilation"], [])
        later = [o["valeur"] for o in p.look(down, boost, timedelta(minutes=15)) if o["geste"] == "ventilation"]
        self.assertEqual(later, ["3"])

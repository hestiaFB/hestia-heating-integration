"""« Ma maison » as Chauffage reads it (1.2.0b22): its own settings first, the sheet for what is missing."""
from __future__ import annotations

from pathlib import Path
import sys
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "custom_components" / "hestia_heating"))

from engine import home  # noqa: E402

SHEET = {"version": 1, "house": {"type": "maison", "annee": "1975_2000", "vitrage": "double", "murs": "lourds",
                                 "travaux": [], "chauffage": "radiateurs", "appoint": ["poele"], "eau": "ballon",
                                 "habitants": 3},
         "surface": 120.0, "surface_source": "rooms", "rooms": []}


class TheSheet(unittest.TestCase):
    def test_only_what_chauffage_reads(self):
        kept = home.of_sheet(SHEET)
        self.assertNotIn("eau", kept)
        self.assertNotIn("habitants", kept)
        self.assertEqual((kept["surface"], kept["annee"], kept["appoint"]), (120.0, "1975_2000", ["poele"]))
        self.assertEqual(home.of_sheet(None), {})
        self.assertEqual(home.of_sheet({"house": {}, "surface": None}), {})

    def test_the_sheet_s_surface_comes_first(self):
        kept = home.of_sheet(SHEET)
        # 1.2.0b26 (Frank, 3 December: no double): the sheet first, Réglages' own only while the sheet says nothing.
        self.assertEqual(home.surface(95.0, kept), (120.0, "fiche"))
        self.assertEqual(home.surface(None, kept), (120.0, "fiche"))
        self.assertEqual(home.surface(95.0, {}), (95.0, "reglages"))
        self.assertEqual(home.surface(None, {}), (None, None))

    def test_the_rooms_open_to_one_another(self):
        kept = home.of_sheet({**SHEET, "spaces": [
            {"id": "salon", "name": "Salon · Cuisine", "rooms": ["salon", "cuisine"], "area_ids": ["salon", "cuisine"]},
            {"id": "bureau", "name": "Bureau", "rooms": ["bureau"], "area_ids": ["bureau"]},
            {"id": "own_x", "name": "Véranda · Cellier", "rooms": ["own_x", "cellier"], "area_ids": ["cellier"]}]})
        self.assertEqual(kept["espaces"], {
            "salon": {"espace": "Salon · Cuisine", "principale": "salon", "avec": ["cuisine"]},
            "cuisine": {"espace": "Salon · Cuisine", "principale": "salon", "avec": ["salon"]}})
        self.assertEqual(home.open_to("salon", kept), ["cuisine"])
        self.assertEqual(home.open_to("bureau", kept), [])
        self.assertNotIn("espaces", home.of_sheet(SHEET))
        # 1.6.5, « Lu dans « Ma maison » »: each space once, the answers as they were given, nothing Chauffage does not read.
        shown = home.shown(kept)
        self.assertEqual(shown["ouvertes"], ["Salon + Cuisine"])
        self.assertEqual((shown["reponses"]["travaux"], shown["reponses"]["appoint"]), ([], ["poele"]))
        self.assertFalse({"eau", "habitants", "surface", "espaces"} & set(shown["reponses"]))
        self.assertEqual(home.shown({}), {"reponses": {}, "ouvertes": []})

    def test_the_losses_against_a_home_of_its_period(self):
        kept = home.of_sheet(SHEET)
        self.assertEqual(home.loss_yardstick(kept), {"w_m2": 1.3, "logement": "une maison de 1975 à 2000"})
        flat = home.loss_yardstick({"type": "appartement", "annee": "1975_2000", "travaux": ["combles", "fenetres"]})
        self.assertEqual(flat["logement"], "un appartement de 1975 à 2000 rénové")
        self.assertLess(flat["w_m2"], 1.3 * 0.65)
        self.assertEqual(home.loss_yardstick({"annee": "apres_2012", "travaux": ["murs"]})["w_m2"], 0.6,
                         "recent homes: the works change nothing")
        self.assertIsNone(home.loss_yardstick({"type": "maison"}), "no period, no yardstick")
        self.assertEqual(home.compare_loss(0.9, kept)["verdict"], "mieux")
        self.assertEqual(home.compare_loss(1.3, kept)["verdict"], "comme")
        self.assertEqual(home.compare_loss(1.8, kept)["verdict"], "moins bien")
        self.assertIsNone(home.compare_loss(None, kept))

    def test_socle_1_26_ventilation_works_age_and_dpe(self):
        base = {"type": "maison", "annee": "1975_2000", "travaux": ["combles"]}
        fresh = home.loss_yardstick({**base, "travaux_age": "moins_10"})["w_m2"]
        old = home.loss_yardstick({**base, "travaux_age": "plus_10"})["w_m2"]
        self.assertLess(fresh, old, "old works save less")
        self.assertLess(old, 1.3)
        self.assertEqual(home.loss_yardstick({**base, "travaux": [], "ventilation": "double_flux"})["w_m2"], 1.1)
        self.assertEqual(home.against_dpe({"dpe": "D"}, "C"), {"dpe": "D", "mesure": "C", "ecart": -1, "verdict": "mieux"})
        self.assertEqual(home.against_dpe({"dpe": "D"}, "D")["verdict"], "comme")
        self.assertEqual(home.against_dpe({"dpe": "B"}, "E")["verdict"], "moins bien")
        self.assertIsNone(home.against_dpe({}, "C"))
        self.assertIsNone(home.against_dpe({"dpe": "C"}, None))
        self.assertEqual(home.unseen_heating({"chauffage": "pac"}, False)["principal"]["texte"], "une pompe à chaleur air-eau")
        self.assertEqual(home.unseen_heating({"chauffage": "pac_geo"}, False)["principal"]["texte"], "une pompe à chaleur géothermique")
        self.assertIsNone(home.unseen_heating({"chauffage": "clim"}, False), "a reversible air conditioner has thermostats")

    def test_the_roof_tip(self):
        kept = home.of_sheet(SHEET)
        tip = home.roof_tip(home.compare_loss(1.8, kept), kept, 1200.0)
        self.assertEqual((tip["id"], tip["gain_mois"]), ("combles", 20.0))
        self.assertIn("1,8 W par m²", tip["texte"])
        self.assertEqual(tip["court"], "Isolez les combles")
        self.assertIsNone(home.roof_tip(home.compare_loss(1.4, kept), kept, 1200.0), "not clearly worse")
        done = {**kept, "travaux": ["combles"]}
        self.assertIsNone(home.roof_tip(home.compare_loss(2.5, done), done, 1200.0), "the roof is done")
        flat = {**kept, "type": "appartement"}
        self.assertIsNone(home.roof_tip(home.compare_loss(2.0, flat), flat, 1200.0), "no roof in a flat")

    def test_what_heats_unseen(self):
        kept = home.of_sheet(SHEET)
        self.assertEqual(home.unseen_heating(kept, has_stove=False), {"poele_a_ajouter": True})
        self.assertIsNone(home.unseen_heating(kept, has_stove=True))
        gas = home.unseen_heating({"chauffage": "gaz"}, has_stove=False)
        self.assertEqual(gas["principal"], {"cle": "gaz", "texte": "une chaudière gaz"})
        # 1.2.0b27: the heating told in the gas Hestia Énergie counts: the boiler is measured, no longer « unseen ».
        self.assertIsNone(home.unseen_heating({"chauffage": "gaz"}, has_stove=False, gas_seen=True))
        self.assertEqual(home.unseen_heating({"chauffage": "fioul"}, False, gas_seen=True)["principal"]["cle"], "fioul")
        self.assertEqual(home.inertia_yardstick(kept), 4.0)
        self.assertIsNone(home.inertia_yardstick({}))


if __name__ == "__main__":
    unittest.main()

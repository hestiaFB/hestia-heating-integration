"""Every setting is read by something, and what « Ma maison » says is not asked again (Frank, 30 December 2026:
« alléger les réglages et puiser depuis ma maison… si un réglage est utilisé, l'indiquer »)."""
import ast
from pathlib import Path
import re
import sys
import unittest

ROOT = Path(__file__).resolve().parents[1]
BRICK = ROOT / "custom_components" / "hestia_heating"
sys.path.insert(0, str(BRICK))
from engine import home, tuning  # noqa: E402

PANEL = (ROOT / "frontend" / "panel.ts").read_text(encoding="utf-8")
# Kept so that settings saved before still load; asked nowhere.
RETIRED = {"garde_ventil", "chaud_min"}
# Read by the panel alone: the stove's page shown or not.
PANEL_ONLY = {"equipements"}
# Only defaulted, checked, listed or hidden there: that is not using a setting.
NOT_A_USE = {"websocket.py", "diagnostics.py", "socle.py"}


def _dict(name: str, text: str) -> list[str]:
    node = next(n for n in ast.parse(text).body if isinstance(n, ast.Assign) and getattr(n.targets[0], "id", None) == name)
    return [k.value for k in node.value.keys]


def _read() -> str:
    """The brick's code, without the coordinator's table of defaults and the check of what is saved."""
    out = []
    for path in sorted(BRICK.rglob("*.py")):
        if path.name in NOT_A_USE:
            continue
        text = path.read_text(encoding="utf-8")
        if path.name == "coordinator.py":
            tree = ast.parse(text)
            drop = [n for n in ast.walk(tree) if isinstance(n, (ast.FunctionDef, ast.AsyncFunctionDef)) and n.name == "async_set_settings"]
            drop += [n for n in tree.body if isinstance(n, ast.Assign)]
            lines = text.splitlines()
            for node in drop:
                lines[node.lineno - 1:node.end_lineno] = [""] * (node.end_lineno - node.lineno + 1)
            text = "\n".join(lines)
        out.append(text)
    return "\n".join(out)


class EverySettingServes(unittest.TestCase):
    def setUp(self):
        self.keys = _dict("DEFAULTS", (BRICK / "coordinator.py").read_text(encoding="utf-8"))

    def test_each_setting_is_read_by_the_code(self):
        text = _read()
        unread = {k for k in self.keys if not re.search(rf"""(get\(|\[)"{k}\"""", text)}
        self.assertEqual(unread, PANEL_ONLY)

    def test_each_figure_of_the_stove_is_read_by_the_engine(self):
        text = _read()
        unread = {k for k in tuning.SPEC if not re.search(rf"""(get|minutes|seconds)\("{k}"\)""", text)
                  and not k.startswith("debit_")}
        self.assertEqual(unread, RETIRED)

    def test_a_retired_figure_is_not_asked(self):
        for key in RETIRED:
            self.assertNotIn(f"'{key}'", PANEL)

    def test_the_panel_only_asks_settings_that_exist(self):
        asked = set(re.findall(r"this\.set\('(\w+)'", PANEL)) | set(re.findall(r"numberRow\('(\w+)'", PANEL))
        self.assertEqual(asked - set(self.keys), set())


class FromMaMaison(unittest.TestCase):
    def test_the_heated_surface_is_asked_in_ma_maison_only(self):
        self.assertNotIn("this.set('surface_chauffee'", PANEL)

    def test_every_answer_read_is_said(self):
        """« Lu dans « Ma maison » »: exactly what engine/home.py reads, with words for every answer of the socle."""
        text = (ROOT / "frontend" / "ma-maison.ts").read_text(encoding="utf-8")
        self.assertEqual(sorted(re.findall(r"\{key:'(\w+)'", text)), sorted(home.KEYS))
        socle = ast.parse((BRICK / "socle.py").read_text(encoding="utf-8"))
        known = {n.targets[0].id: ast.literal_eval(n.value) for n in socle.body if isinstance(n, ast.Assign)
                 and getattr(n.targets[0], "id", None) in ("HOUSE_CHOICES", "HOUSE_MULTI")}
        answers = {**known["HOUSE_CHOICES"], **known["HOUSE_MULTI"]}
        for key in home.KEYS:
            for value in answers[key]:
                self.assertRegex(text, rf"[{{,\s]'?{value}'?:", f"{key}: {value}")

    def test_the_kinds_of_thermostat_have_no_switch(self):
        """Only the stove's page can be hidden: a switch on the others changed nothing."""
        self.assertEqual(PANEL.count("this.set('equipements'"), 1)
        self.assertIn("filter(k=>k!=='poele')", PANEL)


class TheVioletBox(unittest.TestCase):
    def test_only_for_good_to_know(self):
        """The charter (ECOSYSTEME.md § 8, Frank, 31 December): never an error, something to do, a state or a value."""
        self.assertEqual(set(re.findall(r"noteBox\(([^,]+),", PANEL)), {"'Bon à savoir'"})
        self.assertNotIn("nk-note ", PANEL)


if __name__ == "__main__":
    unittest.main()

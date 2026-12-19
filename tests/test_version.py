"""The panel and the card are cached by their version: the number must follow every release."""
import importlib.util
import json
from pathlib import Path
import re
import unittest

ROOT = Path(__file__).resolve().parents[1]
BRICK = ROOT / "custom_components" / "hestia_heating"


class VersionFollowsManifest(unittest.TestCase):
    def test_the_cached_files_carry_the_released_version(self):
        manifest = json.loads((BRICK / "manifest.json").read_text())["version"]
        spec = importlib.util.spec_from_file_location("hestia_heating_const", BRICK / "const.py")
        const = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(const)
        self.assertEqual(const.VERSION, manifest)
        for package in ("card", "frontend"):
            self.assertEqual(json.loads((ROOT / package / "package.json").read_text())["version"], manifest)
        # The tab's « À propos » says it too.
        self.assertEqual(re.search(r"const VERSION='([^']+)'", (ROOT / "frontend" / "panel.ts").read_text()).group(1), manifest)


if __name__ == "__main__":
    unittest.main()


class IconsFollowEntities(unittest.TestCase):
    def test_every_entity_named_in_strings_has_an_icon(self):
        base = BRICK
        named = json.loads((base / "strings.json").read_text(encoding="utf-8"))["entity"]
        icons = json.loads((base / "icons.json").read_text(encoding="utf-8"))["entity"]
        for platform, keys in named.items():
            for key, words in keys.items():
                self.assertIn(key, icons.get(platform, {}), f"{platform}.{key} has no icon")
                for state in (words.get("state") or {}):
                    self.assertIn(state, icons[platform][key].get("state", {}), f"{platform}.{key}: {state}")

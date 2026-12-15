"""A child device's maker and model (Home Assistant 2026.12, Hestia Énergie issue 60): read on its parent, never on
the child, which warns now and fails from 2027.9."""
import unittest

from custom_components.hestia_heating import reader


class Device:
    def __init__(self, maker=None, model=None, parent=None):
        self._maker, self._model, self.parent_device_id = maker, model, parent

    @property
    def manufacturer(self):
        if self.parent_device_id is not None:
            raise AssertionError("a child device was asked its manufacturer")
        return self._maker

    @property
    def model(self):
        if self.parent_device_id is not None:
            raise AssertionError("a child device was asked its model")
        return self._model


class Devices:
    def __init__(self, **by_id):
        self.by_id = by_id

    def async_get(self, device_id):
        return self.by_id.get(device_id)


class ChildDevices(unittest.TestCase):
    def test_a_device_says_its_own_maker(self):
        self.assertEqual(reader._maker_model(Devices(), Device("Micronova", "Agua IOT")), ("Micronova", "Agua IOT"))

    def test_a_child_takes_its_parent_s(self):
        devices = Devices(poele=Device("Micronova", "Agua IOT"))
        self.assertEqual(reader._maker_model(devices, Device(parent="poele")), ("Micronova", "Agua IOT"))

    def test_no_device_no_parent_or_a_grandchild_says_nothing(self):
        devices = Devices(enfant=Device(parent="poele"))
        self.assertEqual(reader._maker_model(devices, None), (None, None))
        self.assertEqual(reader._maker_model(devices, Device(parent="absent")), (None, None))
        self.assertEqual(reader._maker_model(devices, Device(parent="enfant")), (None, None))


if __name__ == "__main__":
    unittest.main()

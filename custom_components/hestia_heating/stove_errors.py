"""What the stove's integration writes in Home Assistant's log while an order of the card is sent (1.2.0b8).

Some stove integrations (Agua IOT, for one) catch the cloud's refusal and only log it: the service call then returns
as if the order had passed, and the card said nothing (Frank, 29 November: « Allumer » pressed twice, nothing, the
log said « Error while request device writing »). The card's « Allumer » and « Éteindre » go through Hestia, which
listens to that integration's loggers for the length of the call, and hands back what it said. Read only: nothing
is changed in the other integration.
"""
from __future__ import annotations

import logging
from contextlib import contextmanager

MAX_TEXT = 200


class _Catch(logging.Handler):
    def __init__(self) -> None:
        super().__init__(logging.WARNING)
        self.texts: list[str] = []

    def emit(self, record: logging.LogRecord) -> None:
        try:
            text = record.getMessage()
        except Exception:  # noqa: BLE001 - a record that cannot be read is not the order's answer
            return
        if record.exc_info and record.exc_info[1] is not None and str(record.exc_info[1]) not in text:
            text = f"{text} ({record.exc_info[1]})"
        self.texts.append(" ".join(text.split())[:MAX_TEXT])


def loggers_of(integration: str | None) -> list[str]:
    """The loggers an integration writes to: a custom one, or one of Home Assistant's own."""
    return [f"custom_components.{integration}", f"homeassistant.components.{integration}"] if integration else []


@contextmanager
def catch(names: list[str]):
    """The warnings and errors written under these loggers (and their children) while the block runs."""
    handler = _Catch()
    loggers = [logging.getLogger(n) for n in names]
    for lg in loggers:
        lg.addHandler(handler)
    try:
        yield handler.texts
    finally:
        for lg in loggers:
            lg.removeHandler(handler)


def refusal(texts: list[str]) -> str | None:
    """The sentence for the card: the stove's integration refused the order, in its own words."""
    if not texts:
        return None
    return f"le poêle n’a pas pris l’ordre. Son intégration dit : « {texts[-1]} »"

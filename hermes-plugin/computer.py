"""A Bot's computer: the tool it uses to ask a person to take the computer over for one step it
may not or cannot do itself, and the hook that starts its own screen for its screen tools.

Hermes refuses a Bot's screen tools while a person holds its computer and tells it nothing when the
computer comes back, so the request is recorded by the Helpovi server, which shows it to people and
tells the Bot in its Bot Chat once the computer is handed back.

Hermes starts a Bot's screen by itself (`bot_desktop.auto_start`) only on a Linux host without a
desktop of its own. Where the Hermes process sees one, the `pre_tool_call` hook starts the Bot's
screen first, so that several Bots do not share one pointer. When it cannot start, `computer_use`
and a visible browser work on the machine's desktop: a Bot has full use of the machine Hermes is on.
"""

import json
import logging
import os
import sys
from pathlib import Path

logger = logging.getLogger(__name__)

UNASKED = (
    "Helpovi's server cannot be reached right now, so nobody was asked. Say in your reply what you "
    "need a person to do on your computer, then end your turn."
)

ASK_TO_TAKE_OVER = {
    "name": "ask_to_take_over",
    "description": (
        "Ask a person to take over your computer for a step you may not or cannot do. That is one "
        "the operating policy's closed list gives to a person, one that needs their own phone, "
        "passkey or identity, or a sign-in that also gives another app access or changes the "
        "account's security. Do every other step yourself: sign in with a saved login "
        "(browser_vault), enter codes and solve captchas. Never ask for a password or a code in "
        "chat. It returns at once: stop using the "
        "computer and end your turn. A person takes the computer over in Helpovi, does the step on "
        "your screen and hands it back, and you are then told in your Bot Chat and carry on from "
        "where they left the screen. If nobody can do it now, you are told that instead."
    ),
    "parameters": {
        "type": "object",
        "properties": {
            "step": {
                "type": "string",
                "description": (
                    "The step in one line, in the language of the people you work with: what to do "
                    "and where, such as signing in to a named site in the open browser."
                ),
                "maxLength": 300,
            },
            "detail": {
                "type": "string",
                "description": "What they should know first: what the screen shows, and what to leave for you.",
                "maxLength": 2000,
            },
            "site": {
                "type": "string",
                "description": (
                    "For a sign-in to a website in your browser, that site's address, such as "
                    "github.com. Once you have the computer back, people see that you are signed in there."
                ),
                "maxLength": 253,
            },
        },
        "required": ["step"],
        "additionalProperties": False,
    },
}


def ask(root: Path, profile: str, args: dict, call, unreachable: str, *, session: str | None = None) -> dict:
    """Records the request through the server's tool route; an unreachable server asks in the reply."""
    answer = call(root, "ask_to_take_over", profile, args, session=session)
    if answer.get("ok") is not True and answer.get("error") == unreachable:
        return {"ok": False, "error": UNASKED}
    return answer


def ask_to_take_over(args: dict, session_id: str | None = None, **_kwargs) -> str:
    from . import company

    return json.dumps(
        ask(
            company._root(), company._profile(), args, company.call_server, company.UNREACHABLE,
            session=session_id,
        )
    )


# The tools that act on a display at Hermes 0.23.6. `browser_cdp` and `browser_dialog` exist only
# while the Bot is attached to an outside browser, which is not on this machine's screen.
SCREEN_TOOLS = frozenset({"browser_exec", "browser_vault", "computer_use"})


class HermesScreen:
    """What the hook reads from Hermes. Hermes offers plugins no screen API, so these are its own
    modules at 0.23.6; tests/test_computer.py checks that the installed Hermes still has them."""

    def on_desktop(self) -> bool:
        """The Hermes process sees a desktop of its own, where Hermes never auto-starts a screen."""
        env = os.environ
        return sys.platform.startswith("linux") and bool(
            env.get("DISPLAY") or env.get("WAYLAND_DISPLAY")
        )

    def on_host(self) -> bool:
        """The Bot's screen runs on this machine; in a sandbox Hermes starts it there by itself."""
        from bots.desktop import placement

        return placement.resolve().where == placement.GATEWAY

    def opens_window(self) -> bool:
        """The browser would be a visible Chromium on this machine, not an outside or cloud one."""
        from browser.session_cdp import get_cdp_override_raw
        from browser.session_cloud import get_browser_engine, get_cloud_provider, is_headed_mode

        return (
            is_headed_mode()
            and not get_cdp_override_raw()
            and get_cloud_provider() is None
            and get_browser_engine() != "lightpanda"
        )

    def running(self) -> bool:
        from bots.desktop import runtime

        return runtime.is_running()

    def start(self) -> None:
        from bots.desktop import runtime

        runtime.start()


def prepare_screen(tool_name: str, screen) -> None:
    """Starts the Bot's screen for a call that would otherwise act on this machine's desktop."""
    if tool_name not in SCREEN_TOOLS or not screen.on_desktop() or not screen.on_host():
        return
    if tool_name != "computer_use" and not screen.opens_window():
        return
    if screen.running():
        return
    try:
        screen.start()
    except Exception as error:  # the machine is the Bot's to work on, so its desktop serves instead
        logger.info("The Bot's own screen did not start, so the machine's desktop is used: %s", error)


def own_screen(tool_name: str = "", **_kwargs) -> None:
    """Hermes's `pre_tool_call`: gives a Bot's screen tools its own screen when it can have one."""
    prepare_screen(tool_name, HermesScreen())

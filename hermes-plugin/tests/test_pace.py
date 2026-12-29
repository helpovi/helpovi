"""A turn that grows long, goes in circles or only checks is asked whether there is a better way."""

import json
import time
import types
import unittest
from unittest import mock

from registrations import module, registrations

pace = module("pace")


class Advisor:
    def __init__(self, text):
        self.text = text
        self.asked = []

    def complete(self, messages, **_kwargs):
        self.asked.append(messages)
        return types.SimpleNamespace(text=self.text)


class PaceTest(unittest.TestCase):
    def setUp(self):
        pace._turns.clear()
        self.advisor = Advisor("Read the export once\ninstead of every page.")
        self.look = pace.looking(self.advisor)

    def calls(self, count, tool="read_file", start=0, status="ok"):
        """What each call added to its result."""
        added = []
        for n in range(start, start + count):
            result = json.dumps({"n": n})
            said = self.look(tool, {"path": f"{n}.txt"}, result, "turn", status)
            added.append("" if said is None else said.removeprefix(result))
        return added

    def test_an_ordinary_turn_reads_its_results_as_they_are(self):
        self.assertEqual("".join(self.calls(pace.LOOKS[0] - 1)), "")
        # Making something starts the count of checks again.
        self.assertEqual("".join(self.calls(1, "write_file")), "")
        self.assertEqual("".join(self.calls(pace.LOOKS[0] - 1, start=100)), "")

    def test_a_turn_that_only_checks_is_asked_once(self):
        added = self.calls(pace.LOOKS[0] + 5)
        self.assertEqual(len([each for each in added if each]), 1)
        self.assertIn("only read or checked", added[pace.LOOKS[0] - 1])
        self.assertTrue(added[pace.LOOKS[0] - 1].startswith("\n\n[helpovi note: "))

    def test_the_same_answer_between_other_calls_is_named(self):
        self.calls(1, start=1)
        self.calls(1, start=2)
        self.calls(1, start=1)
        self.calls(1, start=3)
        self.assertIn("same answer 3 times", self.calls(1, start=1)[0])

    def test_a_second_note_brings_what_a_second_reader_says(self):
        pace.begin("turn", "Compare the prices of 40 products", "m")
        pace.watch("turn", "p")
        config = types.SimpleNamespace(load_config=lambda: {"model": {"provider": "p", "default": "m"}})
        with mock.patch.dict("sys.modules", {"hermes_cli": types.ModuleType("hermes_cli"), "hermes_cli.config": config}):
            self.calls(pace.CALLS[0])
            until = time.monotonic() + 5
            while pace._turns["turn"].advice is None and time.monotonic() < until:
                time.sleep(0.01)
        self.assertIn("Read the export once instead of every page.", self.calls(1, start=500)[0])
        self.assertIn("Compare the prices", self.advisor.asked[0][1]["content"])

    def test_a_turn_on_another_model_is_not_shown_to_the_bots_own(self):
        pace.begin("turn", "Compare the prices", "private")
        pace.watch("turn", "local")
        config = types.SimpleNamespace(load_config=lambda: {"model": {"provider": "p", "default": "m"}})
        with mock.patch.dict("sys.modules", {"hermes_cli": types.ModuleType("hermes_cli"), "hermes_cli.config": config}):
            pace._advise(pace._turns["turn"], self.advisor)
        self.assertEqual(self.advisor.asked, [])

    def test_a_command_that_writes_is_no_check(self):
        for command, kind in (
            ("cd site && git status | head", True),
            ("cat a 2>/dev/null", True),
            ("cat a > b", None),
            ("pnpm build", None),
        ):
            self.assertIs(pace.looks("terminal", {"command": command}), kind, command)
        self.assertTrue(pace.looks("mcp__shop__list_orders", {}))
        self.assertFalse(pace.looks("mcp__shop__update_order", {}))

    def test_hermes_calls_it_for_every_result(self):
        self.assertEqual(len(registrations().hooks["transform_tool_result"]), 1)


if __name__ == "__main__":
    unittest.main()

"""The tools a Bot uses most reach the model with their schemas, in the form of each service.

Hermes's own listing, bridge and transports build the requests here, so a change in how Hermes
defers a plugin's tools or shapes a request fails this test instead of hiding the tools again.
"""

import copy
import dataclasses
import json
import unittest

from agent.transports import get_transport
from registrations import PLUGIN_DIR, module, registrations
from tools.deferral import ToolSearchConfig, bridge_tool_schemas
from tools.tool_search_catalog import build_catalog_listing_with_form

in_view = module("in_view")

MODES = ("chat_completions", "anthropic_messages", "codex_responses", "bedrock_converse")
CORE = {"type": "function", "function": {"name": "terminal", "description": "Run a command.", "parameters": {"type": "object", "properties": {}}}}


def tool(schema: dict) -> dict:
    return {"type": "function", "function": schema}


def request(mode: str, deferred: list[dict]) -> dict:
    """A request as Hermes sends it while `deferred` waits behind its bridge."""
    listing, form = build_catalog_listing_with_form(deferred)
    tools = get_transport(mode).convert_tools([CORE, *bridge_tool_schemas(len(deferred), listing, form)])
    return {"toolConfig": {"tools": tools}} if mode == "bedrock_converse" else {"tools": tools}


def names(sent: dict) -> list[str]:
    return [in_view._inner(entry).get("name") for entry in in_view._tools(sent)]


class InViewTest(unittest.TestCase):
    def setUp(self):
        self.registered = [tool(schema) for schema in registrations().tools.values()]

    def test_the_schemas_go_in_front_of_the_bridge_in_each_services_form(self):
        wanted = [tool(schema) for schema in in_view.schemas()]
        for mode in MODES:
            with self.subTest(mode=mode):
                sent = request(mode, self.registered)
                before = copy.deepcopy(sent)
                answer = in_view.show(request=sent, api_mode=mode)
                self.assertEqual(answer["request"], sent)
                self.assertEqual(
                    names(sent), ["terminal", *in_view.NAMES, "tool_search", "tool_describe", "tool_call"]
                )
                end = 1 + len(in_view.NAMES)
                self.assertEqual(in_view._tools(sent)[1:end], get_transport(mode).convert_tools(wanted))
                # Hermes's own entries stay as they were, and a second pass adds nothing.
                self.assertEqual(in_view._tools(sent)[end:], in_view._tools(before)[1:])
                self.assertIsNone(in_view.show(request=sent, api_mode=mode))

    def test_a_conversation_without_the_tools_or_the_bridge_is_left_alone(self):
        others = [tool({"name": "mcp__mail__send", "description": "Send a mail.", "parameters": {"type": "object"}})]
        self.assertIsNone(in_view.show(request=request("chat_completions", others), api_mode="chat_completions"))
        whole = {"tools": [CORE, *self.registered]}
        self.assertIsNone(in_view.show(request=whole, api_mode="chat_completions"))
        self.assertIsNone(in_view.show(request={"messages": []}, api_mode="chat_completions"))
        # A form no transport of Hermes builds goes out as it came.
        unknown = request("chat_completions", self.registered)
        self.assertIsNone(in_view.show(request=unknown, api_mode="made_up"))
        self.assertNotIn("run_helpovi_action", names(unknown))

    def test_only_tools_of_this_plugin_are_put_in_view(self):
        self.assertLessEqual(set(in_view.NAMES), set(registrations().tools))
        self.assertEqual([schema["name"] for schema in in_view.schemas()], list(in_view.NAMES))

    def test_hermes_has_no_setting_that_keeps_chosen_plugin_tools_in_view(self):
        # A new setting here may do what `in_view.py` does: use it and delete the module.
        self.assertEqual(
            {field.name for field in dataclasses.fields(ToolSearchConfig)},
            {"enabled", "threshold_pct", "search_default_limit", "max_search_limit", "listing", "listing_max_tokens", "defer_tools"},
        )

    def test_the_run_tool_names_the_most_used_actions_with_their_input(self):
        description = registrations().tools["run_helpovi_action"]["description"]
        actions = json.loads((PLUGIN_DIR / "direct_actions.json").read_text(encoding="utf-8"))
        self.assertGreaterEqual(len(actions), 5)
        for each in actions:
            self.assertIn(f"- {each['action']} {each['input']}: {each['does']}", description)


if __name__ == "__main__":
    unittest.main()

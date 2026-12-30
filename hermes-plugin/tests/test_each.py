"""A list's calls through Hermes's own checked execution, with a tool that keeps what it was given."""

import json
import os
import tempfile
import types
import unittest
from unittest import mock

from registrations import module

each = module("each")

TOOL = "each_test_send"


class Llm:
    """Answers from the row it is given, and fails for the rows named."""

    def __init__(self, failing=()):
        self.failing, self.asked = failing, []

    def complete_structured(self, *, input, **_kwargs):
        row = json.loads(input[0]["text"])
        self.asked.append(row["id"])
        if row["id"] in self.failing:
            raise RuntimeError("no answer")
        return types.SimpleNamespace(parsed={"topic": f"about {row['name']}"})


class EachTest(unittest.TestCase):
    def setUp(self):
        from tools.registry import registry

        home = tempfile.TemporaryDirectory()
        self.addCleanup(home.cleanup)
        for patch in (
            mock.patch.dict(os.environ, {"HERMES_HOME": home.name}),
            mock.patch.object(each.budget, "stop_reason", lambda _home: None),
            mock.patch.object(each, "_results_file", lambda *_args, **_kwargs: ("lists/one.jsonl", None)),
        ):
            patch.start()
            self.addCleanup(patch.stop)
        self.sent, self.answers = [], {}

        def handler(args, **_kwargs):
            self.sent.append(args)
            return json.dumps(self.answers.get(args.get("to"), {"ok": True, "number": len(self.sent)}))

        def call_tool(name, args):
            from tools.calls import call_nested_tool

            return call_nested_tool(name, args, registry.current_scope_key())

        self.llm = Llm()
        ctx = types.SimpleNamespace(call_tool=call_tool, llm=self.llm)
        fields = {"to": {"type": "string"}, "text": {"type": "string"}, "amount": {"type": "integer"}}
        tools = {
            TOOL: ({"name": TOOL, "description": "Test", "parameters": {"type": "object", "properties": fields}}, handler),
            "run_for_each": (each.RUN_FOR_EACH, each.running(ctx)),
            "ask_for_each": (each.ASK_FOR_EACH, each.asking(ctx)),
        }
        for name, (schema, run) in tools.items():
            registry.register(name=name, toolset="each-test", schema=schema, handler=run)
            self.addCleanup(registry.deregister, name)
        self.names = list(tools)

    def call(self, called, /, **args):
        from tools.calls import handle_function_call

        return json.loads(handle_function_call(called, args, task_id="t", enabled_tools=self.names))

    def run_list(self, rows, **args):
        call = {
            "list": "one", "tool": TOOL, "rows": rows, "key": "id",
            "arguments": {"to": "{{id}}", "text": "Hello {{name}}", "amount": "{{amount}}"}, **args,
        }
        return self.call("run_for_each", **call)

    @staticmethod
    def rows(count):
        return [{"id": f"r{n}", "name": f"N{n}", "amount": n} for n in range(1, count + 1)]

    def test_every_row_gets_its_own_call_once_however_often_the_list_is_called(self):
        first = self.run_list(self.rows(3), at_once=2)
        self.assertEqual((first["done"], first["left"]), (3, 0), first)
        self.assertCountEqual(self.sent, [
            {"to": f"r{n}", "text": f"Hello N{n}", "amount": n} for n in (1, 2, 3)
        ])
        more = self.run_list(self.rows(4))
        self.assertEqual((more["done"], more["done_before"]), (4, 3))
        self.assertEqual([call["to"] for call in self.sent[3:]], ["r4"])

    def test_a_wrong_list_fails_once_and_is_run_again_once_corrected(self):
        self.answers["r1"] = {"error": "no such field"}
        stopped = self.run_list(self.rows(5))
        self.assertEqual((len(self.sent), stopped["failed"], stopped["left"]), (1, 1, 4))
        self.assertIn("first row failed", stopped["next"])
        self.answers.clear()
        self.assertEqual(self.run_list(self.rows(5))["done"], 5)

    def test_a_call_whose_end_is_unknown_is_not_made_again_unasked(self):
        self.answers["r2"] = {"error": "Connection reset by peer"}
        first = self.run_list(self.rows(3))
        self.assertEqual((first["done"], first["unclear"]), (2, 1))
        self.answers.clear()
        self.run_list(self.rows(3))
        self.assertEqual(len(self.sent), 3)
        self.assertEqual(self.call("run_for_each", list="one", again=["r2"])["done"], 3)
        self.assertEqual(len(self.sent), 4)

    def test_a_held_message_makes_one_draft_and_goes_on_after_it(self):
        self.answers["r1"] = {"error": "[Helpovi draft d-1] It waits for a person."}
        held = self.run_list(self.rows(4))
        self.assertEqual((len(self.sent), held["left"]), (1, 4))
        self.answers.clear()
        self.assertEqual(self.call("run_for_each", list="one", go_on=4)["done"], 4)

    def test_a_list_that_cannot_be_right_makes_no_call(self):
        rows = self.rows(2)
        for wrong, said in (
            ({"rows": [rows[0], rows[0]]}, "more than once"),
            ({"rows": [rows[0], {**rows[1], "name": ""}]}, "have no name"),
            ({"arguments": {"to": "everyone"}}, "same call"),
            ({"tool": "delegate_task"}, "does not run over a list"),
        ):
            self.assertIn(said, self.run_list(**{"rows": rows, **wrong})["error"])
        self.assertEqual(self.sent, [])

    def test_the_model_answers_for_each_row_and_only_the_failed_one_is_asked_again(self):
        self.llm.failing = ("r2",)
        asked = {"list": "topics", "ask": "Name the topic.", "fields": {"topic": "the topic"}, "key": "id"}
        first = self.call("ask_for_each", rows=self.rows(3), **asked)
        self.assertEqual((first["done"], first["failed"]), (2, 1), first)
        self.assertEqual(first["results"][0], {"key": "r1", "result": {"topic": "about N1"}})
        self.llm.failing, self.llm.asked = (), []
        self.assertEqual(self.call("ask_for_each", rows=self.rows(3), **asked)["done"], 3)
        self.assertEqual(self.llm.asked, ["r2"])

    def test_the_rows_of_a_file_are_read_by_its_ending(self):
        self.assertEqual(each.parse("a.csv", "id;name\n1;Ada\n"), [{"id": "1", "name": "Ada"}])
        self.assertEqual(each.parse("a.jsonl", '{"id": 1}\n\n{"id": 2}\n'), [{"id": 1}, {"id": 2}])
        with self.assertRaises(each.ListError):
            each.parse("a.xlsx", "")


if __name__ == "__main__":
    unittest.main()

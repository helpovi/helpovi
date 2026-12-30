"""The small model's reading of whether a Bot stopped at the announcement of its next step."""

import importlib.util
import json
import os
import tempfile
import unittest
from pathlib import Path
from types import SimpleNamespace
from unittest import mock

from fastapi import FastAPI
from fastapi.testclient import TestClient

ROUTES = Path(__file__).resolve().parent.parent / "dashboard" / "reply_end_routes.py"


class ReplyEndRoutesTest(unittest.TestCase):
    def setUp(self):
        self.enterContext(mock.patch.dict(os.environ, {"HERMES_HOME": self.enterContext(tempfile.TemporaryDirectory())}))
        spec = importlib.util.spec_from_file_location("helpovi_plugin_reply_end", ROUTES)
        routes = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(routes)
        app = FastAPI()
        app.include_router(routes.router)
        self.client = TestClient(app)

    def ask(self, said: str, **fields):
        reply = SimpleNamespace(choices=[SimpleNamespace(message=SimpleNamespace(content=said))])
        body = {"profile": "default", "text": "Şimdi raporu hazırlıyorum.", "open": [], "short": True, "sessions": [], **fields}
        with mock.patch("agent.auxiliary_client.call_llm", return_value=reply) as call:
            answer = self.client.post("/replies/ended", json=body)
        self.assertEqual(answer.status_code, 200, answer.text)
        return answer.json(), call

    def test_an_announced_step_goes_on(self):
        answer, call = self.ask("GO_ON", open=["Write the summary"])
        self.assertEqual(answer, {"goes_on": True, "open": ["Write the summary"]})
        asked = call.call_args.kwargs["messages"][1]["content"]
        self.assertIn("- Write the summary", asked)
        self.assertIn("Şimdi raporu hazırlıyorum.", asked)
        self.assertEqual(call.call_args.kwargs["data_use"], ("no_training", "zero_retention"))

    def test_a_question_a_finished_text_and_an_unclear_answer_do_not(self):
        self.assertIs(self.ask("ASKS")[0]["goes_on"], False)
        self.assertIs(self.ask("done.")[0]["goes_on"], False)
        for said in ("", "Perhaps.", "GO_ON or DONE"):
            self.assertIsNone(self.ask(said)[0]["goes_on"], said)

    def test_a_run_s_plan_is_read_from_its_session_and_a_long_text_without_one_asks_no_model(self):
        todos = [{"id": "1", "content": "Read", "status": "completed"}, {"id": "2", "content": "Write", "status": "pending"}]
        store = mock.Mock()
        store.bindings.conversation_ids.side_effect = store.lineage.resume_lineage_ids.side_effect = lambda each: [each]
        store.messages.latest_todo_result.return_value = json.dumps({"todos": todos, "revision": 2})
        with (
            mock.patch("hermes_cli.web_server_sessions._open_session_db_for_profile", return_value=store),
            mock.patch.object(store.messages, "read_transcript", return_value=[]),
        ):
            answer, _call = self.ask("GO_ON", open=None, short=False, sessions=["run-1"])
            self.assertEqual(answer, {"goes_on": True, "open": ["Write"]})
            store.messages.latest_todo_result.return_value = None
            answer, call = self.ask("GO_ON", open=None, short=False, sessions=["run-1"])
        self.assertEqual(answer, {"goes_on": False, "open": []})
        call.assert_not_called()

    def check(self, said: str, **fields):
        reply = SimpleNamespace(choices=[SimpleNamespace(message=SimpleNamespace(content=said))])
        body = {
            "profile": "default", "text": "Fiyat listesi dosyada: prices.csv, 40 satır.", "work": "Fiyat listesi",
            "lines": ["The price list is a file", "Each product has a price"], "met": [1], "sessions": [], **fields,
        }
        with mock.patch("agent.auxiliary_client.call_llm", return_value=reply) as call:
            answer = self.client.post("/replies/checked", json=body)
        self.assertEqual(answer.status_code, 200, answer.text)
        return answer.json(), call

    def test_a_reply_is_read_against_the_lines_stated_as_done(self):
        answer, call = self.check('Here: {"met":[2,1,2],"moved":true,"person":false}')
        self.assertEqual(answer, {"met": [1, 2], "moved": True, "person": False})
        asked = call.call_args.kwargs["messages"][1]["content"]
        self.assertIn("1. The price list is a file\n2. Each product has a price", asked)
        self.assertIn("Met before: 1", asked)
        self.assertEqual(call.call_args.kwargs["data_use"], ("no_training", "zero_retention"))

    def test_an_answer_that_is_not_the_three_parts_says_nothing_clear(self):
        for said in ("", "All done.", '{"met":[3],"moved":true,"person":false}', '{"met":[1],"moved":"yes","person":false}'):
            self.assertEqual(self.check(said)[0], {"met": None, "moved": False, "person": False}, said)


if __name__ == "__main__":
    unittest.main()

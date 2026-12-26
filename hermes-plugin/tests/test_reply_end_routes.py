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
        spec = importlib.util.spec_from_file_location("novogent_plugin_reply_end", ROUTES)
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


if __name__ == "__main__":
    unittest.main()

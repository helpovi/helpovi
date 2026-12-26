"""The small model's reading of what a Bot said it did, beside the calls it made."""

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

ROUTES = Path(__file__).resolve().parent.parent / "dashboard" / "claims_routes.py"


class ClaimsRoutesTest(unittest.TestCase):
    def setUp(self):
        self.enterContext(mock.patch.dict(os.environ, {"HERMES_HOME": self.enterContext(tempfile.TemporaryDirectory())}))
        spec = importlib.util.spec_from_file_location("novogent_plugin_claims", ROUTES)
        routes = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(routes)
        app = FastAPI()
        app.include_router(routes.router)
        self.client = TestClient(app)

    def ask(self, said: str):
        reply = SimpleNamespace(choices=[SimpleNamespace(message=SimpleNamespace(content=said))])
        body = {
            "profile": "default",
            "sentences": ["I sent the mail to Ada."],
            "calls": ["mcp__gmail__send_email (to: ada@example.com)"],
            "sessions": [],
        }
        with mock.patch("agent.auxiliary_client.call_llm", return_value=reply) as call:
            answer = self.client.post("/claims/check", json=body)
        self.assertEqual(answer.status_code, 200, answer.text)
        return answer.json()["answers"], call

    def test_each_sentence_comes_back_with_the_call_that_did_it(self):
        entry = {"n": 1, "done": True, "call": 1}
        answers, call = self.ask(f"```json\n{json.dumps([entry])}\n```")
        self.assertEqual(answers, [entry])
        self.assertIn("1. I sent the mail to Ada.", call.call_args.kwargs["messages"][1]["content"])
        self.assertEqual(call.call_args.kwargs["data_use"], ("no_training", "zero_retention"))

    def test_an_answer_that_is_not_whole_says_nothing(self):
        for said in ("It was sent.", "[]", '[{"n": 1, "done": true, "call": 4}]'):
            self.assertIsNone(self.ask(said)[0], said)


if __name__ == "__main__":
    unittest.main()

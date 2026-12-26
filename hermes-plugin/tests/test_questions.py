"""A question nobody answered in time: what the server is told of it and what the Bot reads."""

import json
import unittest
from pathlib import Path
from unittest import mock

from registrations import module

company = module("company")
questions = module("questions")
turns = module("turns")
KEPT = {"ok": True, "result": {"kept": True}}
ARGS = {"questions": [
    {"question": "Which day?", "choices": ["Monday", "Friday"], "multi_select": True},
    {"question": "Which room?"},
]}


def asked(outcome, *statuses):
    offered = [["Monday", "Friday"], None]
    responses = [
        {"question": item["question"], "choices_offered": choices, "status": status,
         "user_response": "Monday" if status == "answered" else None}
        for item, choices, status in zip(ARGS["questions"], offered, statuses)
    ]
    return json.dumps({"responses": responses, "outcome": outcome, "notice": "No answer."})


class QuestionTest(unittest.TestCase):
    def setUp(self):
        self.enterContext(mock.patch.object(company, "_root", return_value=Path("/tmp")))
        self.enterContext(mock.patch.object(company, "_profile", return_value="ada"))
        self.server = self.enterContext(mock.patch.object(company, "call_server", return_value=KEPT))
        self.enterContext(mock.patch.dict("os.environ", clear=False))
        self.running = self.enterContext(
            mock.patch("cron.execution_identity.current_cron_execution", return_value=None)
        )

    def call(self, result):
        return turns.tool_call("clarify", ARGS, lambda _args: result, session_id="s1", turn_id="t1")

    def test_what_nobody_answered_is_kept_and_the_bot_is_told_to_go_on(self):
        told = json.loads(self.call(asked("timed_out", "unanswered", "unanswered")))
        self.assertEqual(told["notice"], questions.KEPT)
        self.assertEqual(self.server.call_args.args[1], "keep_question")
        self.assertEqual(self.server.call_args.args[3]["questions"], [
            {"id": "q0", "text": "Which day?", "choices": ["Monday", "Friday"], "multiple": True,
             "recommended": 0},
            {"id": "q1", "text": "Which room?", "choices": [], "multiple": False},
        ])
        self.assertEqual(self.server.call_args.kwargs["session"], "s1")
        self.call(asked("timed_out", "answered", "unanswered"))
        self.assertEqual([q["id"] for q in self.server.call_args.args[3]["questions"]], ["q1"])

    def test_an_answer_a_run_and_a_refusal_leave_hermes_s_words(self):
        for outcome, status in (("submitted", "answered"), ("cancelled", "unanswered")):
            result = asked(outcome, status, status)
            self.assertEqual(self.call(result), result)
        late = asked("timed_out", "unanswered", "unanswered")
        self.running.return_value = mock.Mock(job_id="abc123")
        self.assertEqual(self.call(late), late, "a routine talks with nobody")
        self.server.assert_not_called()
        self.running.return_value = None
        self.server.return_value = {"ok": True, "result": {"kept": False}}
        self.assertEqual(self.call(late), late)
        self.server.side_effect = TimeoutError
        self.assertEqual(self.call(late), late)


if __name__ == "__main__":
    unittest.main()

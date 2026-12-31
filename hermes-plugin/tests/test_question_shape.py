"""Which questions go back to the Bot before a person sees them, and that each goes through in the end."""

import unittest

from registrations import module

shape = module("question_shape")


def ask(question, choices=None):
    return {"questions": [{"question": question, **({"choices": choices} if choices else {})}]}


def block(reason, kind="needs_input"):
    return {"reason": reason, "kind": kind}


class QuestionShapeTest(unittest.TestCase):
    def setUp(self):
        shape._told.clear()

    def test_a_question_with_options_in_its_text_goes_back_once(self):
        args = ask("When do we send it?\n- Today\n- Monday")
        refused = shape.gate("clarify", args, session_id="s", turn_id="t1")
        self.assertEqual(refused["action"], "block")
        self.assertIn("`choices`", refused["message"])
        self.assertIsNone(shape.gate("clarify", args, session_id="s", turn_id="t1"), "the Bot has its way")
        self.assertIsNotNone(shape.gate("clarify", args, session_id="s", turn_id="t2"))
        self.assertIsNone(shape.gate("clarify", args, session_id="s", turn_id=""), "no turn, no second try")

    def test_what_a_person_can_answer_passes(self):
        for args in (
            ask("When do we send it?", ["Today", "Monday"]),
            ask("What should the page say about returns?"),
            ask("Which order, 4512345 or 4512399?"),
            ask("Is (a) quick answer enough?"),
        ):
            self.assertEqual(shape.tips("clarify", args), [], args)
        for reason in (
            "The page is ready.\n1. Which header colour?\n- Blue (recommended)\n- Green",
            "Sign in to the shop once more, please.",
            "What did the customer agree to on the phone?",
        ):
            self.assertEqual(shape.tips("kanban_block", block(reason)), [], reason)

    def test_the_other_shapes_are_named(self):
        for tool, args, tip in (
            ("clarify", ask("Shall we (a) send it today or (b) wait for Monday?"), shape.PRESS),
            ("clarify", ask("Because of the offer. " * 20 + "Send it?"), shape.LONG),
            ("clarify", ask("Shall I undo 3f9a2bc?"), shape.CODE.format(code="3f9a2bc")),
            ("kanban_block", block("Which colour?\n1. Blue\n2. Green"), shape.FORM),
            ("kanban_block", block("Which colour?\n- Blue\n- Green"), shape.FORM),
        ):
            self.assertEqual(shape.tips(tool, args), [tip], args)
        self.assertEqual(shape.tips("kanban_block", block("Which?\n- Blue\n- Green", "transient")), [])


if __name__ == "__main__":
    unittest.main()

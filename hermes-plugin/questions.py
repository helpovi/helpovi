"""A question whose time ran out stays open in Novogent.

Hermes closes a `clarify` nobody answered after a short wait, so that the chat is not held up. The
server then keeps the question for the person whose message the turn answers, and a late answer
starts a turn in the same chat. The tool's own answer tells the Bot so, once the server kept it.
"""

import json

from . import channel, company

WAIT_S = 10
KEPT = (
    "Nobody answered in time, and Novogent keeps the unanswered questions open for the person for 14 "
    "days. A late answer reaches you in this chat by itself. Go on now with what does not depend on it. "
    "Where you have to assume something, take the choice that is easiest to undo and say in your reply "
    "what you assumed. Leave a step that cannot be undone until the answer is in. Do not ask the same "
    "question again and do not wait for it."
)


def _shown(text: str) -> str:
    """The words as the person saw them, with secrets hidden."""
    from agent.redact import redact_approval_display

    return redact_approval_display(text, prose=True)


def _unanswered(args, responses) -> list[dict]:
    given = args.get("questions") if isinstance(args, dict) else None
    asked = given if isinstance(given, list) else []
    kept = []
    for at, response in enumerate(responses):
        if response["status"] != "unanswered":
            continue
        choices = [_shown(choice) for choice in response["choices_offered"] or []]
        source = asked[at] if at < len(asked) and isinstance(asked[at], dict) else {}
        kept.append({
            "id": f"q{at}",
            "text": _shown(response["question"]),
            "choices": choices,
            "multiple": bool(choices) and bool(source.get("multi_select")),
            # Hermes marks the first of several choices as the Bot's own.
            **({"recommended": 0} if len(choices) > 1 else {}),
        })
    return kept


def answered(args, result):
    """The answer of `clarify` for the Bot; unchanged unless the server kept a question of it."""
    try:
        told = json.loads(result)
        if told.get("outcome") not in ("timed_out", "undelivered"):
            return result
        session, turn, run = channel.CALL.get()
        # A routine and a card talk with nobody.
        if run or not session:
            return result
        questions = _unanswered(args, told["responses"])
        if not questions:
            return result
        answer = company.call_server(
            company._root(), "keep_question", company._profile(), {"questions": questions},
            session=session, turn=turn, run=run, timeout=WAIT_S,
        )
        if answer.get("ok") is not True or answer.get("result") != {"kept": True}:
            return result
        told["notice"] = KEPT
        return json.dumps(told, ensure_ascii=False)
    except Exception:
        # Without Novogent the Bot goes on with Hermes's own answer.
        return result

"""A Bot states what done means for work a person gave it, and goes on until a check finds it done.

Hermes's own goal has a judge, but the turns it starts name no person, so a Bot would only read
there. The Helpovi server keeps the lines with the turn of the person's message, checks each reply
against them and starts the next turn in that person's name (packages/api/src/carry-on/). It refuses
a group, a routine, a card and a helper, where no message of one person stands behind the turn.
"""

import json

WORK_UNTIL_DONE = {
    "name": "work_until_done",
    "description": (
        "Go on by yourself until a piece of work is done. "
        "Call it once, before the first step of work that takes several steps and that a person gave "
        "you in their chat. Say what done means in lines somebody can check from your reply: a file "
        "that exists, a figure, a page that opens, a message that went out. After each of your turns "
        "a check reads your reply against the lines, and while one is open that you can close, your "
        "next turn starts by itself. So end each turn with what is done and what shows it. It ends "
        "when every line is met, when what is missing is the person's to give, at a budget, or when a "
        "turn brings the work no closer. A question, a chat and a short task need none of this."
    ),
    "parameters": {
        "type": "object",
        "properties": {
            "work": {
                "type": "string",
                "maxLength": 200,
                "description": "The work in one line, in the person's language.",
            },
            "done": {
                "type": "array",
                "minItems": 1,
                "maxItems": 8,
                "items": {"type": "string", "maxLength": 240},
                "description": (
                    "What is true when the work is done, one result to a line, each to be checked "
                    "from your reply. The results, not the steps that lead there."
                ),
            },
        },
        "required": ["work", "done"],
        "additionalProperties": False,
    },
}


def work_until_done(args: dict, session_id: str | None = None, **_kwargs) -> str:
    from . import company

    return json.dumps(
        company.call_server(
            company._root(), "work_until_done", company._profile(), args, session=session_id
        )
    )

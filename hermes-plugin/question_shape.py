"""A question a person could not answer with one press goes back to the Bot once, before anybody sees it.

Helpovi draws choices as buttons only where the Bot gave them as choices: in `choices` of Hermes's
`clarify`, or in the form a blocked card's reason has (`packages/core/src/company/card-questions.ts`).
Options written into the text leave the person typing an answer, and an internal id tells them nothing.
The Bot is told once in a turn and then has its way, so a question is never lost over its form.
"""

import re
import threading
from collections import OrderedDict

ASK = "clarify"
BLOCK = "kanban_block"
TURNS_KEPT = 256
# Longer than this a question is an explanation with a question in it.
QUESTION_MAX = 300

_OPTION = re.compile(r"^\s{0,8}(?:[-*•]|\(?[A-Ha-h1-9][.)])\s+\S", re.M)
# "(a) today or (b) Monday", on one line.
_INLINE = re.compile(r"(?<!\w)\(?([Aa1])\)\s+\S.*?(?<!\w)\(?([Bb2])\)\s+\S", re.S)
_ASKS = re.compile(r"[?？؟]")
# The line the choices of a blocked card stand under.
_NUMBERED_QUESTION = re.compile(r"^\s{0,3}1[.)]\s+\S.*[?？؟]\**\s*$", re.M)
_UUID = r"[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}"
_ID = re.compile(rf"(?<![\w/.-])(?:{_UUID}|t_[0-9a-f]{{6,}}|(?=[0-9a-f]*\d)(?=[0-9a-f]*[a-f])[0-9a-f]{{7,40}})(?![\w/.-])")

PRESS = "It lists its options in the text, where nobody can press them. Give each one in `choices`, without a letter or number before it."
FORM = (
    "It lists options in a form nobody can press. Write each question as a numbered line that ends in a "
    "question mark, starting with `1.`, and under it two to six choices, each on a line of its own after `- `."
)
LONG = (
    f"It is longer than {QUESTION_MAX} characters. Say what they need to know in your reply before you ask, "
    "and ask in one short sentence."
)
CODE = "It names {code}, which tells a person nothing. Say in plain words what it is."
AGAIN = (
    "Nobody was asked yet, because this would be hard to answer. {tips} Then call the tool again. It goes "
    "through as you write it."
)

_told: OrderedDict = OrderedDict()
_lock = threading.Lock()


def _listed(text: str) -> bool:
    """Whether the words hold two options or more."""
    return len(_OPTION.findall(text)) > 1 or bool(_INLINE.search(text))


def _code(text: str) -> list[str]:
    found = _ID.search(text)
    return [CODE.format(code=found.group(0))] if found else []


def tips(tool_name: str, args: dict) -> list[str]:
    """What makes the question hard to answer, each in words that say how to put it right."""
    if tool_name == BLOCK:
        reason = str(args.get("reason") or "")
        if args.get("kind") != "needs_input" or not _ASKS.search(reason):
            return []
        unpressed = _listed(reason) and not _NUMBERED_QUESTION.search(reason)
        return [*([FORM] if unpressed else []), *_code(reason)]
    found = []
    asked = args.get("questions")
    for each in asked if isinstance(asked, list) else []:
        if not isinstance(each, dict):
            continue
        text = str(each.get("question") or "")
        if not each.get("choices") and _listed(text):
            found.append(PRESS)
        elif len(text) > QUESTION_MAX:
            found.append(LONG)
        found += _code(text)
    return list(dict.fromkeys(found))


def _first_time(key: tuple) -> bool:
    with _lock:
        if key in _told:
            return False
        _told[key] = True
        while len(_told) > TURNS_KEPT:
            _told.popitem(last=False)
        return True


def gate(tool_name="", args=None, session_id="", turn_id="", **_kwargs):
    """Hermes's `pre_tool_call`: sends a question that is hard to answer back, once a turn for each tool."""
    # Without a turn there is no way to tell the second try from the first.
    if tool_name not in (ASK, BLOCK) or not isinstance(args, dict) or not turn_id:
        return None
    found = tips(tool_name, args)
    if not found or not _first_time((session_id, turn_id, tool_name)):
        return None
    return {"action": "block", "message": AGAIN.format(tips=" ".join(found))}

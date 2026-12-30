"""Helpovi's guide in every session: the plugin's skill that says how to work in Helpovi.

Hermes writes the skills a Bot's configuration names (`skills.auto_load`) into a session's system
prompt, and the Helpovi server keeps `helpovi:guide` among them. A routine's session loads none of
them, and a running chat keeps the prompt it started with, so where the stored prompt does not hold
the guide as it stands, its text is told as a note (notes.py). What a Bot needs only for one kind of
work is in the skill's references, which it reads with skill_view.
"""

from . import know_how, notes

NAME = "guide"
QUALIFIED = f"helpovi:{NAME}"
SKILL_MD = know_how.FOLDER / NAME / "SKILL.md"
TAG = "helpovi-guide"
# The room SKILL.md's text has in one note (notes.NOTE_MAX_CHARS) beside HEAD and the note's tag. The
# `guide-length` validator reads this number.
TEXT_MAX_CHARS = 9_780

HEAD = (
    f"The skill {QUALIFIED}, Helpovi's guide to your work in it. Follow it in this whole "
    "conversation; it replaces any other text of this skill you have."
)


def read() -> tuple[dict, str]:
    """The guide's front matter and its text."""
    return know_how.read(SKILL_MD)


def telling(in_child=lambda: False):
    """The `pre_llm_call` hook, for the sessions whose system prompt does not hold the guide."""

    def tell(session_id="", conversation_history=None, turn_id="", **_kwargs):
        # A helper a Bot hands a step to works from its own brief.
        if not session_id or in_child():
            return None
        from . import standing

        try:
            prompt = standing.stored_prompt(str(session_id))
            _front, text = read()
        except Exception:
            # A store that cannot be read costs the Bot the note, never the turn.
            return None
        held = notes.held_version(TAG, conversation_history)
        if not prompt or (held is None and text in prompt):
            return None
        return notes.due(TAG, f"{HEAD}\n\n{text}", conversation_history, turn_id)

    return tell

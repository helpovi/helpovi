"""The plugin's skills: the guide and one for each kind of work, a folder each under `skills/`.

Hermes lists every registered skill in a session's prompt with its description, and the model opens
the one that fits its work. A new folder is registered without a line of code here.
"""

from pathlib import Path

import hermes_yaml

FOLDER = Path(__file__).resolve().parent / "skills"


def read(path: Path) -> tuple[dict, str]:
    """A skill's front matter, which Hermes shows in its list of skills, and its text."""
    text = path.read_text(encoding="utf-8")
    end = text.index("\n---\n", 3)
    return hermes_yaml.safe_load(text[3:end]) or {}, text[end + len("\n---\n") :].strip()


def files() -> list[Path]:
    """Every skill's SKILL.md, in an order that stays the same, as the list is in the cached prompt."""
    return sorted(FOLDER.glob("*/SKILL.md"))


def register(ctx) -> None:
    for path in files():
        front, _text = read(path)
        ctx.register_skill(path.parent.name, path, front.get("description", ""), front)

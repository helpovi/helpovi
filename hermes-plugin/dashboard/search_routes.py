"""The passages of a Bot's chats that hold some words, by writer and by when they were written.

Hermes's own search route gives one passage a chat and takes neither a writer nor a date, and a Bot
has one chat without an end. The Helpovi server asks here instead; it decides whose words each
passage is and who may read it.
"""

import asyncio
import importlib.util
import re
from pathlib import Path
from typing import Literal

from fastapi import APIRouter
from pydantic import BaseModel, Field

_spec = importlib.util.spec_from_file_location(
    "helpovi_plugin_search_conversation", Path(__file__).resolve().parent.parent / "conversation.py"
)
conversation = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(conversation)

router = APIRouter()

PER_WRITER = 3
PASSAGES_MAX = 200
PAGE = 500
PAGES_MAX = 20
# Enough of a message to hold the name label it was stored with.
START_CHARS = 240
# What an excerpt of our own shows on each side of the word it was found by.
AROUND_CHARS = 60


class Search(BaseModel):
    # In the body: a `?profile=` would send the request to that profile's own plugin host.
    profile: str = Field(max_length=200)
    query: str = Field(min_length=1, max_length=400)
    sources: list[str] = Field(min_length=1, max_length=20)
    role: Literal["user", "assistant"] | None = None
    # When the message was written, in seconds: from `after`, up to but without `before`.
    after: float | None = None
    before: float | None = None


def _text(content) -> str:
    if isinstance(content, str):
        return content
    if not isinstance(content, list):
        return ""
    parts = (part.get("text") for part in content if isinstance(part, dict))
    return "\n".join(part for part in parts if isinstance(part, str))


def _said(snippet: str, text: str) -> str | None:
    """The excerpt when it is the message's own words. Hermes also searches the tools a reply called,
    whose record is no text to show: such a hit gets an excerpt of the message, or none."""
    if snippet.replace(">>>", "").replace("<<<", "").strip(".").strip() in text:
        return snippet
    for word in re.findall(r">>>(.+?)<<<", snippet, re.S):
        match = re.search(re.escape(word), text, re.I)
        if match:
            start, end = max(0, match.start() - AROUND_CHARS), match.end() + AROUND_CHARS
            before, after = text[start : match.start()], text[match.end() : end]
            return f"{'...' if start else ''}{before}>>>{match[0]}<<<{after}{'...' if end < len(text) else ''}"
    return None


def _submissions(metadata) -> list[str]:
    """The submissions a person's row holds, each of which names who sent it."""
    if not isinstance(metadata, dict):
        return []
    rest = metadata.get("submission_ids")
    named = [metadata.get("submission_id"), *(rest if isinstance(rest, list) else [])]
    return list(dict.fromkeys(each for each in named if isinstance(each, str)))


def _passages(asked: Search) -> list[dict]:
    from hermes_cli.web_server_sessions import _open_session_db_for_profile
    from persistence.conversation.search import SearchSort

    # Half a word finds the whole one, as in Hermes's own route.
    words = " ".join(
        word if word.startswith('"') or word.endswith("*") else word + "*"
        for word in re.findall(r'"[^"]*"|\S+', asked.query.strip())
    )
    store = _open_session_db_for_profile(asked.profile, read_only=True)
    try:
        # A chat goes on in new sessions; every passage belongs to the id the chat is opened by.
        chats: dict[str, tuple] = {}

        def chat_of(session: str) -> tuple:
            if session not in chats:
                chats[session] = conversation.known_as(store, session)
            return chats[session]

        found: list[dict] = []
        kept: dict[tuple, int] = {}
        seen: set = set()
        for page in range(PAGES_MAX):
            hits = store.search.search_messages(
                words,
                source_filter=asked.sources,
                role_filter=[asked.role] if asked.role else ["user", "assistant"],
                sort=SearchSort.NEWEST,
                limit=PAGE,
                offset=page * PAGE,
                # Its own `after_ts` and `before_ts` bound when the chat began, not the message.
                fields=("id", "session_id", "role", "snippet", "timestamp"),
            )
            for hit in hits:
                at = hit.timestamp or 0
                if asked.after is not None and at < asked.after:
                    return found
                if (asked.before is not None and at >= asked.before) or not hit.snippet:
                    continue
                session, record = chat_of(str(hit.session_id))
                if record is None or (hit.role == "assistant" and kept.get((session, "assistant"), 0) >= PER_WRITER):
                    continue
                window = store.messages.read_around(hit.session_id, hit.message_id, window=0).window
                if not window or window[0].compressed_summary:
                    continue
                row = window[0]
                # A summary can leave the same message twice: put away, and copied into what goes on.
                same = (session, row.message_uid or (hit.role, at, hit.snippet))
                if same in seen:
                    continue
                seen.add(same)
                text = _text(row.content)
                snippet = _said(hit.snippet, text)
                if snippet is None:
                    continue
                sent = _submissions(row.display_metadata) if hit.role == "user" else []
                label = re.match(r"(?:\[User message\]\n)?\[([^\[\]|\r\n]{1,200})\]", text)
                named = tuple(sorted({each.split("/", 1)[0] for each in sent if "/" in each}))
                writer = "assistant" if hit.role == "assistant" else named or (label and label[1]) or ""
                if kept.get((session, writer), 0) >= PER_WRITER:
                    continue
                kept[(session, writer)] = kept.get((session, writer), 0) + 1
                found.append({
                    "id": session,
                    "title": record.title,
                    "source": record.source,
                    "role": hit.role,
                    "snippet": snippet,
                    "at": hit.timestamp,
                    "start": text[:START_CHARS] if hit.role == "user" else "",
                    "submissions": sent[:50],
                })
                if len(found) >= PASSAGES_MAX:
                    return found
            if len(hits) < PAGE:
                break
        return found
    finally:
        store.close()


class Named(BaseModel):
    profile: str = Field(max_length=200)
    sessions: list[str] = Field(max_length=500)


def _chats(asked: Named) -> dict[str, dict]:
    from hermes_cli.web_server_sessions import _open_session_db_for_profile

    store = _open_session_db_for_profile(asked.profile, read_only=True)
    try:
        found = {}
        for session in asked.sessions:
            known, record = conversation.known_as(store, session)
            if record is not None:
                found[session] = {"id": known, "title": record.title, "archived": bool(record.archived)}
        return found
    finally:
        store.close()


@router.post("/search/chats")
async def chats(request: Named) -> dict:
    """The chat each session belongs to, by the id and under the title a person opens it by."""
    return {"chats": await asyncio.to_thread(_chats, request)}


@router.post("/search/passages")
async def passages(request: Search) -> dict:
    return {"passages": await asyncio.to_thread(_passages, request)}

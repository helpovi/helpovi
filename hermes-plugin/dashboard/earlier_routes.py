"""A conversation with what was said in it before a person started it afresh, as rows and as a file.

Hermes's gateway and its own routes show the newest stretch alone, while every earlier one stays in the
profile's store. The rows come from the function behind the gateway's `session.transcript`, so both read
alike. A `fresh_start` row stands where one stretch ends and the next begins.
"""

import asyncio
import importlib.util
import json
from pathlib import Path
from typing import Literal

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

_spec = importlib.util.spec_from_file_location(
    "helpovi_plugin_earlier_conversation", Path(__file__).resolve().parent.parent / "conversation.py"
)
conversation = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(conversation)

router = APIRouter()

# Tells this route's cursors from the gateway's own.
CURSOR = "earlier:"


class Earlier(BaseModel):
    # In the body: a `?profile=` would send the request to that profile's own plugin host.
    profile: str = Field(max_length=200)
    session: str = Field(min_length=1, max_length=512)
    limit: int = Field(ge=1, le=500)
    cursor: str | None = Field(default=None, max_length=4096)


def _place(cursor: str) -> tuple[str, tuple[int, ...] | None]:
    try:
        session, key = json.loads(cursor.removeprefix(CURSOR))
        if isinstance(session, str) and (key is None or all(type(each) is int for each in key)):
            return session, None if key is None else tuple(key)
    except (TypeError, ValueError):
        pass
    raise HTTPException(status_code=400, detail="unknown cursor")


def _earlier(asked: Earlier) -> dict:
    from gateway import session_stored_reads as stored
    from hermes_cli.web_server_sessions import _open_session_db_for_profile, _session_db_path_for_profile

    home = str(_session_db_path_for_profile(asked.profile).parent)
    store = _open_session_db_for_profile(asked.profile, read_only=True)
    try:
        every = conversation.stretches(store, asked.session)
        # Each with the moment the next one began; one nobody wrote in shows nothing.
        older = [
            (part[-1], store.sessions.get(after[0]).started_at)
            for part, after in zip(every, every[1:])
            if any((record := store.sessions.get(each)) and record.message_count for each in part)
        ]
        at, key = len(older) - 1, None
        if asked.cursor:
            session, key = _place(asked.cursor)
            at = next((index for index, (last, _) in enumerate(older) if last == session), -1)
        rows: list[dict] = []
        while at >= 0 and len(rows) < asked.limit:
            last, ended = older[at]
            lineage = store.lineage.resume_lineage_ids(last)
            whole = stored._scope(store, last, lineage)
            page, following, _ = stored.read_page(
                store, last, "latest", key, asked.limit - len(rows), profile_home=home, lineage=lineage,
                # None asks for an index this reader may not write; read whole, the stretch needs none.
                whole=True if whole is None else whole,
            )
            if key is None and page:
                page = [*page, {"role": "system", "row_kind": "fresh_start", "timestamp": ended}]
            rows = page + rows
            key = following
            if key is None:
                at -= 1
        more = CURSOR + json.dumps([older[at][0], key]) if at >= 0 else None
        return {"rows": rows, "cursor": more}
    finally:
        store.close()


@router.post("/history/earlier")
async def earlier(asked: Earlier) -> dict:
    return await asyncio.to_thread(_earlier, asked)


class Export(BaseModel):
    profile: str = Field(max_length=200)
    session: str = Field(min_length=1, max_length=512)
    format: Literal["md", "html", "json"]
    redact: bool


def _export(asked: Export) -> dict:
    from hermes_cli.session_export import export_timings, load_save_snapshot, render_session_for_save
    from hermes_cli.session_export_md import redact_session_data
    from hermes_cli.web_server_sessions import _open_session_db_for_profile
    from persistence.core.errors import ExportTooLarge

    store = _open_session_db_for_profile(asked.profile, read_only=True)
    try:
        # Each part is held to Hermes's own limit for a JSON export.
        parts = [
            part
            for each in conversation.parts(store, asked.session)
            if (part := load_save_snapshot(store, each, asked.format, persistence=store))
        ]
        known, record = conversation.known_as(store, asked.session)
    except ExportTooLarge:
        return {"content": "", "too_large": True}
    finally:
        store.close()
    if not parts:
        return {"content": "", "too_large": False}
    messages = [message for part in parts for message in part["messages"]]
    whole = {
        **parts[-1],
        "id": known,
        "title": record.title if record else parts[-1].get("title"),
        "started_at": parts[0].get("started_at"),
        "message_count": len(messages),
        "messages": messages,
        "timings": export_timings(messages, known),
    }
    if asked.redact:
        whole = redact_session_data(whole)
    return {"content": render_session_for_save(whole, asked.format), "too_large": False}


@router.post("/history/export")
async def export(asked: Export) -> dict:
    return await asyncio.to_thread(_export, asked)

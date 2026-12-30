"""The stored sessions that make up one conversation.

Hermes goes on with a conversation in a new session when a person starts it afresh and, in a chat from
before it summarized in place, when it shortens one. The conversation keeps the id it began with, and
Helpovi knows it by that id alone. This module has no package-relative imports, because the routes load
it by file path.
"""


def parts(store, session: str) -> list[str]:
    """Every session of the conversation `session` belongs to, the one it is known by first."""
    known = [str(each) for each in store.bindings.conversation_ids(session)]
    if len(known) > 1:
        return known
    return [str(each) for each in store.lineage.resume_lineage_ids(session)] or [session]


def known_as(store, session: str) -> tuple[str, object]:
    """The id a conversation is opened by, and the record that holds its title and its source."""
    known = [str(each) for each in store.bindings.conversation_ids(session)]
    newest = str(store.lineage.tip(known[0] if known else session))
    if len(known) < 2:
        return newest, store.sessions.get(newest)
    # Hermes titles a fresh start after its own first message; the conversation keeps the title it had.
    first = store.sessions.get(known[0])
    return known[0], first if first is not None and first.title else store.sessions.get(newest) or first


def stretches(store, session: str) -> list[list[str]]:
    """The conversation cut where it was started afresh, oldest first; the last one goes on now."""
    found: list[list[str]] = []
    fresh = True
    for each in parts(store, session):
        if fresh:
            found.append([])
        found[-1].append(each)
        record = store.sessions.get(each)
        fresh = record is not None and record.end_reason == "session_reset"
    return found

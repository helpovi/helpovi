"""The Helpovi tools a Bot uses most are in a conversation's requests with their schemas.

Hermes loads a plugin's tools on demand: the model gets three bridge tools and a list of names, and
pays a search and a describe call before the first real one. The one setting for that
(`tools.tool_search`) is all or nothing, and off it would also put every connector's tools into each
request. This `llm_request` middleware adds the schemas of the few tools below in front of the
bridge. A call by such a name is one Hermes already routes through its bridge, with its scope
check, schema check and hooks, so what a tool may do is unchanged. It changes the request, not the
tools Hermes froze for a conversation, so a conversation that began earlier gets them too.

Delete this once Hermes keeps chosen plugin tools in view itself.
"""

import re

# The most used first, by the recorded evaluation turns: the order is part of the cached prompt.
# A tool used in fewer than one turn of twenty stays behind the bridge: its schema would cost every
# request more than the one describe call it saves. The last one starts work of several steps.
NAMES = (
    "run_helpovi_action",
    "find_helpovi_action",
    "find_precedent",
    "assign_work",
    "check_reply",
    "record_decision",
    "work_until_done",
)
BRIDGE = "tool_search"


def schemas() -> list[dict]:
    """The schemas as the plugin registers them, in the order of `NAMES`."""
    from . import api, company, replies, until_done

    known = {
        schema["name"]: schema
        for schema in (
            api.RUN_HELPOVI_ACTION,
            api.FIND_HELPOVI_ACTION,
            company.FIND_PRECEDENT,
            company.ASSIGN_WORK,
            replies.CHECK_REPLY,
            company.RECORD_DECISION,
            until_done.WORK_UNTIL_DONE,
        )
    }
    return [known[name] for name in NAMES]


def _inner(entry) -> dict:
    """The part of a tool's entry that holds its name, in whichever form the service takes."""
    if not isinstance(entry, dict):
        return {}
    for key in ("function", "toolSpec"):
        if isinstance(entry.get(key), dict):
            return entry[key]
    return entry


def _tools(request: dict) -> list | None:
    tools = request.get("tools")
    if not isinstance(tools, list):
        config = request.get("toolConfig")
        tools = config.get("tools") if isinstance(config, dict) else None
    return tools if isinstance(tools, list) else None


def show(request=None, api_mode="", **_kwargs):
    """`llm_request`: puts the schemas in front of Hermes's bridge, in the form of this request."""
    tools = _tools(request) if isinstance(request, dict) else None
    if not tools:
        return None
    names = [_inner(entry).get("name") for entry in tools]
    if BRIDGE not in names:
        return None
    at = names.index(BRIDGE)
    # The bridge lists what this conversation may call; a Bot without the tools gets none of them.
    listing = str(_inner(tools[at]).get("description") or "")
    missing = [
        schema
        for schema in schemas()
        if schema["name"] not in names and re.search(rf"(?<![\w.]){schema['name']}(?![\w.])", listing)
    ]
    if not missing:
        return None
    try:
        from agent.transports import get_transport

        transport = get_transport(str(api_mode or ""))
        made = transport.convert_tools([{"type": "function", "function": schema} for schema in missing])
    except Exception:
        return None  # the request goes out as Hermes built it
    if not isinstance(made, list) or len(made) != len(missing):
        return None
    tools[at:at] = made
    return {"request": request, "source": "helpovi", "reason": "tools in view"}

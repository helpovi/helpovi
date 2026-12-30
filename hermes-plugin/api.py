"""The tools a Bot reads and changes Helpovi with: every action the apps offer people.

Hermes has no tool that changes the application around it, and the Bot's terminal may run in a
container or on another machine, so the plugin forwards both tools to the Helpovi server, which
runs the same procedures the apps call. The server finds the person whose message started the
turn and acts with that person's rights. A routine or a card has the rights of the person it runs
for, without an owner's settings or a person's own; a turn nobody stands behind only reads.
"""

import json
from pathlib import Path

# A run waits up to five minutes for an action that streams its progress (a backup, a tunnel);
# the call allows a little more and stays under Hermes's 420-second tool deadline.
RUN_TIMEOUT_S = 330

FIND_HELPOVI_ACTION = {
    "name": "find_helpovi_action",
    "description": (
        "Find the Helpovi action that reads or changes a setting, with its input. "
        "Helpovi's actions are everything its apps let people do: models and accounts, "
        "budgets, the operating policy, goals, routines, notifications, backups, remote access, "
        "Bots and their tools, files and the rest. Give a few English words such as "
        "'backup schedule' or 'bot model'; with no words it lists every area and its actions. "
        "Each action comes with what it does, its input, whose request it needs (`access`) and, for "
        "the few that need one, the file of your guide to read first (`read`). Then run it with "
        "run_helpovi_action."
    ),
    "parameters": {
        "type": "object",
        "properties": {
            "words": {
                "type": "string",
                "description": "A few English words for what you want to read or change.",
                "maxLength": 200,
            },
        },
        "required": [],
        "additionalProperties": False,
    },
}

def _most_used() -> str:
    """The actions named with their input, from the file the server's router writes."""
    file = Path(__file__).with_name("direct_actions.json")
    return "\n".join(
        f"- {each['action']} {each['input']}: {each['does']}"
        for each in json.loads(file.read_text(encoding="utf-8"))
    )


RUN_HELPOVI_ACTION = {
    "name": "run_helpovi_action",
    "description": (
        "Run a Helpovi action by its name, to read or change what the apps hold. "
        "Name it when you know it: find_helpovi_action gives a name or an input you lack, and a "
        "wrong input answers with the action's schema. You act with the rights of the person "
        "whose message started this turn: the "
        "owner's settings change only when the owner asks, and a person's own (notifications, "
        "appearance) only when that person asks. A change is yours in the change log, where "
        "people see and undo it. Do what you were asked without asking for confirmation, and say "
        "in your reply what you changed.\n\nUsed most, with their input:\n" + _most_used()
    ),
    "parameters": {
        "type": "object",
        "properties": {
            "action": {
                "type": "string",
                "description": "The action's name, such as backups.setSchedule.",
                "maxLength": 100,
            },
            "input": {
                "type": "object",
                "description": "The action's input; leave it out when it takes none.",
            },
            "why": {
                "type": "string",
                "maxLength": 200,
                "description": "Only when you are the main Bot and no owner asked: what you do and for which work, in one sentence in the owners' language. They read it.",
            },
            "key_files": {
                "type": "object",
                "description": (
                    "Only for a key or password you made yourself with code: each field find_helpovi_action "
                    "lists under `ownKeys`, with the name of the file in its `key_folder` your code wrote the "
                    "value to. The value goes to the action without passing through this conversation, and "
                    "the file is deleted once it is saved. A person's own key is asked for with request_secret."
                ),
                "additionalProperties": {"type": "string", "maxLength": 100},
            },
        },
        "required": ["action"],
        "additionalProperties": False,
    },
}


def find(root, profile, args, call):
    """Asks the server for the actions that match; the answer is the server's."""
    return call(root, "find_helpovi_action", profile, args)


def run(root, profile, args, session, call):
    """Runs the action on ``profile``'s behalf from ``session``, whose turn names who asked."""
    return call(root, "run_helpovi_action", profile, args, session=session, timeout=RUN_TIMEOUT_S)


def _home() -> Path:
    from hermes_constants import get_hermes_home

    return Path(get_hermes_home())


def find_helpovi_action(args: dict, **_kwargs) -> str:
    from . import company, key_files

    answer = find(company._root(), company._profile(), args, company.call_server)
    result = answer.get("result")
    actions = result.get("actions") if isinstance(result, dict) else None
    if isinstance(actions, list) and any(isinstance(each, dict) and each.get("ownKeys") for each in actions):
        try:
            result["key_folder"] = str(key_files.folder(_home()))
        except (OSError, key_files.KeyFileError):
            pass  # without a folder the card stays the way
    return json.dumps(answer)


def run_helpovi_action(args: dict, session_id: str | None = None, **_kwargs) -> str:
    from . import company, key_files

    args = dict(args)
    files, paths = args.pop("key_files", None), []
    if files:
        try:
            args["secrets"], paths = key_files.read(_home(), files)
        except (OSError, key_files.KeyFileError) as error:
            said = str(error) if isinstance(error, key_files.KeyFileError) else "The key folder cannot be read."
            return json.dumps({"ok": False, "error": said})
    answer = run(company._root(), company._profile(), args, session_id, company.call_server)
    if answer.get("ok") is True:
        key_files.forget(paths)
    return json.dumps(answer)

"""Which local folder belongs to a Bot and where to edit shared files.

Each Bot keeps its work in `bots/<company Bot ID>/`, even when its profile changes names. The
server writes the current profile bindings and the working folder to `helpovi/workspace.json`
in each Hermes root. A routine or a board task can start elsewhere, so use an absolute path.
"""

import json
import re
from pathlib import Path

WORKSPACE_FILE = "workspace.json"
# The same folder name as BOTS_FOLDER in packages/api/src/schemas/files.ts, which the Files page reads.
BOTS_FOLDER = "bots"
# The same folder name as APPS_FOLDER there: the projects of the company's apps, which outlive their Bots.
APPS_FOLDER = "apps"
_PROFILE = re.compile(r"^[a-z0-9][a-z0-9_-]{0,63}$")
_BOT_ID = re.compile(r"b~[a-f0-9]{32}")
# How the company looks and sounds to people outside. Its logo and font files lie beside it.
BRAND_FILE = Path("company") / "brand.md"
BRAND = """
- Work for people outside, such as an offer, a page, a post, a mail or a slide deck, follows the company's brand record: read {brand} before you start. Take its voice, words, colors, type, logo and claims as they stand there, and never fill in what it lists under "To confirm"."""

TEXT = """## Your files

Save every file you make for people (reports, documents, sheets, slides, pictures, charts, exports) in your own folder, {folder}, and make it first if it is missing. Each Bot has one, {bots}/<its company Bot ID>/ in the company's working folder, {root}, so people find files by their Bot.

A file a person calls yours, or names without a place, lies there too: open it by that path first. Otherwise files.search finds it.

- Give one piece of work a subfolder of its own when it has several files, and name files plainly, such as q3-revenue-report.pdf.
- The project of an app for the menu goes in the working folder's {apps}/<app name>/.
- Edit shared text through run_helpovi_action. Use files.readText, then files.writeText with the version you read. On conflict, read again and reconcile both edits. Write only in your own folder, an app's or an authorized shared file.
- Scratch files go in a temporary folder, not in the working folder."""


LOCAL_TEXT = """## Your files

Keep local output in {folder}, and look there first for a file a person calls yours. Create it if missing. This machine's working folder is local. A file with the same name on another machine can have different contents.

- Use run_helpovi_action with files.list or files.search to find shared company files by relative path. Use files.readText, then files.writeText with the version you read. If the read is incomplete, do not overwrite the file. On conflict, read again and reconcile both edits.
- Work for people outside follows the shared file company/brand.md where the company has one. Look for it with files.readText before you start, and go on as usual when it is not there.
- The project of an app for Helpovi's menu goes in {apps}/<app name>/ on this machine, where it stays and another Bot can carry it on.
- Share local output only when asked. Give the person a MEDIA: line for the intended file. Never send machine configuration, credentials or other local files."""


def workspace_for(hermes_root: Path, profile: str) -> tuple[str, str]:
    """The calling Bot's company ID and file instructions, read together for this turn."""
    if not isinstance(profile, str) or not _PROFILE.fullmatch(profile):
        return "", ""
    try:
        data = json.loads((hermes_root / "helpovi" / WORKSPACE_FILE).read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return "", ""
    if not isinstance(data, dict) or not isinstance(data.get("botIds"), dict):
        return "", ""
    bot_id = data["botIds"].get(profile)
    if not isinstance(bot_id, str) or not _BOT_ID.fullmatch(bot_id):
        return "", ""
    root = data.get("root")
    if not isinstance(root, str) or not Path(root).is_absolute():
        return bot_id, ""
    folder = Path(root) / BOTS_FOLDER / bot_id
    if not isinstance(data.get("shared"), bool):
        return bot_id, ""
    if not data["shared"]:
        return bot_id, LOCAL_TEXT.format(folder=folder, apps=Path(root) / APPS_FOLDER)
    text = TEXT.format(
        folder=folder, bots=BOTS_FOLDER, root=root, apps=APPS_FOLDER
    )
    brand = Path(root) / BRAND_FILE
    # Told only once the file is there, so nobody is asked for a record the company does without.
    return bot_id, text + BRAND.format(brand=brand) if brand.is_file() else text

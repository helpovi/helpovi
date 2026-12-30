"""A chat started afresh, over a real session store: its rows, its file, its search, its cost, its id."""

import importlib.util
import os
import tempfile
import unittest
from pathlib import Path
from unittest import mock

from fastapi import FastAPI
from fastapi.testclient import TestClient

from registrations import module

DASHBOARD = Path(__file__).resolve().parent.parent / "dashboard"


class EarlierRoutesTest(unittest.TestCase):
    def setUp(self):
        self.home = Path(self.enterContext(tempfile.TemporaryDirectory()))
        self.enterContext(mock.patch.dict(os.environ, {"HERMES_HOME": str(self.home)}))
        app = FastAPI()
        for name in ("earlier", "search", "usage"):
            spec = importlib.util.spec_from_file_location(f"helpovi_plugin_{name}", DASHBOARD / f"{name}_routes.py")
            routes = importlib.util.module_from_spec(spec)
            spec.loader.exec_module(routes)
            app.include_router(routes.router)
        self.client = TestClient(app)
        self.owner, self.newest = self.started_afresh()

    def started_afresh(self) -> tuple[str, str]:
        """A chat with two messages in each of three stretches, reset by Hermes's own mutation."""
        from dataclasses import asdict

        from gateway.config import Platform
        from gateway.session import SessionEntry, SessionSource
        from gateway.session_lifecycle import _now
        from gateway.session_policy import build_policy, created_surface
        from persistence.authority.bindings import local_session_id
        from persistence.conversation.messages import NewMessage
        from persistence.sqlite.authority._local import commit_local_session
        from persistence.sqlite.authority._mutation import mutate_runtime_session
        from persistence.sqlite.authority._runtime_ends import begin_runtime_epoch
        from persistence.sqlite.conversation._store.sessions import get_session
        from persistence_assembly import open_persistence, profile_scope

        store = open_persistence(profile_scope(home=self.home))
        try:
            # Hermes's gateway alone starts a chat afresh; its mutation runs on the store under the handle.
            db = store._bound_store().holder()
            epoch = begin_runtime_epoch(db, instance_id="owner")
            owner = local_session_id("profile", "human", "r")
            source = SessionSource(platform=Platform.LOCAL, chat_id=owner, user_id="human", chat_type="dm")
            entry = SessionEntry("local:" + owner, owner, _now(), _now(), origin=source, platform=Platform.LOCAL)
            policy = build_policy(
                {"source": "cli", "cwd": str(self.home), "model": "m", "toolsets": []},
                {"platform_toolsets": {"cli": []}},
                private_secrets={},
            )
            receipt = {
                "profile_id": "profile", "principal_id": "human", "request_id": "r", "session_id": owner,
                "route": entry.session_key, "entry": entry.to_dict(), "policy": asdict(policy),
            }
            commit_local_session(
                db, epoch=epoch, receipt=receipt, client_request=None, created_source=created_surface(policy.source)
            )
            store.sessions.set_title(owner, "Bot Chat")
            session = owner
            for turn in range(3):
                if turn:
                    row = get_session(db, owner)
                    session = mutate_runtime_session(
                        db, epoch=epoch, principal_id="human", session_id=owner, request_id=f"reset-{turn}",
                        operation="reset", expected_revision=row["runtime_revision"],
                        expected_generation=row["runtime_generation"], payload={},
                    )[0]["target_session_id"]
                for role in ("user", "assistant"):
                    store.messages.append(
                        session, NewMessage(role=role, content=f"zebra {role} {turn}", timestamp=10.0 * turn + 10)
                    )
            return owner, session
        finally:
            store.close()

    def post(self, path: str, **fields) -> dict:
        answer = self.client.post(path, json={"profile": "default", **fields})
        self.assertEqual(answer.status_code, 200, answer.text)
        return answer.json()

    def test_the_rows_before_each_fresh_start_are_read_page_by_page(self):
        said = []
        cursor = None
        for _ in range(9):
            page = self.post("/history/earlier", session=self.owner, limit=1, cursor=cursor)
            said = [row.get("text") or row["row_kind"] for row in page["rows"]] + said
            cursor = page["cursor"]
            if not cursor:
                break
        self.assertEqual(
            said, ["zebra user 0", "zebra assistant 0", "fresh_start", "zebra user 1", "zebra assistant 1", "fresh_start"]
        )
        refused = self.client.post(
            "/history/earlier", json={"profile": "default", "session": self.owner, "limit": 1, "cursor": "earlier:1"}
        )
        self.assertEqual(refused.status_code, 400)

    def test_the_file_holds_every_message_under_the_chats_title(self):
        for form in ("md", "html", "json"):
            file = self.post("/history/export", session=self.owner, format=form, redact=True)
            self.assertFalse(file["too_large"])
            for turn in range(3):
                self.assertIn(f"zebra user {turn}", file["content"], form)
            self.assertIn("Bot Chat", file["content"], form)

    def test_a_search_and_the_cost_know_the_chat_by_its_own_id(self):
        found = self.post("/search/passages", query="zebra", sources=["cli"])["passages"]
        self.assertEqual({(each["id"], each["title"]) for each in found}, {(self.owner, "Bot Chat")})
        chats = self.post("/search/chats", sessions=[self.newest, "gone"])["chats"]
        self.assertEqual(chats, {self.newest: {"id": self.owner, "title": "Bot Chat", "archived": False}})
        self.assertEqual(len(self.post("/usage/chat", session=self.owner)["parts"]), 3)

    def test_the_server_hears_of_the_chat_and_not_of_its_newest_part(self):
        channel = module("channel")
        self.assertEqual(channel.conversation_of(self.newest), self.owner)
        self.assertEqual(channel.conversation_of("unknown"), "unknown")


if __name__ == "__main__":
    unittest.main()

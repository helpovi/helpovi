---
id: shared-bot-replies-match-earlier-runs
type: trap
scope:
  - tooling/e2e/**
created: 2026-12-01
verified: 2026-12-31
links:
  - tooling/e2e/specs/smoke/chat-work.spec.ts
  - packages/core/src/chat/timeline.ts
  - tooling/e2e/src/workspaces.ts
tags: []
---

# A reply found by fixed words on a shared development Bot can be an earlier run's

In each smoke workspace ada and bora keep one Bot Chat across runs, so a fake model scenario's fixed reply text (for example 'Here is what I found.') appears once per earlier run. A locator such as log.locator('article').filter({ hasText }).last() matches the newest of those as soon as the message is sent, before the spec's own turn is drawn, so the spec passes vacuously or acts on the wrong reply and fails when its own turn arrives below it.

**Why:** chat-work.spec.ts opened the steps of an earlier run's reply and then checked the new one; the thinking test could pass without its own turn.

**Apply:** Find the spec's own reply: tag the message with a per-run value and read the turn right after it (xpath=following-sibling::div[1]/article), or, while the history read is held, the article after the message still on its way, then follow it by its data-entry, which stays the same from live to stored.

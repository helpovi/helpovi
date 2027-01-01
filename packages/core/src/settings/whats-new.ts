/**
 * One thing a release brought: its title and description as translation keys, and the app page
 * it lives on, if one.
 */
export interface ReleaseNote {
  id: string;
  title: string;
  body: string;
  page: string | null;
}

export interface Release {
  version: string;
  notes: readonly ReleaseNote[];
}

/**
 * Helpovi's releases, newest first: the first entry is the running version, whose notes a release
 * adds with its version bump (a test holds the two together).
 */
export const RELEASES: readonly Release[] = [
  {
    version: "0.5.2",
    notes: [
      {
        id: "app-lock-time",
        title: "settings.whatsNew.notes.appLockTime.title",
        body: "settings.whatsNew.notes.appLockTime.body",
        page: "/settings/security",
      },
    ],
  },
  {
    version: "0.5.1",
    notes: [
      {
        id: "resting-faces",
        title: "settings.whatsNew.notes.restingFaces.title",
        body: "settings.whatsNew.notes.restingFaces.body",
        page: null,
      },
      {
        id: "access-at-home",
        title: "settings.whatsNew.notes.accessAtHome.title",
        body: "settings.whatsNew.notes.accessAtHome.body",
        page: "/settings/remote-access",
      },
    ],
  },
  {
    version: "0.5.0",
    notes: [
      {
        id: "quiet-updates",
        title: "settings.whatsNew.notes.quietUpdates.title",
        body: "settings.whatsNew.notes.quietUpdates.body",
        page: "/settings/server",
      },
      {
        id: "works-locally",
        title: "settings.whatsNew.notes.worksLocally.title",
        body: "settings.whatsNew.notes.worksLocally.body",
        page: null,
      },
      {
        id: "every-device",
        title: "settings.whatsNew.notes.everyDevice.title",
        body: "settings.whatsNew.notes.everyDevice.body",
        page: "/settings/notifications",
      },
      {
        id: "find-settings",
        title: "settings.whatsNew.notes.findSettings.title",
        body: "settings.whatsNew.notes.findSettings.body",
        page: "/settings",
      },
      {
        id: "kept-forms",
        title: "settings.whatsNew.notes.keptForms.title",
        body: "settings.whatsNew.notes.keptForms.body",
        page: null,
      },
      {
        id: "open-source",
        title: "settings.whatsNew.notes.openSource.title",
        body: "settings.whatsNew.notes.openSource.body",
        page: "/settings/about",
      },
    ],
  },
  {
    version: "0.1.6",
    notes: [
      {
        id: "remote-back",
        title: "settings.whatsNew.notes.remoteBack.title",
        body: "settings.whatsNew.notes.remoteBack.body",
        page: null,
      },
    ],
  },
  {
    version: "0.1.5",
    notes: [
      {
        id: "assistants",
        title: "settings.whatsNew.notes.assistantsDoAll.title",
        body: "settings.whatsNew.notes.assistantsDoAll.body",
        page: "/settings/assistants",
      },
      {
        id: "logins-file",
        title: "settings.whatsNew.notes.loginsFile.title",
        body: "settings.whatsNew.notes.loginsFile.body",
        page: null,
      },
      {
        id: "faster-chat",
        title: "settings.whatsNew.notes.fasterChat.title",
        body: "settings.whatsNew.notes.fasterChat.body",
        page: null,
      },
      {
        id: "last-day",
        title: "settings.whatsNew.notes.lastDay.title",
        body: "settings.whatsNew.notes.lastDay.body",
        page: "/routines",
      },
      {
        id: "safe-return",
        title: "settings.whatsNew.notes.safeReturn.title",
        body: "settings.whatsNew.notes.safeReturn.body",
        page: null,
      },
    ],
  },
  {
    version: "0.1.4",
    notes: [
      {
        id: "update-ready",
        title: "settings.whatsNew.notes.updateReady.title",
        body: "settings.whatsNew.notes.updateReady.body",
        page: null,
      },
      {
        id: "own-model",
        title: "settings.whatsNew.notes.ownModel.title",
        body: "settings.whatsNew.notes.ownModel.body",
        page: "/settings/models",
      },
      {
        id: "safer-connections",
        title: "settings.whatsNew.notes.saferConnections.title",
        body: "settings.whatsNew.notes.saferConnections.body",
        page: null,
      },
    ],
  },
  {
    version: "0.1.3",
    notes: [
      {
        id: "one-yes",
        title: "settings.whatsNew.notes.oneYes.title",
        body: "settings.whatsNew.notes.oneYes.body",
        page: "/company/policy",
      },
      {
        id: "finds-and-settles",
        title: "settings.whatsNew.notes.findsAndSettles.title",
        body: "settings.whatsNew.notes.findsAndSettles.body",
        page: null,
      },
      {
        id: "until-done",
        title: "settings.whatsNew.notes.untilDone.title",
        body: "settings.whatsNew.notes.untilDone.body",
        page: null,
      },
      {
        id: "whole-lists",
        title: "settings.whatsNew.notes.wholeLists.title",
        body: "settings.whatsNew.notes.wholeLists.body",
        page: null,
      },
      {
        id: "outside-assistants",
        title: "settings.whatsNew.notes.outsideAssistants.title",
        body: "settings.whatsNew.notes.outsideAssistants.body",
        page: "/settings/assistants",
      },
      {
        id: "fresh-chat",
        title: "settings.whatsNew.notes.freshChat.title",
        body: "settings.whatsNew.notes.freshChat.body",
        page: null,
      },
      {
        id: "workspace-computers",
        title: "settings.whatsNew.notes.workspaceComputers.title",
        body: "settings.whatsNew.notes.workspaceComputers.body",
        page: "/company/policy",
      },
    ],
  },
  {
    version: "0.1.2",
    notes: [
      {
        id: "main-bot-equips",
        title: "settings.whatsNew.notes.mainBotEquips.title",
        body: "settings.whatsNew.notes.mainBotEquips.body",
        page: null,
      },
      {
        id: "owners-read",
        title: "settings.whatsNew.notes.ownersRead.title",
        body: "settings.whatsNew.notes.ownersRead.body",
        page: null,
      },
      {
        id: "bot-plugins",
        title: "settings.whatsNew.notes.botPlugins.title",
        body: "settings.whatsNew.notes.botPlugins.body",
        page: "/company/plugins",
      },
      {
        id: "routine-skill",
        title: "settings.whatsNew.notes.routineSkill.title",
        body: "settings.whatsNew.notes.routineSkill.body",
        page: "/routines",
      },
      {
        id: "work-as-app",
        title: "settings.whatsNew.notes.workAsApp.title",
        body: "settings.whatsNew.notes.workAsApp.body",
        page: null,
      },
      {
        id: "better-way",
        title: "settings.whatsNew.notes.betterWay.title",
        body: "settings.whatsNew.notes.betterWay.body",
        page: null,
      },
      {
        id: "shorter-rules",
        title: "settings.whatsNew.notes.shorterRules.title",
        body: "settings.whatsNew.notes.shorterRules.body",
        page: "/company/rules",
      },
    ],
  },
  {
    version: "0.1.1",
    notes: [
      {
        id: "new-name",
        title: "settings.whatsNew.notes.newName.title",
        body: "settings.whatsNew.notes.newName.body",
        page: null,
      },
      {
        id: "bots-after-restart",
        title: "settings.whatsNew.notes.botsAfterRestart.title",
        body: "settings.whatsNew.notes.botsAfterRestart.body",
        page: null,
      },
      {
        id: "next-step",
        title: "settings.whatsNew.notes.nextStep.title",
        body: "settings.whatsNew.notes.nextStep.body",
        page: "/company/goals",
      },
      {
        id: "second-look",
        title: "settings.whatsNew.notes.secondLook.title",
        body: "settings.whatsNew.notes.secondLook.body",
        page: null,
      },
      {
        id: "left-to-bot",
        title: "settings.whatsNew.notes.leftToBot.title",
        body: "settings.whatsNew.notes.leftToBot.body",
        page: null,
      },
      {
        id: "undo-in-chat",
        title: "settings.whatsNew.notes.undoInChat.title",
        body: "settings.whatsNew.notes.undoInChat.body",
        page: null,
      },
      {
        id: "asks-less",
        title: "settings.whatsNew.notes.asksLess.title",
        body: "settings.whatsNew.notes.asksLess.body",
        page: "/company/usage",
      },
      {
        id: "phone-catches-up",
        title: "settings.whatsNew.notes.phoneCatchesUp.title",
        body: "settings.whatsNew.notes.phoneCatchesUp.body",
        page: null,
      },
    ],
  },
  {
    version: "0.1.0",
    notes: [
      {
        id: "quiet-topics",
        title: "settings.whatsNew.notes.quietTopics.title",
        body: "settings.whatsNew.notes.quietTopics.body",
        page: null,
      },
      {
        id: "bot-mail",
        title: "settings.whatsNew.notes.botMail.title",
        body: "settings.whatsNew.notes.botMail.body",
        page: "/settings/mail",
      },
      {
        id: "meeting-notes",
        title: "settings.whatsNew.notes.meetingNotes.title",
        body: "settings.whatsNew.notes.meetingNotes.body",
        page: null,
      },
      {
        id: "file-versions",
        title: "settings.whatsNew.notes.fileVersions.title",
        body: "settings.whatsNew.notes.fileVersions.body",
        page: null,
      },
      {
        id: "mail-style",
        title: "settings.whatsNew.notes.mailStyle.title",
        body: "settings.whatsNew.notes.mailStyle.body",
        page: "/settings/writing",
      },
      {
        id: "name-things",
        title: "settings.whatsNew.notes.nameThings.title",
        body: "settings.whatsNew.notes.nameThings.body",
        page: null,
      },
    ],
  },
  {
    version: "0.0.8",
    notes: [
      {
        id: "decide-alone",
        title: "settings.whatsNew.notes.decideAlone.title",
        body: "settings.whatsNew.notes.decideAlone.body",
        page: "/company/policy",
      },
      {
        id: "sends-outside",
        title: "settings.whatsNew.notes.sendsOutside.title",
        body: "settings.whatsNew.notes.sendsOutside.body",
        page: "/company/policy",
      },
      {
        id: "people-rights",
        title: "settings.whatsNew.notes.peopleRights.title",
        body: "settings.whatsNew.notes.peopleRights.body",
        page: "/people",
      },
      {
        id: "fresh-data",
        title: "settings.whatsNew.notes.freshData.title",
        body: "settings.whatsNew.notes.freshData.body",
        page: "/company/data",
      },
      {
        id: "routine-checked",
        title: "settings.whatsNew.notes.routineChecked.title",
        body: "settings.whatsNew.notes.routineChecked.body",
        page: null,
      },
      {
        id: "sign-in-code",
        title: "settings.whatsNew.notes.signInCode.title",
        body: "settings.whatsNew.notes.signInCode.body",
        page: "/settings/security",
      },
      {
        id: "own-layout",
        title: "settings.whatsNew.notes.ownLayout.title",
        body: "settings.whatsNew.notes.ownLayout.body",
        page: "/settings/profile",
      },
      {
        id: "menu-bar-panel",
        title: "settings.whatsNew.notes.menuBarPanel.title",
        body: "settings.whatsNew.notes.menuBarPanel.body",
        page: null,
      },
    ],
  },
  {
    version: "0.0.7",
    notes: [
      {
        id: "security-updates",
        title: "settings.whatsNew.notes.securityUpdates.title",
        body: "settings.whatsNew.notes.securityUpdates.body",
        page: "/settings/server",
      },
      {
        id: "bots-call",
        title: "settings.whatsNew.notes.botsCall.title",
        body: "settings.whatsNew.notes.botsCall.body",
        page: "/settings/notifications",
      },
      {
        id: "setup-in-chat",
        title: "settings.whatsNew.notes.setupInChat.title",
        body: "settings.whatsNew.notes.setupInChat.body",
        page: null,
      },
      {
        id: "designed-cards",
        title: "settings.whatsNew.notes.designedCards.title",
        body: "settings.whatsNew.notes.designedCards.body",
        page: "/company/views",
      },
      {
        id: "cards-everywhere",
        title: "settings.whatsNew.notes.cardsEverywhere.title",
        body: "settings.whatsNew.notes.cardsEverywhere.body",
        page: null,
      },
      {
        id: "replies-stay",
        title: "settings.whatsNew.notes.repliesStay.title",
        body: "settings.whatsNew.notes.repliesStay.body",
        page: null,
      },
      {
        id: "on-a-mac",
        title: "settings.whatsNew.notes.onAMac.title",
        body: "settings.whatsNew.notes.onAMac.body",
        page: null,
      },
    ],
  },
  {
    version: "0.0.6",
    notes: [
      {
        id: "pull-to-refresh",
        title: "settings.whatsNew.notes.pullToRefresh.title",
        body: "settings.whatsNew.notes.pullToRefresh.body",
        page: null,
      },
      {
        id: "pages-after-update",
        title: "settings.whatsNew.notes.pagesAfterUpdate.title",
        body: "settings.whatsNew.notes.pagesAfterUpdate.body",
        page: null,
      },
      {
        id: "memory-cap",
        title: "settings.whatsNew.notes.memoryCap.title",
        body: "settings.whatsNew.notes.memoryCap.body",
        page: "/settings/memory",
      },
    ],
  },
  {
    version: "0.0.5",
    notes: [
      {
        id: "note-places",
        title: "settings.whatsNew.notes.notePlaces.title",
        body: "settings.whatsNew.notes.notePlaces.body",
        page: "/settings/notifications",
      },
      {
        id: "memory-format",
        title: "settings.whatsNew.notes.memoryFormat.title",
        body: "settings.whatsNew.notes.memoryFormat.body",
        page: "/settings/memory",
      },
    ],
  },
  {
    version: "0.0.4",
    notes: [
      {
        id: "making-bot",
        title: "settings.whatsNew.notes.makingBot.title",
        body: "settings.whatsNew.notes.makingBot.body",
        page: "/bots/new",
      },
      {
        id: "language-look",
        title: "settings.whatsNew.notes.languageLook.title",
        body: "settings.whatsNew.notes.languageLook.body",
        page: "/settings/profile",
      },
      {
        id: "live-chat",
        title: "settings.whatsNew.notes.liveChat.title",
        body: "settings.whatsNew.notes.liveChat.body",
        page: null,
      },
    ],
  },
  {
    version: "0.0.3",
    notes: [
      {
        id: "pause-all",
        title: "settings.whatsNew.notes.pauseAll.title",
        body: "settings.whatsNew.notes.pauseAll.body",
        page: null,
      },
      {
        id: "for-you",
        title: "settings.whatsNew.notes.forYou.title",
        body: "settings.whatsNew.notes.forYou.body",
        page: "/waiting",
      },
      {
        id: "views",
        title: "settings.whatsNew.notes.views.title",
        body: "settings.whatsNew.notes.views.body",
        page: "/company/views",
      },
      {
        id: "calls",
        title: "settings.whatsNew.notes.calls.title",
        body: "settings.whatsNew.notes.calls.body",
        page: null,
      },
      {
        id: "plan-budget",
        title: "settings.whatsNew.notes.planBudget.title",
        body: "settings.whatsNew.notes.planBudget.body",
        page: "/company/budget",
      },
      {
        id: "restore-backup",
        title: "settings.whatsNew.notes.restoreBackup.title",
        body: "settings.whatsNew.notes.restoreBackup.body",
        page: "/settings/backups",
      },
    ],
  },
  {
    version: "0.0.1",
    notes: [
      {
        id: "usage-history",
        title: "settings.whatsNew.notes.usageHistory.title",
        body: "settings.whatsNew.notes.usageHistory.body",
        page: "/company/usage",
      },
      {
        id: "page-links",
        title: "settings.whatsNew.notes.pageLinks.title",
        body: "settings.whatsNew.notes.pageLinks.body",
        page: null,
      },
      {
        id: "reviews",
        title: "settings.whatsNew.notes.reviews.title",
        body: "settings.whatsNew.notes.reviews.body",
        page: "/company/decisions",
      },
      {
        id: "tasks-line",
        title: "settings.whatsNew.notes.tasksLine.title",
        body: "settings.whatsNew.notes.tasksLine.body",
        page: "/board",
      },
      {
        id: "learning",
        title: "settings.whatsNew.notes.learning.title",
        body: "settings.whatsNew.notes.learning.body",
        page: null,
      },
      {
        id: "file-panel",
        title: "settings.whatsNew.notes.filePanel.title",
        body: "settings.whatsNew.notes.filePanel.body",
        page: null,
      },
    ],
  },
];

/** Orders two `major.minor.patch` versions: negative when `a` is older. */
export function compareVersions(a: string, b: string): number {
  const left = a.split(".").map(Number);
  const right = b.split(".").map(Number);
  for (let index = 0; index < 3; index += 1) {
    const step = (left[index] ?? 0) - (right[index] ?? 0);
    if (step !== 0) return step;
  }
  return 0;
}

/**
 * What a person reads after an update: the releases after the one they last read, up to the
 * running one, newest first. `mark` says the running version should be recorded as read without
 * showing anything: on a first visit, or when the releases in between brought no notes.
 */
export function whatsNewFor(
  current: string,
  seen: string | null,
  releases: readonly Release[] = RELEASES,
): { releases: Release[]; mark: boolean } {
  if (seen === null) return { releases: [], mark: true };
  if (compareVersions(seen, current) >= 0) return { releases: [], mark: false };
  const unread = releases.filter(
    (release) =>
      release.notes.length > 0 &&
      compareVersions(release.version, seen) > 0 &&
      compareVersions(release.version, current) <= 0,
  );
  return { releases: unread, mark: unread.length === 0 };
}

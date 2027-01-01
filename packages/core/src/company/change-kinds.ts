import type { AuditSubject } from "@helpovi/api/schemas/company";

/** What the change log is narrowed by. */
export const CHANGE_KINDS = ["settings", "money", "work", "people"] as const;
export type ChangeKind = (typeof CHANGE_KINDS)[number];

const KIND_OF: Record<AuditSubject, ChangeKind> = {
  policy: "settings",
  instructions: "settings",
  skill: "settings",
  hermesSetting: "settings",
  workPlace: "settings",
  helpoviUpdate: "settings",
  neverRule: "settings",
  autonomy: "settings",
  teamModel: "settings",
  teamPause: "settings",
  initiative: "settings",
  botReach: "settings",
  rule: "settings",
  budget: "money",
  planPrice: "money",
  toolPrice: "money",
  limit: "money",
  goal: "work",
  project: "work",
  workKind: "work",
  dataset: "work",
  answer: "work",
  groupNotes: "work",
  view: "work",
  app: "work",
  appAskLimits: "work",
  appRecord: "work",
  appUpload: "work",
  routine: "work",
  routineEdit: "work",
  cardsArchived: "work",
  member: "people",
  handover: "people",
  owner: "people",
  permissions: "people",
  account: "people",
  botAccess: "people",
  botLink: "people",
  channelOwner: "people",
  channelReader: "people",
  restoredAccess: "people",
  restoredSenders: "people",
  sharedConversation: "people",
  appAudience: "people",
};

/** The records a kind stands for, as the change log is asked for them. */
export const changeSubjects = (kind: ChangeKind): AuditSubject[] =>
  (Object.keys(KIND_OF) as AuditSubject[]).filter((subject) => KIND_OF[subject] === kind);

export const parseChangeKind = (value: unknown): ChangeKind | undefined =>
  CHANGE_KINDS.find((kind) => kind === value);

/** The one kind all of `subjects` belong to, for a page's link to its own part of the log. */
export function changeKindOf(subjects: readonly AuditSubject[]): ChangeKind | undefined {
  const kinds = new Set(subjects.map((subject) => KIND_OF[subject]));
  return kinds.size === 1 ? [...kinds][0] : undefined;
}

/** A tab not heard from in this long has closed, or its computer sleeps (tabs report every 20 s). */
export const TAB_TTL_MS = 50_000;

interface Tab {
  userId: string;
  sessionId: string;
  tab: string;
  /** The notification device the tab's browser signed up as; none while it has them off. */
  device: string | null;
  active: boolean;
  /** The conversation the tab shows in front, as `presenceInputSchema` names it. */
  viewing: string | null;
  /** The person talks with a Bot in it. */
  onCall: boolean;
  seq: number;
  at: number;
}

export interface TabReport {
  tab: string;
  seq: number;
  device?: string;
  active: boolean;
  here: boolean;
  viewing?: string;
  onCall?: true;
}

/**
 * Where each person is, as their tabs say it. A note goes to all of a person's devices, except while
 * its conversation is open in front of them, until the tab falls quiet after two minutes untouched.
 */
export class PresenceBoard {
  private readonly tabs = new Map<string, Tab>();
  /** Tabs that said goodbye, by the number of that goodbye, so a report sent before it stays out. */
  private readonly left = new Map<string, { seq: number; at: number }>();

  constructor(private readonly now: () => number = Date.now) {}

  /** Takes a tab's report; false when it arrives after a later message from that tab. */
  report(userId: string, sessionId: string, report: TabReport): boolean {
    const key = `${userId}\n${report.tab}`;
    if (report.seq <= this.lastSeq(key)) return false;
    this.left.delete(key);
    this.tabs.set(key, {
      userId,
      sessionId,
      tab: report.tab,
      device: report.device ?? null,
      active: report.active,
      viewing: report.viewing ?? null,
      onCall: report.onCall ?? false,
      seq: report.seq,
      at: this.now(),
    });
    return true;
  }

  /** A closed session is no longer evidence that the person saw a note. */
  forget(userId: string, tab: string): void {
    this.tabs.delete(`${userId}\n${tab}`);
  }

  gone(userId: string, tab: string, seq: number): void {
    const key = `${userId}\n${tab}`;
    if (seq <= this.lastSeq(key)) return;
    this.tabs.delete(key);
    this.left.set(key, { seq, at: this.now() });
  }

  /** The number of the last message taken from a tab; goodbyes are kept as long as a live tab. */
  private lastSeq(key: string): number {
    const cutoff = this.now() - TAB_TTL_MS;
    for (const [each, goodbye] of this.left) if (goodbye.at < cutoff) this.left.delete(each);
    return this.tabs.get(key)?.seq ?? this.left.get(key)?.seq ?? -1;
  }

  /** The person's tabs that reported lately; older ones are forgotten. */
  live(userId: string): Tab[] {
    const cutoff = this.now() - TAB_TTL_MS;
    const out: Tab[] = [];
    for (const [key, tab] of this.tabs) {
      if (tab.at < cutoff) this.tabs.delete(key);
      else if (tab.userId === userId) out.push(tab);
    }
    return out;
  }

  /** The people with a live tab. */
  people(): Set<string> {
    const cutoff = this.now() - TAB_TTL_MS;
    const out = new Set<string>();
    for (const [key, tab] of this.tabs) {
      if (tab.at < cutoff) this.tabs.delete(key);
      else out.add(tab.userId);
    }
    return out;
  }

  isActive(userId: string): boolean {
    return this.live(userId).some((tab) => tab.active);
  }

  isOnCall(userId: string): boolean {
    return this.live(userId).some((tab) => tab.onCall);
  }

  /** The person's tabs with this conversation open in front right now. */
  viewers(userId: string, view: string): string[] {
    return this.live(userId)
      .filter((tab) => tab.viewing === view)
      .map((tab) => tab.tab);
  }

  /** Whether the tab has said anything since `at`, its goodbye included. */
  spokeSince(userId: string, tab: string, at: number): boolean {
    const key = `${userId}\n${tab}`;
    return (this.tabs.get(key)?.at ?? -1) > at || (this.left.get(key)?.at ?? -1) > at;
  }

  /** Whether the tab reported lately and has not said goodbye. */
  isLive(userId: string, tab: string): boolean {
    return this.live(userId).some((each) => each.tab === tab);
  }
}

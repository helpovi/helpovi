import type { Database } from "@helpovi/db";
import { hermesStatus } from "@helpovi/hermes";

import type { FullDisk } from "../schemas/repairs";
import type { ServerStatus } from "../schemas/settings";
import { CompanyDesk } from "./desk";
import type { CompanySource } from "./installations";

// A full disk stops every Bot at once and loses what they write, so the owners hear of it before.
// Hermes says how full the disk is. Nothing is kept here: writing would need the room that is gone.

const LOOK_EVERY_MS = 10 * 60_000;
/** Room freed since the warning began, below which it stays: a disk at the limit goes back and forth. */
const FREED = 1.2;

type Disk = ServerStatus["disk"];

/** Keeps since when the server's disk is nearly full. */
export class FullDiskDesk extends CompanyDesk {
  private next = 0;
  private full: (FullDisk & { atFirst: number }) | null = null;

  constructor(
    private readonly read: () => Promise<Disk>,
    clock?: () => number,
  ) {
    super(clock);
  }

  /** The disk while it is nearly full, for the owners; null while there is room. */
  current(): FullDisk | null {
    if (!this.full) return null;
    const { since, level, freeMb, totalMb } = this.full;
    return { since, level, freeMb, totalMb };
  }

  /** Asks Hermes how full the disk is, at most every ten minutes. */
  async look(): Promise<void> {
    const now = this.now();
    if (now < this.next) return;
    this.next = now + LOOK_EVERY_MS;
    const { pressure, freeMb, totalMb } = await this.read();
    // What Hermes cannot read is no sign of room.
    if (pressure === "unknown" || freeMb === null || totalMb === null) return;
    const before = this.full;
    if (pressure === "ok") {
      if (!before) return;
      this.full = freeMb >= before.atFirst * FREED ? null : { ...before, freeMb, totalMb };
    } else {
      // A disk that went from low to almost full is a new warning, also for whoever removed the first.
      const worse = before?.level === "elevated" && pressure === "critical";
      this.full = {
        since: before && !worse ? before.since : now,
        atFirst: before?.atFirst ?? freeMb,
        level: pressure,
        freeMb,
        totalMb,
      };
    }
    if (JSON.stringify(before) !== JSON.stringify(this.full)) this.changed();
  }
}

const desks = new WeakMap<Database, FullDiskDesk>();

/** The one desk of the installation that owns the database. */
export function fullDiskDesk({ db, hermes }: Pick<CompanySource, "db" | "hermes">): FullDiskDesk {
  const known = desks.get(db);
  if (known) return known;
  const desk = new FullDiskDesk(async () => {
    const { disk } = await hermesStatus.readStatus(await hermes());
    return {
      pressure: disk?.pressure ?? "unknown",
      freeMb: disk?.free_mb ?? null,
      totalMb: disk?.total_mb ?? null,
    };
  });
  desks.set(db, desk);
  return desk;
}

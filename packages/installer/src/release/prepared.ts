import { join } from "node:path";

import type { Layout } from "../layout";
import { installedRoot, readPackage, versionFolder } from "../steps/app";
import type { ReleaseManifest } from "./manifest";

/** Where `release` is installed whole under `versions/`, or null. */
export function preparedRoot(layout: Layout, release: ReleaseManifest): string | null {
  const root = installedRoot(layout, versionFolder(release));
  try {
    const { version, builtAt, commit } = readPackage(root);
    return version === release.version && builtAt === release.builtAt && commit === release.commit
      ? root
      : null;
  } catch {
    return null;
  }
}

/** The folder that holds an installed `build`, its packages included. */
export const versionPath = (
  layout: Layout,
  build: { version: string; builtAt: string | null },
): string => join(layout.versions, versionFolder(build));

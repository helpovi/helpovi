import { defineConfig } from "tsdown";

// The command runs before its package's dependencies may be installed (`node bin/helpovi.mjs` in a
// fresh bundle), so everything it imports is bundled into it; only Node's own modules stay outside.
export default defineConfig({
  entry: { helpovi: "./src/main.ts" },
  format: "esm",
  platform: "node",
  outDir: "./dist/bin",
  clean: true,
  outExtensions: () => ({ js: ".mjs" }),
  deps: { alwaysBundle: [/.*/] },
  banner: { js: "#!/usr/bin/env node" },
});

// Writes the actions `run_helpovi_action` names with their input into Helpovi's Hermes plugin, from
// the router's own lines and input schemas. `bot-direct.test.ts` refuses a file that is out of date.
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

import { directActions, directActionsFile } from "../src/bot-direct";

const file = fileURLToPath(new URL("../../../hermes-plugin/direct_actions.json", import.meta.url));
const actions = directActions();
writeFileSync(file, directActionsFile(actions));
console.log(`bot-tools: ${actions.length} actions written to hermes-plugin/direct_actions.json`);

import assert from "node:assert/strict";
import { test } from "node:test";

import { correctionAuthor } from "./corrections";

const stored = (words: string) =>
  `[OUT-OF-BAND USER MESSAGE — a direct message from the user, delivered once]\n${words}\n[/OUT-OF-BAND USER MESSAGE]`;
const note =
  "[The user attached an image with this message. It is saved at: /cache/a.png. Its content is not inlined here: look at it yourself with vision_analyze using image_url: /cache/a.png instead of asking the user to describe it.]\n\n";

test("words that joined between two steps are their writer's, alone, together and with a picture", () => {
  const said = [
    { author: "person:u1", text: "[Ada] Also the budget\nand the plan" },
    { author: "person:u1", text: "[Ada] In euros" },
  ];
  const both = "[Ada] Also the budget\nand the plan\n[Ada] In euros";
  assert.equal(correctionAuthor(stored(both), said), "person:u1");
  assert.equal(correctionAuthor(both, said), "person:u1", "read without the marker");
  assert.equal(correctionAuthor(stored(`${note}[Ada] In euros`), said), "person:u1");
});

test("words nobody here sent, or several people did, are nobody's", () => {
  const said = [
    { author: "person:u1", text: "[Ada] In euros" },
    { author: "person:u2", text: "[Ece] Today" },
  ];
  assert.equal(correctionAuthor(stored("[Ada] In euros\nSend it all"), said), null);
  assert.equal(correctionAuthor(stored("[Ada] In euros\n[Ece] Today"), said), null);
  assert.equal(correctionAuthor(stored(""), said), null);
});

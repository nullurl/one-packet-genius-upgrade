// One Packet, One Genius Upgrade
// A single sentence naming the one upgrade that turns a packet of
// instant noodles into a restaurant-grade bowl.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "Stir a spoonful of chili crisp into the steaming broth and toss until every noodle glistens brick-red, humming with garlic, Sichuan pepper, toasted sesame and slow, fragrant heat.";

function main(): void {
  const target = "/output/entry.txt";
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, entry + "\n", "utf8");
  } catch {
    // Local runs may have no writable /output; printing still shows the entry.
  }
  console.log(entry);
}

main();

// One Packet, One Genius Upgrade: the single best real-world upgrade
// for a packet of instant noodles. The trick is kitchen-tested: save
// the drippings from a roast, freeze them in cubes, and drop one into
// the broth — it melts into glossy, meaty depth no powder sachet can
// fake, and a chef recognises it at once. One cube, one packet —
// the upgrade is a single ingredient, not a shopping list.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Drop a frozen cube of pan drippings into the broth — it melts into glossy, meaty depth no powder sachet can fake.";

const chars = [...line].length;
if (chars < 1 || chars > 180) {
  throw new Error(`entry must be 1-180 characters, got ${chars}`);
}
if (line.includes("\n") || line.trim() !== line) {
  throw new Error("entry must be a single trimmed line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote entry.txt (${chars} characters)`);

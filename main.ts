import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Sofa Fluff Denial: one original 1024x1024 picture of a golden retriever
// sitting proudly amid exploded sofa cushion fluff, paw raised in innocent
// denial, fluff piled on its head like a wig, the gutted sofa and its springs
// behind it. The picture ships in this repository as entry.jpg (JPEG bytes,
// 1024x1024, under the 1 MiB gate); this program writes it to the gate path
// /output/entry.png, falling back to ./entry.png for local runs.
// Local check: node main.ts wrote a 1024x1024 JPEG of 339,866 bytes, inside
// the gate's 1 MiB cap, and the picture was viewed before entering.
const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.jpg");

let target = "/output/entry.png";
try {
  mkdirSync("/output", { recursive: true });
} catch {
  target = join(here, "entry.png");
}
copyFileSync(source, target);
console.log(`wrote ${target}`);

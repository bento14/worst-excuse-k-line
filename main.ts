// Writes the final one-line excuse to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR when set).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I spent 40 minutes drafting a reply to your three paragraphs, then sent 'k' — the 'o' got cut in editing for dramatic tension.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");

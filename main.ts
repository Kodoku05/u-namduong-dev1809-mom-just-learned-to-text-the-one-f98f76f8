// Mom Just Learned to Text: The One-Liner
// Deterministic Node 22 program, standard library only.
// Writes one text message (at most 120 characters) to entry.txt in
// MAKEFUN_OUTPUT_DIR, or /output when that variable is not set.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "SARAH DONT TELL YOUR BROTHER I FOUND HIS VAPE IN THE LAUNDRY. WHY IS THE WHOLE FAMILY IN THIS CHAT?? LOVE MOM X";

const chars = [...LINE].length;
if (chars < 1 || chars > 120 || LINE.trim().length === 0) {
  console.error(`gate: entry.txt must be 1-120 non-blank characters, got ${chars}`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf-8");

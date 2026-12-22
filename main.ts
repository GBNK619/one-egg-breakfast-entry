import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const entry =
  "One egg, upgraded: soft-scrambled in brown butter, over garlic yogurt, chilli crisp, pickled shallot, herbs, and sourdough fried in the same pan.";

function validate(text: string): void {
  if (text.length < 80 || text.length > 199) {
    throw new Error(`Entry must be 80-199 characters, got ${text.length}.`);
  }
  if (/[\r\n\t]/.test(text) || text.includes("  ")) {
    throw new Error("Entry must be a single line with single spaces.");
  }
  if (text !== text.trim()) {
    throw new Error("Entry must be trimmed.");
  }
  if (text.includes("\u2014")) {
    throw new Error("Entry must not contain an em dash.");
  }
}

validate(entry);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), `${entry}\n`, "utf8");

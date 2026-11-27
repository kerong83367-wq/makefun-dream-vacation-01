// One emoji for a dream vacation, saved as a text file.
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const dream = "🏝️";

function checkEmoji(symbol: string): void {
  const graphemes = [
    ...new Intl.Segmenter("en", { granularity: "grapheme" }).segment(symbol),
  ];
  if (graphemes.length !== 1) throw new Error("a dream vacation takes exactly one emoji");
  if (symbol.trim().length === 0) throw new Error("the emoji cannot be blank");
}

checkEmoji(dream);

const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
writeFileSync(resolve(out, "entry.txt"), dream, "utf8");

// Final note: one emoji, sun included, no packing required.

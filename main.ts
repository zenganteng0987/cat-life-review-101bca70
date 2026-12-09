// A cat's one-line review: one star awarded, and the cat keeps it.
import { mkdirSync, writeFileSync } from "node:fs";

const verdictParts: string[] = [
  "200 weekends, one promotion, zero sunbeams, and a lamp pretending it's morning:",
  "one star for your life choices — and that star is mine, for staying.",
];

function renderReview(parts: string[]): string {
  return parts.join(" ") + "\n";
}

const outputDir = "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, renderReview(verdictParts), "utf8");

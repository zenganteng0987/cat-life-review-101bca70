// Four grievances, one star, and a cat who stays anyway.
import { mkdirSync, writeFileSync } from "node:fs";

const grievances: string[] = [
  "200 weekends",
  "one promotion",
  "zero sunbeams",
  "dinner eleven minutes late Tuesday",
];

const verdict = "one star — I'm sitting on it, and staying anyway.";

function composeReview(items: string[], closing: string): string {
  return `${items.join(", ")}: ${closing}\n`;
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", composeReview(grievances, verdict), "utf8");

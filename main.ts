import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { pathToFileURL } from "node:url";

import { count, tag } from "./log.ts";
import { SENTENCE } from "./sentence.ts";

export function validateEntry(text: string): string {
  if (text.length < 1 || text.length > 199) {
    throw new Error(`entry must be 1-199 characters, got ${text.length}`);
  }
  if (text !== text.trimEnd()) {
    throw new Error("entry must not end with whitespace");
  }
  return text;
}

async function run(): Promise<void> {
  const outputPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
  const sentence = validateEntry(SENTENCE);
  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(outputPath, `${sentence}\n`, "utf8");
  console.log(`${tag("makefun")} wrote ${count(sentence.length)} to ${outputPath}`);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  await run();
}
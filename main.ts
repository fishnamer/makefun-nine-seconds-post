/**
 * Entry runner for the make.fun "Nine seconds before the deadline" bounty.
 *
 * The graded artifact is the single X video post named in POST.json. This
 * process only copies that file from the bot directory into the output
 * directory. Node 22, standard library only.
 */

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const POST_FILE = "POST.json";

function envOr(name: string, fallback: string): string {
  const raw = process.env[name];
  if (typeof raw !== "string" || raw.length === 0) {
    return fallback;
  }
  return raw;
}

/** Copy POST.json from the bot directory into the output directory. */
function copyPostFile(botDir: string, outputDir: string): void {
  const source = join(botDir, POST_FILE);
  const destination = join(outputDir, POST_FILE);
  // Create the output directory when the grader has not already made it.
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(source, destination);
}

function main(): void {
  const botDir = envOr("MAKEFUN_BOT_DIR", "/bot");
  const outputDir = envOr("MAKEFUN_OUTPUT_DIR", "/output");
  try {
    copyPostFile(botDir, outputDir);
  } catch (err) {
    const reason = err instanceof Error ? err.message : String(err);
    console.error(`failed to copy ${POST_FILE} into the output directory: ${reason}`);
    process.exit(1);
  }
}

main();

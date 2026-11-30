import { copyFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';

const POST_FILE = 'POST.json';

function envDir(name: string, fallback: string): string {
  const given = process.env[name];
  return given && given.length > 0 ? given : fallback;
}

const botDir = envDir('MAKEFUN_BOT_DIR', '/bot');
const outputDir = envDir('MAKEFUN_OUTPUT_DIR', '/output');

async function copyPostFile(): Promise<void> {
  const fromPath = join(botDir, POST_FILE);
  const toPath = join(outputDir, POST_FILE);
  // The output folder is not guaranteed to exist; create it before the copy.
  await mkdir(outputDir, { recursive: true });
  await copyFile(fromPath, toPath);
}

copyPostFile().catch((err: unknown) => {
  const reason = err instanceof Error ? err.message : String(err);
  console.error(
    `Could not copy ${POST_FILE} from ${botDir} into ${outputDir}: ${reason}`,
  );
  process.exit(1);
});

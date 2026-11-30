import { promises as fs } from 'fs';
import { join } from 'path';
import { fileURLToPath } from 'url';

async function main() {
  const __dirname = fileURLToPath(new URL('.', import.meta.url));
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
  await fs.mkdir(outDir, { recursive: true });
  const src = join(__dirname, 'entry.png');
  const dest = join(outDir, 'entry.png');
  await fs.copyFile(src, dest);
}

main();

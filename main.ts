// Contract: When run with Node, main.ts copies the 'entry.png' in the same directory as this script into the directory specified by the environment variable MAKEFUN_OUTPUT_DIR (default '/output' if not set), creating that directory if necessary. The output file must be byte-for-byte identical to the source. Only Node's standard library may be used—no dependencies.

import { promises as fs } from 'fs';
import * as path from 'path';

async function main() {
  const scriptDir = __dirname;
  const src = path.join(scriptDir, 'entry.png');

  let outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
  // Resolve relative output directory (for e.g. './myfolder')
  if (!path.isAbsolute(outDir)) {
    outDir = path.resolve(process.cwd(), outDir);
  }
  const dest = path.join(outDir, 'entry.png');

  await fs.mkdir(outDir, { recursive: true });
  let data;
  try {
    data = await fs.readFile(src);
  } catch (e) {
    if (e && typeof e === 'object' && 'code' in e && (e as any).code === 'ENOENT') {
      console.error("Error: entry.png not found next to main.js");
      process.exit(2);
    }
    throw e;
  }
  await fs.writeFile(dest, data);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});

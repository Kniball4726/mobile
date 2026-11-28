import { build } from 'esbuild';
import { spawnSync } from 'node:child_process';
import { mkdirSync, rmSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, '..');
const outDir = resolve(rootDir, 'node_modules', '.cache', 'justi-tests');
const outFile = resolve(outDir, 'pos-and-offline.test.mjs');

mkdirSync(outDir, { recursive: true });

try {
  await build({
    entryPoints: [resolve(rootDir, 'src', '__tests__', 'pos-and-offline.test.ts')],
    bundle: true,
    platform: 'node',
    format: 'esm',
    target: 'node22',
    outfile: outFile,
    external: ['node:*'],
  });

  const result = spawnSync(process.execPath, ['--test', outFile], {
    stdio: 'inherit',
  });
  process.exitCode = result.status ?? 1;
} finally {
  rmSync(outDir, { recursive: true, force: true });
}

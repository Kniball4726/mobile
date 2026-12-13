import { build } from 'esbuild';
import { spawnSync } from 'node:child_process';
import { mkdirSync, rmSync } from 'node:fs';
import { basename, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, '..');
const outDir = resolve(rootDir, 'node_modules', '.cache', 'justi-tests');
const testEntries = [
  resolve(rootDir, 'src', '__tests__', 'pos-and-offline.test.ts'),
  resolve(rootDir, 'src', '__tests__', 'master-company-picker.test.ts'),
  resolve(rootDir, 'src', '__tests__', 'environment-indicator.test.ts'),
];

mkdirSync(outDir, { recursive: true });

try {
  const outFiles = [];
  for (const entryPoint of testEntries) {
    const outFile = resolve(
      outDir,
      basename(entryPoint).replace(/\.ts$/, '.mjs'),
    );
    await build({
      entryPoints: [entryPoint],
      bundle: true,
      platform: 'node',
      format: 'esm',
      target: 'node22',
      outfile: outFile,
      external: ['node:*'],
    });
    outFiles.push(outFile);
  }

  const result = spawnSync(process.execPath, ['--test', ...outFiles], {
    stdio: 'inherit',
  });
  process.exitCode = result.status ?? 1;
} finally {
  rmSync(outDir, { recursive: true, force: true });
}

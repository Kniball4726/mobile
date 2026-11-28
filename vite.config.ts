import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig, Plugin } from 'vite';
import react from '@vitejs/plugin-react';

function injectSwBuildVersionPlugin(): Plugin {
  const buildVersion = new Date()
    .toISOString()
    .replace(/[^0-9]/g, '')
    .slice(0, 14);

  return {
    name: 'justimobile-sw-version',
    apply: 'build',
    writeBundle(options) {
      const outDir = options.dir || 'dist';
      const swPath = resolve(outDir, 'sw.js');
      if (!existsSync(swPath)) return;
      const updated = readFileSync(swPath, 'utf8').replace(
        /__SW_VERSION__/g,
        buildVersion,
      );
      writeFileSync(swPath, updated, 'utf8');
    },
  };
}

export default defineConfig({
  plugins: [react(), injectSwBuildVersionPlugin()],
  server: {
    port: 5173,
    host: true,
    allowedHosts: true,
  },
});

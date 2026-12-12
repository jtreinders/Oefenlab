import { defineConfig } from '@playwright/test';
import { fileURLToPath } from 'node:url';

const viewports = {
  desktop: { width: 1440, height: 900 },
  tablet: { width: 768, height: 1024 },
  mobiel: { width: 390, height: 844 },
};

export default defineConfig({
  testMatch: '**/*.spec.mjs',
  workers: 2,
  reporter: [['list'], ['json', { outputFile: 'test-results/resultaten.json' }]],
  use: { baseURL: 'http://127.0.0.1:8766', reducedMotion: 'reduce', trace: 'retain-on-failure' },
  projects: ['chromium', 'firefox', 'webkit'].flatMap(browserName =>
    Object.entries(viewports).map(([device, viewport]) => ({
      name: `${browserName}-${device}`,
      testIgnore: browserName === 'chromium' ? undefined : '**/screenshots.spec.mjs',
      use: { browserName, viewport, hasTouch: device !== 'desktop', deviceScaleFactor: device === 'desktop' ? 1 : 2,
        isMobile: device === 'mobiel' && browserName !== 'firefox' },
    })),
  ),
  webServer: {
    command: 'python3 -m http.server 8766 --bind 127.0.0.1',
    cwd: fileURLToPath(new URL('../../../', import.meta.url)),
    url: 'http://127.0.0.1:8766/bronnen/schaallab/prototype.html',
  },
});

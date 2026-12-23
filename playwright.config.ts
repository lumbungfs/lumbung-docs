import { defineConfig } from '@playwright/test';

const url = 'http://localhost:4175';

export default defineConfig({
  testDir: 'tests',
  outputDir: 'node_modules/.cache/playwright', // screenshots and traces of failed tests
  fullyParallel: true,
  workers: 4,
  reporter: 'list',
  use: {
    baseURL: url,
    channel: 'chrome', // the installed Chrome, nothing to download
    colorScheme: 'light',
    trace: 'retain-on-failure',
  },
  // Tests the finished site, the same files that go online.
  webServer: { command: 'bun run build && bun run preview --port 4175 --strictPort', url, timeout: 60_000 },
});

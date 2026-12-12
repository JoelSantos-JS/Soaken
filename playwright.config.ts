import { defineConfig } from '@playwright/test';

const baseURL = 'http://127.0.0.1:3249';

export default defineConfig({
  testDir: './tests',
  outputDir: '.next/playwright',
  use: {
    baseURL,
    locale: 'pt-BR',
    contextOptions: { reducedMotion: 'reduce' },
    launchOptions: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE ? {
      executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
      args: ['--no-sandbox', '--disable-dev-shm-usage'],
    } : undefined,
  },
  webServer: {
    command: 'npm run start -- --hostname 127.0.0.1 --port 3249',
    url: baseURL,
    env: { NEXT_TELEMETRY_DISABLED: '1' },
  },
});

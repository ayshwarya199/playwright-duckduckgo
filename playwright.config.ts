import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',           // Folder where your test files are
  timeout: 60000,               // 60 seconds per test
  retries: 1,                   // Retry failed tests once
  use: {
    headless: false, 
          
    viewport: { width: 1280, height: 720 }, // Browser window size
    screenshot: 'only-on-failure',         // Screenshot only if test fails
    video: 'retain-on-failure',            // Record video only if test fails
    ignoreHTTPSErrors: true,               // Ignore certificate errors
  },
  reporter: [
    ['list'],                             // Show test progress in terminal
    ['html', { outputFolder: 'playwright-report', open: 'never' }] // HTML report
  ],
});

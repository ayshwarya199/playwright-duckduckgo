import { defineConfig } from '@playwright/test';
import { on } from 'events';
import { urlToHttpOptions } from 'url';

export default defineConfig({
  testDir: './tests',           // Folder where your test files are
  timeout: 60000,               // 60 seconds per test
  retries: 1,                   // Retry failed tests once


use: {
    headless: false,
    viewport: { width: 1280, height: 720 },
    screenshot: 'only-on-failure',
    video: 'on',  // or 'on' for always
    ignoreHTTPSErrors: true,
    launchOptions: { slowMo: 2000},
},
  
  reporter: [
    ['list'],                             // Show test progress in terminal
    ['html', { outputFolder: 'playwright-report', open: 'never' }] // HTML report
  ],
  
});

// @ts-check
import { defineConfig, devices } from '@playwright/test';
import { worker, workers } from 'node:cluster';
import { trace } from 'node:console';
import { permission } from 'node:process';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({
  testDir: './tests',
  retries:2,
  // workers: 3,
  timeout: 30 * 1000,
  expect: {
    timeout: 5000,
  },
  reporter: 'html',
  projects: [{
    name: 'safari',
    use: {
      browserName: 'webkit',
      headless: true,
      screenshot: 'only-on-failure',
      trace: 'only-on-failure',
      ...devices['iPhone 15 Pro Max']
    },
  },
  {
    name: 'chrome',
    use: {
      browserName: 'chromium',
      headless: true,
      screenshot: 'only-on-failure',
      trace: 'retain-on-failure',
      video: 'retain-on-failure',
      ignoreHttpsErrors: true,
      permission: ['geolocation']
      // viewport : {width:720,height:720}
      // ...devices['Moto G4']
    }
  }]
  ,
});
module.exports = config

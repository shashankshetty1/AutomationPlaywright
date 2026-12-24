
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

  // Folder containing all test files
  testDir: './tests',

  // Run tests in parallel
  fullyParallel: true,

  // Prevent test.only from being used in CI
  forbidOnly: !!process.env.CI,

  // Retry failed tests twice only in CI
  retries: process.env.CI ? 2 : 0,

  // Use only one worker in CI
  workers: process.env.CI ? 1 : undefined,

  // Generate HTML test report
  reporter: 'html',

  // Common settings for all browser projects
  use: {
    // Capture trace when a test fails on retry
    trace: 'on-first-retry',

    // Capture screenshot only when a test fails
    screenshot: 'only-on-failure',
  },

//   // Browser and authentication setup
//   projects: [

//     // Setup project: Login and save authentication state                Turned OFF
//     { 
//       name: 'setup',

//       // Run only the storage state setup test
//       testMatch: /Storagestate\.spec\.ts/,

//       // Start without any existing authentication
//       use: {
//         storageState: {
//           cookies: [],
//           origins: [],
//         },
//       },
//     },

//     // Chromium project: Run tests using saved login session
//     {
//       name: 'chromium',

//       use: {
//         ...devices['Desktop Chrome'],

//         // Reuse the authentication state saved by setup
//         storageState: 'test-data/storage.json',
//       },

//       // Run setup project before Chromium tests
//       dependencies: ['setup'],
//     },
//   ],
// });



// Browser and authentication setup                              Turnerd On
projects: [
  {
    name: 'chromium',

    use: {
      ...devices['Desktop Chrome'],

      // Start without a saved authentication session
      storageState: {
        cookies: [],
        origins: [],
      },
    },
  },
],
});

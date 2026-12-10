import { defineConfig, devices } from '@playwright/test';

const apiUrl = 'http://127.0.0.1:4000';
const demoUrl = 'http://127.0.0.1:4001';
const apiPreview = process.env.PLAYWRIGHT_BASE_URL;
const demoPreview = process.env.PLAYWRIGHT_DEMO_BASE_URL;

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  use: { trace: 'retain-on-failure' },
  webServer: [
    ...(apiPreview
      ? []
      : [
          {
            command: 'npm start -- --env burgerMode=api',
            url: apiUrl,
            env: { BURGER_API_URL: 'https://norma.education-services.ru/api' },
            timeout: 120_000
          }
        ]),
    ...(demoPreview
      ? []
      : [
          {
            command: 'npm run start:demo -- --port 4001',
            url: demoUrl,
            timeout: 120_000
          }
        ])
  ],
  projects: [
    {
      name: 'chromium',
      testIgnore: '**/demo.spec.ts',
      use: { ...devices['Desktop Chrome'], baseURL: apiPreview || apiUrl }
    },
    {
      name: 'demo-chromium',
      testMatch: '**/demo.spec.ts',
      use: { ...devices['Desktop Chrome'], baseURL: demoPreview || demoUrl }
    }
  ]
});

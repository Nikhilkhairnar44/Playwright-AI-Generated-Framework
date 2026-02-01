import { defineConfig } from '@playwright/test';
import { env } from './utils/env';

export default defineConfig({
  timeout: 30000,
  use: {
    baseURL: env.baseUrl,
    headless: env.headless,
    viewport: { width: 1280, height: 720 },
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure'
  }
});

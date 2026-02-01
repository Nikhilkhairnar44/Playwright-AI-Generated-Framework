import { Before, After, Status, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium, firefox, webkit, request } from '@playwright/test';
import { env } from '../utils/env';
import { CustomWorld } from '../utils/world';

setDefaultTimeout(60 * 1000);

Before(async function (this: CustomWorld) {
  const browser =
    env.browser === 'firefox' ? firefox :
    env.browser === 'webkit' ? webkit :
    chromium;

  this.browser = await browser.launch({ headless: env.headless });
  this.context = await this.browser.newContext({ baseURL: env.baseUrl });
  this.page = await this.context.newPage();

  this.apiContext = await request.newContext({
    baseURL: env.baseUrl
  });
});

After(async function (this: CustomWorld, scenario) {
  if (scenario.result?.status === Status.FAILED) {
    const screenshot = await this.page.screenshot({ fullPage: true });
    await this.attach(screenshot, 'image/png');
  }

  await this.apiContext.dispose();
  await this.page.close();
  await this.context.close();
  await this.browser.close();
});

import { setWorldConstructor } from '@cucumber/cucumber';
import { Browser, BrowserContext, Page, APIRequestContext } from '@playwright/test';

export class CustomWorld {
  browser!: Browser;
  context!: BrowserContext;
  page!: Page;
  apiContext!: APIRequestContext;
  attach?: (data: Buffer | string, mediaType?: string) => Promise<void> | void;
}

setWorldConstructor(CustomWorld);

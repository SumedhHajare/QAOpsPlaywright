const { chromium } = require('@playwright/test');
const { POManager } = require('../../pageobjects/POManager');
const { Before, After, BeforeStep, AfterStep, Status } = require('@cucumber/cucumber');

Before({tags: "@Regression or @Validation"},async function () {
  this.browser = await chromium.launch({ headless: false });
  this.context = await this.browser.newContext();
  this.page = await this.context.newPage();
  this.poManager = new POManager(this.page);
});

After(async function () {
  await this.page.close();
  await this.context.close();
  await this.browser.close();
  console.log("Test is successfully run and completed");
});

BeforeStep({ tags: "@foo" }, function () {
  // runs only for scenarios tagged @foo
});

AfterStep(async function ({ result }) {
  if (result.status === Status.FAILED) {
    // await this.page.screenshot({ path: `failed-${Date.now()}.png` });
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    await this.page.screenshot({ path: `failed-${timestamp}.png` });
  }
});
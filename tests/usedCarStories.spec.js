import { test, expect } from '@playwright/test';
const UsedCarsPage = require('../pages/UsedCarsPage');
test.setTimeout(60000); 
test.describe('Used Cars Scenario - User Stories Based Tests', () => {
  let page;
  let usedCarsPage;

  test.beforeEach(async ({ browser }) => {
    page = await browser.newPage();
    usedCarsPage = new UsedCarsPage(page);
    await page.goto('https://www.zigwheels.com/');
  });

  test('@Smoke User Story 1: Navigate to Used Cars Section', async () => {
    await usedCarsPage.navigateToUsedCarsPage();
    await expect(page).toHaveURL(/used-car/);
  });

  test('@Smoke User Story 2: Select Chennai City', async () => {
    await usedCarsPage.navigateToUsedCarsPage();
    await usedCarsPage.selectCity('Chennai');
    //await expect(page.getByTitle('Used Cars in Chennai')).toBeVisible();
    await expect(page.locator('//h1[@id="usedcarttlID"]')).toBeVisible();
  });

  test('@Regression User Story 3: Scroll to Popular Models Section', async () => {
    await usedCarsPage.navigateToUsedCarsPage();
    await usedCarsPage.selectCity('Chennai');
    await usedCarsPage.scrollDown();
    await expect(page.locator('//div[@class="zw-sr-shortWrap pt-15"]/div[@class="gsc_thin_scroll"]')).toBeVisible();
  });

  test('@Regression User Story 4: Verify Popular Used Car Models Are Displayed', async () => {
    await usedCarsPage.navigateToUsedCarsPage();
    await usedCarsPage.selectCity('Chennai');
    await usedCarsPage.scrollDown();
    await usedCarsPage.getPopularUsedCarModels();
    // Assertion is inside the method: expect(cleanedPopularModels.length).toBeGreaterThan(0);
  });

  test('@Regression User Story 5: Capture Screenshot of Used Cars Section', async () => {
    await usedCarsPage.navigateToUsedCarsPage();
    await usedCarsPage.selectCity('Chennai');
    await usedCarsPage.scrollDown();
    await page.screenshot({ path: '../screenshots/usedCarsSection.png' });
  });

  test.afterEach(async () => {
    await page.close();
  });
});

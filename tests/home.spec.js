import { test, expect } from '@playwright/test';
import { Home } from '../pages/HomePage';
test.setTimeout(60000);
test.describe('ZigWheels Home Page Tests', () => {
  let homePage;

  test.beforeEach(async ({ page }) => {
    homePage = new Home(page);
    await homePage.goto();
  });

  test('@Smoke should navigate to ZigWheels homepage', async ({ page }) => {
    const home = new Home(page);
    await home.goto();
    await expect(page).toHaveURL('https://www.zigwheels.com/');
  });

  test('@Smoke should verify News & Reviews is visible', async ({ page }) => {
    const home = new Home(page);
    await home.goto();
    await page.getByText('NEWS & REVIEWS').click();
    await page.getByRole('link', { name: 'Auto News' }).click();   // //*[@id="headerNewVNavWrap"]/nav/ul/li[1]/span
    await page.goto('https://www.zigwheels.com/');
  });

  // test('should verify Fuel Type is visible', async ({ page }) => {
  //   const home = new Home(page);
  //   await home.goto();
  //   await page.getByText('Fuel Type', { exact: true }).click(); // /html/body/div[7]/div[1]/div[1]/div/ul/li[3]
  //   await page.getByRole('link', { name: 'Best Petrol Cars' }).click();
  //   await page.goto('https://www.zigwheels.com/');
  // });

  test('Login button should be enabled', async ({ page }) => {
    const home = new Home(page);
    await home.goto();
    await page.locator('#forum_login_title_lg').click();
    await page.locator('#report_submit_close_login').click();
    await page.goto('https://www.zigwheels.com/');
});


  test('@Regression should ensure electric Bikes tab is clickable', async ({ page }) => {
    const home = new Home(page);
    await home.goto();
    await page.locator('#electric-bikes').click();
    await page.goto('https://www.zigwheels.com/');
  });

test.afterEach(async ({ page }) => {
  await page.close();
});
});
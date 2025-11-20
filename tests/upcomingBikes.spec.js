// Import test and expect functions from Playwright
import { test, expect } from '@playwright/test';
 
// Import page objects
import { Home } from '../pages/HomePage';
import { UpcomingBikesPage } from '../pages/UpcomingBikesPage';
 test.setTimeout(60000);  
let page;
let homePage;
let upcomingBikesPage;
 
test.describe('Upcoming Bikes Test Suite', () => {
 
  test.beforeAll(async ({ browser }) => {
    page = await browser.newPage();
    homePage = new Home(page);
    upcomingBikesPage = new UpcomingBikesPage(page);
  });
 
  test('@Regression Verify Upcoming Honda Bikes Details', async () => {
    await homePage.goto();
    await homePage.clickUpcomingBikesTab();
    await upcomingBikesPage.clickAllUpcomingBikesLink();
    await upcomingBikesPage.selectBrand('Honda');
    await upcomingBikesPage.getBikeDetails();
  });
 
  test('@Smoke Verify Upcoming Honda Bikes Are Displayed', async () => {
    await homePage.goto();
    await homePage.clickUpcomingBikesTab();
    await upcomingBikesPage.clickAllUpcomingBikesLink();
    await upcomingBikesPage.selectBrand('Honda');
 
    const bikeDetails = await upcomingBikesPage.getBikeDetails();
    expect(Array.isArray(bikeDetails)).toBe(true);
    expect(bikeDetails.length).toBeGreaterThan(0);
  });
 
  test('@Regression Verify Bike Details Contain Price and Launch Date', async () => {
    await homePage.goto();
    await homePage.clickUpcomingBikesTab();
    await upcomingBikesPage.clickAllUpcomingBikesLink();
    await upcomingBikesPage.selectBrand('Honda');
 
    const bikeDetails = await upcomingBikesPage.getBikeDetails();
    for (const bike of bikeDetails) {
      expect(typeof bike.price).toBe('string');
      expect(bike.price).toMatch(/(₹|Rs\.)\s?\d+/);
 
      expect(typeof bike.launchDates).toBe('string');
      expect(bike.launchDates).toMatch(/\d{4}/);
    }
  });
 
  test('@Smoke Verify Selected Bike Brand is Honda', async () => {
    await homePage.goto();
    await homePage.clickUpcomingBikesTab();
    await upcomingBikesPage.clickAllUpcomingBikesLink();
    await upcomingBikesPage.selectBrand('Honda');
 
    const selectedBrand = page.locator('#carModels');
    await expect(selectedBrand).toHaveText(/Honda/i);
  });
 
  test('@Regression Verify All Listed Bikes Belong to Selected Brand - Honda', async () => {
    await homePage.goto();
    await homePage.clickUpcomingBikesTab();
    await upcomingBikesPage.clickAllUpcomingBikesLink();
    await upcomingBikesPage.selectBrand('Honda');
 
    const bikeDetails = await upcomingBikesPage.getBikeDetails();
    expect(Array.isArray(bikeDetails)).toBe(true);
    expect(bikeDetails.length).toBeGreaterThan(0);
 
    for (const bike of bikeDetails) {
      expect(bike.name).toBeTruthy();
      expect(bike.name).toMatch(/Honda/i);
    }
  });
 
  test.afterEach(async () => {
    await page.locator('.col-lg-2').first().click();
    await page.screenshot({ path: './screenshots/homePage.png' });
    await page.waitForTimeout(2000);
  });
});
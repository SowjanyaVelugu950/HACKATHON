import { expect } from '@playwright/test';
import { HomePageLocators } from '../locators/HomePageLocators';

export class Home {
  constructor(page) {
    this.page = page;
    this.url = 'https://www.zigwheels.com/';
    
    // Use locators from the separate file
    this.upcomingBikesTab = page.locator(HomePageLocators.bikeTabs).getByText(HomePageLocators.upcomingBikesText);
  }

  async goto() {
    await this.page.goto(this.url);
    await expect(this.page).toHaveURL(this.url);
  }

  async clickUpcomingBikesTab() {
    await this.upcomingBikesTab.scrollIntoViewIfNeeded();
    await this.page.waitForTimeout(2000);
    await this.upcomingBikesTab.click();
    await this.page.waitForTimeout(2000);
  }
}
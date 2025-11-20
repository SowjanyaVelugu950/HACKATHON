
import { expect } from '@playwright/test';
import { UsedCarsPageLocators } from '../locators/UsedCarsPageLocators';
const fs = require('fs');
const path = require('path');

class UsedCarsPage {
  constructor(page) {
    this.page = page;

    this.usedCarsNavLink = page.locator(UsedCarsPageLocators.usedCarsNavLink);
    this.usedCarsSubNavLink = page.locator(UsedCarsPageLocators.usedCarsSubNavLink);
    this.popularModelList = UsedCarsPageLocators.popularModelList;
    this.scrollLocator = UsedCarsPageLocators.scrollLocatorXPath;
  }

  async navigateToUsedCarsPage() {
    await this.usedCarsNavLink.click();
    await this.usedCarsSubNavLink.click();
  }

  async selectCity(cityName) {
    await this.page.getByTitle(cityName).click();
    await this.page.waitForTimeout(2000);
  }

  async scrollDown() {
    const scrollElement = this.page.locator(this.scrollLocator);
    await scrollElement.scrollIntoViewIfNeeded();
    await this.page.waitForTimeout(2000);
    await expect(scrollElement).toBeVisible();
  }

  async getPopularUsedCarModels() {
    const resultPopular = await this.page.$(this.popularModelList);
    const resultListName = await resultPopular.$$('label');

    const result = [];
    for (const name of resultListName) {
      const x = await name.textContent();
      result.push(x);
    }

    const cleanedPopularModels = result.map(model => model.trim());
    const filepath = path.join(__dirname, '..', 'Result/used_cars.json');
    const popularModelsDict = { "Popular Used Car Models in Chennai": cleanedPopularModels };
    fs.writeFileSync(filepath, JSON.stringify(popularModelsDict, null, 4));

    expect(cleanedPopularModels.length).toBeGreaterThan(0);
  }
}

module.exports = UsedCarsPage;
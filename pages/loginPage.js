
import { expect } from '@playwright/test';
import { LoginPageLocators } from '../locators/LoginPageLocators';

export class LoginPage {
  constructor(page) {
    this.page = page;
    this.loginIcon = page.locator(LoginPageLocators.loginIcon);
    this.googleLoginButton = page.getByText(LoginPageLocators.googleLoginButtonText);
    this.emailInput = LoginPageLocators.emailInputLabel;
    this.nextButton = LoginPageLocators.nextButtonText;
    this.errorMessageLocator = LoginPageLocators.errorMessageLocator;
    this.closeButton = page.locator(LoginPageLocators.closeButton);
    this.passwordField = page.locator(LoginPageLocators.passwordField);
  }

  async navigateToHomePage() {
    await this.page.goto('https://www.zigwheels.com/');
    expect(this.page).toHaveURL('https://www.zigwheels.com/');
  }

  async clickLoginIcon() {
    await expect(this.loginIcon).toBeVisible();
    await this.loginIcon.click();
    // await this.page.waitForTimeout(2000);
  }

  async clickGoogleLogin() {
    await expect(this.googleLoginButton).toBeVisible();

    const [popup] = await Promise.all([
      this.page.waitForEvent('popup').catch(() => null),
      this.googleLoginButton.click()
    ]);

    this.popupPage = popup || this.page;
    await this.popupPage.waitForLoadState();
  }

  async enterEmail(email) {
    const emailField = this.popupPage.getByLabel(this.emailInput);
    await expect(emailField).toBeVisible();
    await expect(emailField).toBeEnabled();
    await expect(emailField).toBeEmpty();
    await expect(emailField).toBeEditable();

    await emailField.type(email);
    await expect(emailField).toHaveValue(email);
    await this.popupPage.waitForTimeout(2000);
  }

  async clickNext() {
    if (this.popupPage && !this.popupPage.isClosed()) {
      try {
        await this.popupPage.waitForSelector(`text=${this.nextButton}`, { state: 'visible', timeout: 5000 });
        await this.popupPage.getByText(this.nextButton).click();
        await this.popupPage.waitForTimeout(2000);
      } catch (error) {
        console.error('Error clicking Next button:', error);
      }
    } else {
      console.warn('popupPage is not available or already closed.');
    }
  }

  async captureErrorMessageScreenshot(path) {
    await this.popupPage.waitForSelector(this.errorMessageLocator, { visible: true, timeout: 50000 });
    await this.popupPage.locator(this.errorMessageLocator).screenshot({ path });
  }

  async getForgotEmailLink() {
    return this.popupPage.locator(LoginPageLocators.forgotEmailButtonXPath);
  }

  async closePopups() {
    await this.popupPage.close();
    await this.closeButton.click();
    await expect(this.page.locator(LoginPageLocators.closeButton)).not.toBeVisible();
  }

  async enterPassword(password) {
    await this.passwordField.fill(password);
  }
};
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { Home } from '../pages/HomePage';
 test.setTimeout(60000);
test.describe('Login Scenarios', () => {
 
  test('@Regression US3:T1:loginvalid', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigateToHomePage();
    await loginPage.clickLoginIcon();
    await loginPage.clickGoogleLogin();
    await loginPage.enterEmail('team@4');
    await loginPage.clickNext();
    await loginPage.captureErrorMessageScreenshot('./screenshots/login_invalid_email.png');
    await loginPage.closePopups();
  });
 
  test('@Regression US3:T2:loginvalidphoneNUMBER', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigateToHomePage();
    await loginPage.clickLoginIcon();
    await loginPage.clickGoogleLogin();
    await loginPage.enterEmail('1@112344657');
    await loginPage.clickNext();
    await loginPage.captureErrorMessageScreenshot('./screenshots/login_invalid_phone.png');
    await loginPage.closePopups();
  });
 
  test('@Smoke US3:T3:Login page loads correctly', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigateToHomePage();
    await loginPage.clickLoginIcon();
    await expect(loginPage.googleLoginButton).toBeVisible();
    await expect(page.getByText('Facebook')).toBeVisible();
  });
 
  test('@Regression US3:T4:Clicking Next without entering email shows error', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigateToHomePage();
    await loginPage.clickLoginIcon();
    await loginPage.clickGoogleLogin();
    await loginPage.clickNext();
    await loginPage.captureErrorMessageScreenshot('./screenshots/empty-email-error.png');
    await expect(loginPage.popupPage.locator(loginPage.errorMessageLocator)).toBeVisible();
    await loginPage.closePopups();
  });
 
  test('@Smoke US3:T5:Verify "Forgot email?" link is visible in Google login popup', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigateToHomePage();
    await loginPage.clickLoginIcon();
    await loginPage.clickGoogleLogin();
    const forgotEmailLink = await loginPage.getForgotEmailLink();
    await expect(forgotEmailLink).toBeVisible();
    await loginPage.closePopups();
  });
 
  // Optional cleanup after each login test
  test.afterEach(async ({ page }) => {
  //await page.screenshot({ path: './screenshots/post-login.png' });
  await page.close();

  });
 
});
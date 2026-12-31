const { test, expect } = require('@playwright/test');
const loginCases = require('../testdata/practice-login.json');

const loginUrl = 'https://practicetestautomation.com/practice-test-login/';

for (const loginCase of loginCases) {
  test(`login DDT: ${loginCase.name}`, async ({ page }) => {
    await page.goto(loginUrl);
    await page.locator('#username').fill(loginCase.username);
    await page.locator('#password').fill(loginCase.password);
    await page.locator('#submit').click();

    if (loginCase.expectedResult === 'success') {
      await expect(page).toHaveURL(/\/logged-in-successfully\/?$/);
      await expect(page.getByRole('heading', { name: 'Logged In Successfully' })).toBeVisible();
      await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible();
    } else {
      await expect(page).toHaveURL(loginUrl);
      await expect(page.locator('#error')).toHaveText(loginCase.expectedMessage);
    }
  });
}

test('logout returns to the login page', async ({ page }) => {
  await page.goto(loginUrl);
  await page.locator('#username').fill('student');
  await page.locator('#password').fill('Password123');
  await page.locator('#submit').click();
  await expect(page).toHaveURL(/\/logged-in-successfully\/?$/);

  await page.getByRole('link', { name: 'Log out' }).click();

  await expect(page).toHaveURL(loginUrl);
  await expect(page.getByRole('heading', { name: 'Test login' })).toBeVisible();
  await expect(page.locator('#username')).toBeVisible();
  await expect(page.locator('#password')).toBeVisible();
});
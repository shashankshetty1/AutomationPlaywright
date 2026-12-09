import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import testData from '../test-data/testdata.json';

test('Login with valid credentials', async ({ page }) => {

    // Create LoginPage object
    const loginPage = new LoginPage(page);

    // Open login page
    await loginPage.open();

    // Login
    await loginPage.login(testData.validCredentials.username, testData.validCredentials.password);

    // Verify dashboard
    await expect(page).toHaveURL(
        'https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index'
    );

});

test('Login with invalid credentials', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.open();

    await loginPage.login(
        testData.invalidCredentials.username,
        testData.invalidCredentials.password
    );

    await expect(loginPage.errorMessage)
        .toBeVisible();

    await expect(loginPage.errorSymbol)
        .toBeVisible();

    await expect(loginPage.errorMessage)
        .toHaveText('Invalid credentials');

});










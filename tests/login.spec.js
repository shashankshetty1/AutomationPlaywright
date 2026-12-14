import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
<<<<<<< HEAD
import testData from '../test-data/testdata.json';
=======
import testdata from '../test-data/testdata.json';

>>>>>>> 61a2ffac43857342e9963735e39ba085fabf7c9b

test('Login with valid credentials', async ({ page }) => {

    // Create LoginPage object
    const loginPage = new LoginPage(page);

    // Open login page
    await loginPage.open();

    // Login
<<<<<<< HEAD
    await loginPage.login(testData.validCredentials.username, testData.validCredentials.password);
=======
    await loginPage.login(testdata.validUser.username, testdata.validUser.password);
>>>>>>> 61a2ffac43857342e9963735e39ba085fabf7c9b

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










import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import testdata from '../test-data/testdata.json';


test('Login with valid credentials', async ({ page }) => {

    // Create LoginPage object
    const loginPage = new LoginPage(page);

    // Open login page
    await loginPage.open();

    // Login
    await loginPage.login(testdata.validUser.username, testdata.validUser.password);

    // Verify dashboard
    await expect(page).toHaveURL(
        'https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index'
    );

});










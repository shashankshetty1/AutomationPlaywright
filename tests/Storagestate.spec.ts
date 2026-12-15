
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import testdata from '../test-data/testdata.json';

// Creating the Storage State
test("Creating the StorageState", async ({ page }) => {

    // Login to application
 const loginPage = new LoginPage(page);    

 // Open login page
    await loginPage.open();

    await loginPage.login(testdata.validUser.username, testdata.validUser.password);
   
    await expect(page).toHaveURL(
        'https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index'
    );

    //storage state
    await page.context().storageState({ path: 'test-data/storage.json' });

});
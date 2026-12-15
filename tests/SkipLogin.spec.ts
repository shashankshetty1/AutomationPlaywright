
import { test, expect } from '@playwright/test';


test("Skipping Login using StorageState", async ({ page }) => {

    // Use the storage state to skip login  
    
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index'); 
     

    await page.waitForTimeout(2000); // Wait for 2 seconds to ensure the page is fully loaded
 
    await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');        

})


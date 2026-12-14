
import { test, expect } from '@playwright/test';

// Creating the Storage State
test("Creating the StorageState", async ({ page }) => {

    // Login to application
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    await page.getByPlaceholder("Username").fill("Admin");

    await page.getByPlaceholder("Password").fill("admin123");

    await page.getByRole("button", { name: "Login" }).click();


    // Wait for the application to load
    await page.waitForLoadState("networkidle");
    

    // Save the storage state to a file

    await page.context().storageState({ path: "storageState.json" });

});

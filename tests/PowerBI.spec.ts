
import { test, expect } from '@playwright/test';

import { BigQuery } from '@google-cloud/bigquery';

const bigquery = new BigQuery({
    projectId: process.env.GCP_PROJECT_ID
});

test('Power BI - Executive Dashboard and Biosolids T&D Validation', async ({ page }) => {

     test.setTimeout(180000); // 3 minutes

    // ==========================================
    // 1. Open Power BI and Login
    // ==========================================

    await page.goto(
        'https://app.powerbi.com/singleSignOn?ctid=c4ad28ac-0163-4979-96e0-cfdb5a29b702&experience=power-bi&ru=https%3A%2F%2Fapp.powerbi.com%2Fgroups%2Fme%2Fapps%2F235db2ff-7807-48d8-8927-c01fc32e9c66%2Freports%2F1f30586a-653c-4b7f-ac8a-2567ec422291%2Fd61aa53f3698408b0090%3Fctid%3Dc4ad28ac-0163-4979-96e0-cfdb5a29b702%26experience%3Dpower-bi%26noSignUpCheck%3D1'
    );

    await page.getByRole('textbox', { name: 'Enter email' })
        .fill('shashank.shetty@veolia.com');

    await page.getByRole('button', { name: 'Submit' }).click();

    // Password step
    await page.locator('#i0118').fill('Leomessi@636112');
    await page.locator('#idSIButton9').press('Enter');

     // Wait for Microsoft MFA approval
    console.log('Waiting for Microsoft Authenticator approval...');

     // Manually approve the request on your phone
    // Playwright will wait for successful authentication

    await page.waitForURL(
        url => url.hostname === 'app.powerbi.com',
        { timeout: 120000 }
    );

    console.log('MFA successful. Power BI login completed.');

    ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

    await expect( page.getByRole('button', { name: /Cost Effective - Biosolids T&D/ })).toBeVisible({ timeout: 60000 });

    await page.getByRole('button', { name: 'Cost Effective - Biosolids T&D' }).click();

    // Wait for the dashboard to load
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(10000); // Wait for 5 seconds to ensure all elements are loaded

    console.log("Dashboard loaded successfully");

 ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

    await page.getByTestId('slicer-dropdown').nth(1).click();
    await page.locator('span').filter({ hasText: '2026' }).click();

    // Open Month slicer
const monthSlicer = page.locator(
    '[role="combobox"][aria-label="MonthNameShort"]:visible'
).first();

await expect(monthSlicer).toBeVisible({ timeout: 30000 });
await monthSlicer.click();

// Select December
await page.getByText('Dec', { exact: true }).last().click();

 ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

    const locator = page.locator("body > div:nth-child(1) > root:nth-child(1) > mat-sidenav-container:nth-child(5) > mat-sidenav-content:nth-child(2) > tri-shell-panel-outlet:nth-child(3) > tri-item-renderer-panel:nth-child(1) > tri-extension-panel-outlet:nth-child(1) > mat-sidenav-container:nth-child(1) > mat-sidenav-content:nth-child(2) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > tri-shell:nth-child(2) > tri-item-renderer:nth-child(1) > tri-extension-page-outlet:nth-child(1) > div:nth-child(2) > report:nth-child(2) > exploration-container:nth-child(1) > div:nth-child(1) > div:nth-child(1) > docking-container:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > exploration-host:nth-child(1) > div:nth-child(1) > div:nth-child(2) > exploration:nth-child(1) > div:nth-child(1) > explore-canvas:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(3) > div:nth-child(2) > visual-container-repeat:nth-child(3) > visual-container:nth-child(42) > transform:nth-child(1) > div:nth-child(1) > div:nth-child(6) > div:nth-child(1) > div:nth-child(1) > visual-modern:nth-child(1) > div:nth-child(1) > svg:nth-child(2) > g:nth-child(1) > text:nth-child(1)");

    const content = await locator.textContent();

    console.log("Extracted Content:", content);


// ==================================================================================================================================================================================================================
// BigQuery Connection Test
// ==================================================================================================================================================================================================================

const query = `
    SELECT 1 AS connection_test
`;

const [rows] = await bigquery.query({
    query: query
});

console.log("BigQuery Connection:", rows[0].connection_test);

expect(Number(rows[0].connection_test)).toBe(1);

console.log("BigQuery connection successful!");

});

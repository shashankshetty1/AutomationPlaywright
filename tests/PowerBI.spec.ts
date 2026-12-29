
import { test, expect } from '@playwright/test';

import { BigQuery } from '@google-cloud/bigquery';
import fs from 'fs';
import path from 'path';
const bigquery = new BigQuery({
    projectId: 'us-eng-vna-leapfocc-dev'
})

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
await page.getByText('Dec', { exact: true }).click();

 ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

    const locator = page.locator("body > div:nth-child(1) > root:nth-child(1) > mat-sidenav-container:nth-child(5) > mat-sidenav-content:nth-child(2) > tri-shell-panel-outlet:nth-child(3) > tri-item-renderer-panel:nth-child(1) > tri-extension-panel-outlet:nth-child(1) > mat-sidenav-container:nth-child(1) > mat-sidenav-content:nth-child(2) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > tri-shell:nth-child(2) > tri-item-renderer:nth-child(1) > tri-extension-page-outlet:nth-child(1) > div:nth-child(2) > report:nth-child(2) > exploration-container:nth-child(1) > div:nth-child(1) > div:nth-child(1) > docking-container:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3) > exploration-host:nth-child(1) > div:nth-child(1) > div:nth-child(2) > exploration:nth-child(1) > div:nth-child(1) > explore-canvas:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(3) > div:nth-child(2) > visual-container-repeat:nth-child(3) > visual-container:nth-child(42) > transform:nth-child(1) > div:nth-child(1) > div:nth-child(6) > div:nth-child(1) > div:nth-child(1) > visual-modern:nth-child(1) > div:nth-child(1) > svg:nth-child(2) > g:nth-child(1) > text:nth-child(1)");

    const content0 = await locator.textContent();

    console.log("Extracted Content:", content0);

//////////////////////////////////////////////////////////////////////////
// ==========================================
//  BigQuery - Fetch December 2026 Actual
// ==========================================
// Read BigQuery JSON results
const resultPath = path.join(
    process.cwd(),
    'test-data',
    'biosolids_result.json'
);

const bigQueryRows = JSON.parse(
    fs.readFileSync(resultPath, 'utf8')
);

// Get December 2026 record
const decemberData = bigQueryRows.find(
    (row: any) => Number(row.Month) === 202612
);

if (!decemberData) {
    throw new Error('December 2026 data not found in BigQuery JSON');
}

// Expected BigQuery values
const monthlyActual = Number(decemberData.Monthly_Actual);
const cumulativeActual = Number(decemberData.Cumulative_Actual);

// Convert Power BI display value into a number
function parsePowerBIValue(value: string | null): number {
    if (!value) {
        throw new Error('Power BI content is empty');
    }

    const isNegative = value.includes('(') && value.includes(')');
    const cleanedValue = value
        .replace(/[,$()\s]/g, '')
        .toUpperCase();

    let number = parseFloat(cleanedValue);

    if (cleanedValue.endsWith('M')) {
        number *= 1000000;
    } else if (cleanedValue.endsWith('K')) {
        number *= 1000;
    }

    return isNegative ? -number : number;
}

const powerBIValue = parsePowerBIValue(content0);

// Allow 50,000 difference for values displayed rounded to 1 decimal M
const tolerance = 50000;

function validateKPI(
    metricName: string,
    expectedValue: number
) {
    const difference = Math.abs(powerBIValue - expectedValue);
    const status = difference <= tolerance ? 'PASS' : 'FAIL';

    console.log(`\n${metricName} Validation: ${status}`);
    console.log(`Power BI Value: ${powerBIValue}`);
    console.log(`BigQuery Value: ${expectedValue}`);
    console.log(`Difference: ${difference}`);

    console.log(
        status === 'PASS'
            ? `STATEMENT: Power BI ${metricName} matches the BigQuery December 2026 value.`
            : `STATEMENT: Power BI ${metricName} does not match the BigQuery December 2026 value.`
    );

    return status;
}

console.log('\n========== BIOSOLIDS KPI VALIDATION ==========');

console.log('December Monthly Actual:', monthlyActual);
console.log('December Cumulative Actual:', cumulativeActual);

const monthlyStatus = validateKPI(
    'Monthly Actual',
    monthlyActual
);

const cumulativeStatus = validateKPI(
    'Cumulative Actual',
    cumulativeActual
);

console.log('\n========== FINAL VALIDATION RESULT ==========');
console.log('Monthly Actual:', monthlyStatus);
console.log('Cumulative Actual:', cumulativeStatus);

});

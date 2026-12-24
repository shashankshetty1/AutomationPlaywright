
import { test, expect } from '@playwright/test';

test('Power BI - Executive Dashboard and Biosolids T&D Validation', async ({ page }) => {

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


    // ==========================================
    // 2. Navigate to Power BI Report
    // ==========================================

    await page.goto(
        'https://app.powerbi.com/groups/me/apps/235db2ff-7807-48d8-8927-c01fc32e9c66/reports/1f30586a-653c-4b7f-ac8a-2567ec422291/d61aa53f3698408b0090?ctid=c4ad28ac-0163-4979-96e0-cfdb5a29b702&experience=power-bi'
    );

    // Select Executive Dashboard
    await page.getByRole('button', { name: 'Executive Dashboard' }).click();

    // Select Biosolids T&D Dashboard
    await page.getByRole('button', { name: 'Cost Effective - Biosolids T&D' }).click();


    // ==========================================
    // 3. Interact with Month Slicer
    // ==========================================

    const monthSlicer = page.getByRole('group').filter({
        hasText: 'MonthNameShort(Not yet applied) Dec'
    });

    await monthSlicer.getByTestId('slicer-dropdown').click();

    // Select December
    await page.locator(
        'div:nth-child(2) > .slicerItemContainer > .slicerCheckbox > .glyphicon'
    ).click();

    // Select February
    const februarySlicer = page.getByRole('group').filter({
        hasText: 'MonthNameShort(Not yet applied) Feb'
    });

    await februarySlicer.getByTestId('slicer-dropdown').click();

    await page.locator(
        'div:nth-child(8) > .slicerItemContainer > .slicerCheckbox > .glyphicon'
    ).click();


    // ==========================================
    // 4. Interact with Dashboard Visual
    // ==========================================

    const dashboardVisual = page.locator(
        '#container4324a88f-f9d3-9eed-8d1e-429c501050b7 > .tile > .fill'
    );

    await dashboardVisual.click();

});

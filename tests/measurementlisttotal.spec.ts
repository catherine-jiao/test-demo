import { test, expect } from '@playwright/test';
test('checkbox', async ({ page }) => {
    await page.goto('https://app.roofr.com/login?intended_url=/dashboard/team/386024/jobs');
    await page.getByTestId('formBasicEmail').fill('yajingjiao@icloud.com');
    await page.getByTestId('formBasicPassword').fill('Jyj+-0967');
    await page.locator('//*[@id="react-dashboard"]/div[1]/div[2]/div/div[1]/form/div[3]/button/p').click();
    await page.waitForTimeout(3000);
    await page.goto('https://app.roofr.com/dashboard/team/386024/report/queued');
    await page.waitForTimeout(5_000);

    const row = page.locator('[class="ag-center-cols-container"]');
    const rownumber = await row.count();
    console.log('rownumbwr is');
    console.log(rownumber);
    
    for (let i = 0; i < rownumber; i++) {
        const currentRow = row.nth(i);
        await page.waitForTimeout(5000);
        await currentRow.click();
        await page.waitForTimeout(10_000);
    }




});
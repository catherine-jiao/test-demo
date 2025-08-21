import { test, expect } from '@playwright/test';
test('checkbox', async ({ page }) => {
    await page.goto('https://app.roofr.com/login?intended_url=/dashboard/team/386024/jobs');
    await page.getByTestId('formBasicEmail').fill('yajingjiao@icloud.com');
    await page.getByTestId('formBasicPassword').fill('Jyj+-0967');
    await page.locator('//*[@id="react-dashboard"]/div[1]/div[2]/div/div[1]/form/div[3]/button/p').click();
    await page.waitForTimeout(3000);
    //await page.getByTestId('navigation-item-undefined').click();
    await page.locator('//*[@id="main-container"]/div/div[1]/div/label[2]').click();
    await page.waitForTimeout(5000);
    await page.locator('//*[@id="main-container"]/div/div[1]/div/label[1]').click();
    await page.waitForTimeout(5000);
});
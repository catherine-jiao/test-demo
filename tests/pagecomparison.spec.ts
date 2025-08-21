import { test, expect } from '@playwright/test';
test('signinpage', async ({ page }) => {
    await page.goto('https://app.roofr.com/login?intended_url=/dashboard/team/386024/jobs');
    await page.getByTestId('formBasicEmail').fill('yajingjiao@icloud.com');
    await page.getByTestId('formBasicPassword').fill('Jyj+-0967');
    await page.locator('//*[@id="react-dashboard"]/div[1]/div[2]/div/div[1]/form/div[3]/button/p').click();
    await page.waitForTimeout(3000);
    
    expect(await page.screenshot()).toMatchSnapshot('signinpage.png',{maxDiffPixels: 10 });

});








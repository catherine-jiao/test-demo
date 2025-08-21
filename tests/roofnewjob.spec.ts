import { test, expect } from '@playwright/test';
test('checkbox', async ({ page }) => {
  await page.goto('https://app.roofr.com/login?intended_url=/dashboard/team/386024/jobs');
  await page.getByTestId('formBasicEmail').fill('yajingjiao@icloud.com');
  await page.getByTestId('formBasicPassword').fill('Jyj+-0967');
  await page.locator('//*[@id="react-dashboard"]/div[1]/div[2]/div/div[1]/form/div[3]/button/p').click();
  await page.waitForTimeout(3000);
  await page.goto('https://app.roofr.com/dashboard/team/386024/jobs');
  await page.locator('//*[@id="main-container"]/div/div[2]/div/div[1]/div/button/p').click();
  await page.waitForTimeout(3000);

  await page.locator('//html/body/div[9]/div/button[1]').click();
  await page.getByPlaceholder('Enter address and select').fill('Zhitong Talent Chain, Zhenxing W Rd, Dongguan, Guangdong Province, China');
  await page.waitForTimeout(3_000);



  const selList = await page.locator('.autocomplete-dropdown-container').innerHTML();
 

  console.log(selList);
  /**
   * <li data-testid="location-search-dropdown-item"><a class="suggestion-item--active" id="PlacesAutocomplete__suggestion-ChIJARYNzT54AzQRttGQa8qpCXE" role="option">Zhitong Talent Chain, Zhenxing West Road, Dongguan, Guangdong Province, China</a></li>
   */

  await page.waitForTimeout(1000);
  await page.locator('.suggestion-item--active').first().click();
  await page.waitForTimeout(30_000);

});
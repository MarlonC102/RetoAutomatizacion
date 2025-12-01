import { test, expect } from '@playwright/test';

test('prueba', async ({ page }) => {
  await page.goto('https://demo.testim.io/');
  await page.click('(//input[@class="theme__inputElement___27dyY theme__inputElement___1oBGc WhiteDatePicker__inputElement___3d9uL"])[1]');
  await page.click('//span[contains(text(),"30")]');
  await page.click('//button[contains(text(),"Ok")]');
  await expect(page.locator('(//input[@class="theme__inputElement___27dyY theme__inputElement___1oBGc WhiteDatePicker__inputElement___3d9uL theme__filled___1UI7Z"])[2]')).toBeEnabled();
  await page.click('(//input[@class="theme__inputElement___27dyY theme__inputElement___1oBGc WhiteDatePicker__inputElement___3d9uL theme__filled___1UI7Z"])[2]');
  await page.click('//span[contains(text(),"18")]');
  await page.click('//button[contains(text(),"Ok")]');
  await page.click("//input[@value='Adults (18+)']");
  await page.click("(//li[contains(text(),'1')])[2]");
  await page.click("//input[@value='Children (0-7)']");
  await page.click("(//li[contains(text(),'1')])[3]");
  await page.click("//button[contains(text(),'Select Destination')]");
  await page.click("//button[contains(text(),'Load more')]");
  await page.locator('(//input[@class="theme__inputElement___27dyY theme__filled___1UI7Z"])[2]').fill("800");
  await page.keyboard.press('Enter');
  await page.locator("//h5[normalize-space(.)='Tongli']");
  //
  await page.locator("//h5[normalize-space(.)='Tongli']/ancestor::div[contains(@class,'GalleryItem__gallery-item')]//button[normalize-space(.)='Book']").click();
  await expect(page.locator("//h2[contains(text(),'Checkout')]")).toBeVisible();
  //await page.pause();
  await page.locator("(//input[@class='theme__inputElement___27dyY'])[1]").fill("Alice Tester");
  await page.locator("(//input[@class='theme__inputElement___27dyY'])[1]").fill("alice@test.com");
  await page.locator("(//input[@class='theme__inputElement___27dyY'])[1]").fill("123-45-6789");
  await page.locator("(//input[@class='theme__inputElement___27dyY'])[1]").fill("+17871234567");
  await page.locator("(//input[@class='theme__inputElement___27dyY'])[1]").fill("PROMO10");
  await page.click("//button[contains(text(),'Apply')]");
  await page.pause();
  await page.click('//div[@class="theme__check___2B20W"]');
  await page.click("//button[contains(text(),'Pay now')]");
  await page.waitForTimeout(3000);
});

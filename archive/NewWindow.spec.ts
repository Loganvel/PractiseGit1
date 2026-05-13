import {expect, test} from '@playwright/test';

test('Handle New Page', async ({ context }) => {
  const page = await context.newPage();

  await page.goto('https://testpages.eviltester.com/pages/navigation/windows-names/');
  await expect(page).toHaveTitle('Windows Links Test Page | Test Pages');

  const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    page.locator('#gobasicajax').click()
  ]);

  await newPage.waitForLoadState();
  await page.locator('#window-name-button').click();
});
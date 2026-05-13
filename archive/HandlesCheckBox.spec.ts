import {expect, test} from '@playwright/test';

test("Handles check box", async ({page}) => {

    await page.goto("https://artoftesting.com/samplesiteforselenium");
    await page.locator('.Automation').check();

    await expect(page.locator('.Automation')).toBeChecked();

    await page.locator('.Performance').check();

    await page.locator('.Performance').uncheck();

    await expect(page.locator('.Performance')).not.toBeChecked();

    if (await page.locator('.Performance').isChecked()) {
        console.log("Performance is checked");
    } else {
        console.log("Performance is not checked");
    }


});
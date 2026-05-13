import {test} from '@playwright/test';

test("Handles select dropdown with value and visible text", async ({page}) => {

     await page.goto("https://artoftesting.com/samplesiteforselenium");
     await page.locator('#testingDropdown').selectOption({index:3})

})


// test("Handles select dropdown with label", async ({ page }) => {
//   await page.goto("https://www.w3schools.com/tags/tryit.asp?filename=tryhtml_option_label");

//   await page
//     .frameLocator('#iframeResult')
//     .getByLabel('Choose a car:')
//     .selectOption('Mercedes');
// });
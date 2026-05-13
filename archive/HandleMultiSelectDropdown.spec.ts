import {test} from '@playwright/test';

test("Handles select dropdown with value and visible text", async ({page}) => {

     await page.goto("https://demoqa.com/select-menu");
     await page.locator('#cars').selectOption(['volvo', 'saab', 'opel', 'audi']);

})
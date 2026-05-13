import {chromium, test} from '@playwright/test';

test("First test with Playwright", async({page}) => {

    // const browser = await chromium.launch();
    // const context = await browser.newContext();
    // const page = await context.newPage();

    await page.goto("https://www.google.com/");
    await page.getByLabel("Google apps").click();

    console.log("My first test with Playwright!");
    
});

test("Second test with Playwright", () => {

    console.log("My second test with Playwright!");

})
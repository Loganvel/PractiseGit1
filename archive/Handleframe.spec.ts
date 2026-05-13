import {test} from '@playwright/test';

test("Handle Iframe with Name", async ({page}) => {

       await page.goto('https://www.w3schools.com/tags/tryit.asp?filename=tryhtml5_input_form');
       const w3frame = page.frame("#iframeResult")
       await w3frame?.locator("#fname").fill("Test code automation");
       

})

// test("Handle Iframe with URL", async ({page}) => {

//        await page.goto('https://www.w3schools.com/html/html_iframe.asp');
       
// })

// test("Handle Iframe with Method", async ({page}) => {

//        await page.goto('https://www.w3schools.com/html/html_iframe.asp');
       
// })
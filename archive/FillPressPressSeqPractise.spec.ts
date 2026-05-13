import { test } from '@playwright/test';

test("Fill Press and Press sequence practise", async ({ page }) => {

//   await page.goto("https://ultimateqa.com/filling-out-forms/");

//   await page.locator("#et_pb_contact_name_0").fill("Test Automation");

//   await page.waitForSelector("#et_pb_contact_message_0");

//   await page.locator("#et_pb_contact_message_0").fill("This is a practise of fill method");

  await page.goto("https://www.w3schools.com/tags/tryit.asp?filename=tryhtml5_global_contenteditable");

  await page.frameLocator('iframe[name="iframeResult"]').getByText('This is a paragraph. It is').fill("Testing contenteditable with test code");

});
import { test, expect } from '@playwright/test';

test("Practise keyboard actions", async ({ page }) => {

    // Navigate to page
    await page.goto("https://testpages.eviltester.com/pages/forms/html-form/");

    // Locate elements properly
    const commentTextArea = page.locator("textarea[name='comments']");
    const usernameInput = page.locator("input[name='username']");

    // Ensure textarea is focused
    await commentTextArea.click();

    // Select all existing text
    await commentTextArea.press("Control+A");

    // Delete existing text
    await commentTextArea.press("Backspace");

    // Type new text
    await commentTextArea.type("logan");

    // Cut the text
    await commentTextArea.press("Control+X");

    // Paste into username field
    await usernameInput.click();
    await usernameInput.press("Control+V");

    // Move cursor left multiple times
    await usernameInput.press("ArrowLeft");
    await usernameInput.press("ArrowLeft");
    await usernameInput.press("ArrowLeft");

    // Type something at new cursor position
    await usernameInput.type("Hi");

    // Scroll using keyboard
    await page.keyboard.press("PageDown");
    await page.keyboard.press("PageUp");

});





// import {test} from "@playwright/test"


// test("Practise keyboard actions", async({page})=>{

//       await page.goto("https://testpages.eviltester.com/pages/forms/html-form/");
//       const commentTextArea = page.getByText('Comments...')
//       await commentTextArea.press("control+a")
//       await commentTextArea.press("Backspace")
//       await commentTextArea.press("L+o+g+a+n")
//       await commentTextArea.press("control+a+x")
//       const usernameinput = page.locator('input[name="username"]')
//       await usernameinput.press("control+v")
//       await commentTextArea.press("ArrowLeft+ArrowLeft+ArrowLeft+ArrowLeft+ArrowLeft")
//       await usernameinput.press("M")
//       await page.keyboard.press("PageDown")
//       await page.keyboard.press("PageUp")

      

// })
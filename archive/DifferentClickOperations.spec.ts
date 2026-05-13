import {test} from '@playwright/test';

test("Practise different click operations", async ({page}) => {

     await page.goto("https://www.virtualstagingai.app/");
     await page.locator('[data-testid="navbar-login-button"]').click();
     await page.getByRole('button', { name: 'Continue with Google' }).click();


    // await page.goto("http://the-internet.herokuapp.com/add_remove_elements/");
    // await page.getByRole('button', { name: 'Add Element' }).dblclick();

    //  await page.goto("https://swisnl.github.io/jQuery-contextMenu/demo.html");
    //  await page.getByText('right click me', { exact: true }).click({ button: 'right' });


});
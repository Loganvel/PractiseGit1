import {test, expect} from '@playwright/test';

test("Title verification", async ({page}) => {

        await page.goto("https://www.saucedemo.com/");
        await expect(page).toHaveTitle("Swag Labs");
})

test("Successful login verification", async ({page}) => {

       // test.slow();
        await page.goto("https://www.saucedemo.com/");
        await page.getByTestId('username').fill('standard_user');
        await page.getByTestId('password').fill('secret_sauce');
        await page.getByTestId('login-button').click();
        await expect(page.locator('#shopping_cart_container a')).toBeVisible();
});

// test("Unsuccessful login verification", async ({page}) => {

//         await page.goto("https://www.saucedemo.com/");
//         await page.getByTestId('username').fill('standard_user_123');
//         await page.getByTestId('password').fill('secret_sauce');
//         await page.getByTestId('login-button').click();
//         //await expect(page.locator('#shopping_cart_container a')).toBeVisible();
// });
import {test, expect} from '@playwright/test';


test.beforeEach(async ({page}) => {
        await page.goto("https://www.saucedemo.com/");
        await page.getByTestId('username').fill('standard_user');
        await page.getByTestId('password').fill('secret_sauce');
        await page.getByTestId('login-button').click();
});

test.afterEach(async ({page}) => {
    //Logout
    await page.getByRole('button', { name: 'Open Menu' }).click();
    await page.getByRole('link', { name: 'Logout' }).click();
});

test("Adding / Receiving item to / from cart verification", async ({page}) => {

        await page.getByTestId('item-4-title-link').click();
        await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
        await page.locator(".shopping_cart_link").click();
        await expect(page.getByRole('link', { name: 'Sauce Labs Backpack' })).toHaveText('Sauce Labs Backpack');
        await expect(page.locator("[data-test='remove-sauce-labs-backpack']")).toBeVisible();
        console.log("Item added to cart successfully");
        await page.locator("[data-test='remove-sauce-labs-backpack']").click();
        await expect(page.locator("[data-test='remove-sauce-labs-backpack']")).not.toBeVisible();
        
});

test("Empty cart verification", async ({page}) => {

    await page.locator(".shopping_cart_link").click();
    await expect(page.locator(".cart_item")).not.toBeVisible();
});
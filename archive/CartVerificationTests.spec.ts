import {test, expect} from '@playwright/test';

test("Successful login verification", async ({page}) => {

        await page.goto("https://www.saucedemo.com/");
        await page.getByTestId('username').fill('standard_user');
        await page.getByTestId('password').fill('secret_sauce');
        await page.getByTestId('login-button').click();
        await expect(page.locator('#shopping_cart_container a')).toBeVisible();
});

test("Adding items to cart verification", async ({page}) => {

        await page.getByText('Sauce Labs Backpack').click();
        await page.locator('[data-test="add-to-cart"]').click();
        await expect(page.locator('#shopping_cart_container a')).toHaveText("1"); 
        await page.locator('#shopping_cart_container a').click();
        await expect(page.getByRole('link', {name: 'Sauce Labs Backpack'})).toHaveText("Sauce Labs Backpack");
        await expect(page.locator('data-test="remove-sauce-labs-backpack"')).toBeVisible();
        await page.locator('data-test="remove-sauce-labs-backpack"').click();
        await expect(page.getByRole('link', {name: 'Sauce Labs Backpack'})).not.toBeVisible();

});

test("Empty cart verification", async ({page}) => {

        await page.locator('.shopping_cart_link').click();
        await expect(page.locator('.inventory_item_name')).toBeVisible();

});
import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.getByTestId('username').click();
  await page.getByTestId('username').fill('standard_user');
  await page.getByTestId('password').click();
  await page.getByTestId('password').fill('secret_sauce');
  await page.getByTestId('login-button').click();
  await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
  await page.getByTestId('shopping-cart-link').click();
  await page.getByTestId('shopping-cart-link').click({
    button: 'right'
  });
  await page.getByTestId('shopping-cart-link').dblclick();
  await page.getByTestId('shopping-cart-link').click();
  await page.getByTestId('shopping-cart-link').click();
  await page.getByTestId('remove-sauce-labs-backpack').click();
  await page.getByTestId('continue-shopping').click();
  await page.getByText('Swag Labs').dblclick();
  await page.getByText('Swag Labs').click();
  await page.getByText('Swag Labs').click();
});
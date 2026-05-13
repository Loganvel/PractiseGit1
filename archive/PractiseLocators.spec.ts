import {test} from '@playwright/test';

// test('Practise Locators', async ({page}) => {

//  await page.goto('https://www.saucedemo.com/');
//  await page.locator('//input[@name="user-name"]').fill('standard_user');
//  await page.locator('input#password').fill('secret_sauce')
//     //await page.locator('.submit-button').click();
// await page.locator('input[value=Login]').click();
// await page.locator('text=Sauce LAbS Backpack').click();
// //await page.locator('id=add-to-cart').click();
// await page.locator('data-test=add-to-cart').click();

// })

// test('Practise of locators method with options', async ({page}) => {

//      await page.goto('https://www.saucedemo.com/');
//         await page.locator('.form_group',{has: page.locator('input#user-name')}).click();
//         await page.locator('.form_group',{has: page.locator('input#user-name')}).pressSequentially('standard_user');


//         await page.locator('.form_group',{hasNot: page.locator('input#user-name')}).click();
//         await page.locator('.form_group',{hasNot: page.locator('input#user-name')}).pressSequentially('secret_sauce');

//         await page.locator('#login-button').click();

//          //await page.locator('//a',{hasText: 'Sauce Labs Backpack'}).click();

//           await page.locator('.inventory_item_name', {hasNotText: /Sauce.*/}).click();


// })


test('Practise of getBy methods', async ({page}) => {

        // await page.goto('https://demo.nopcommerce.com/login');
        // await page.getByLabel('Email:',{exact: true}).fill('testcodeautomate@gmail.com');
        
        // //await page.getByText('New Cust').textContent();
        
        // console.log(await page.getByText('New Customer', {exact: true}).textContent());
        // await page.getByAltText('nopCommerce demo store').click();
        // //await page.waitForLoadState('networkidle');
        // await page.getByTitle('Show products in category Electronics').first().click();
        // await page.getByPlaceholder('Search store').fill('Apple MacBook Pro 13-inch');

        // await page.getByRole('button', { name: 'Search' }).click();



        await page.goto('https://www.saucedemo.com/');
        await page.getByTestId('username').fill('standard_user');
        await page.getByTestId('password').fill('secret_sauce');
        


});
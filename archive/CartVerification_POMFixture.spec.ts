import { expect} from '@playwright/test';
import {test} from '../fixtures/POMFixtures';
import { CartPage } from '../pages/CartPage';

test('Cart Verification', async ({page, loginPage, homePage, cartPage}) => {

        //const loginPage = new LoginPage(page);
        await loginPage.openApplication();
        await loginPage.login("standard_user", "secret_sauce");

        //const homePageObj = new HomePage(page);
        await expect(homePage.homepageHeading).toHaveText("Swag Labs");
        
        await homePage.backpackAddToCart();
        await expect(homePage.cartIcon).toHaveText("1");
        await expect(homePage.backpackRemoveButton).toBeVisible();
        await homePage.gotoCart();

        //const cartPageObj = new CartPage(page);
        await expect(cartPage.backpackItemLink).toHaveText("Sauce Labs Backpack");

});
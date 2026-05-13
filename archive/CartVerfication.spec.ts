import {test, expect} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomPage';
import { CartPage } from '../pages/CartPage';

test('Cart Verification', async ({page}) => {

        const loginPageObj = new LoginPage(page);
        await loginPageObj.openApplication();
        await loginPageObj.login("standard_user", "secret_sauce");

        const homePageObj = new HomePage(page);
        await expect(homePageObj.homepageHeading).toHaveText("Swag Labs");
        
        await homePageObj.backpackAddToCart();
        await expect(homePageObj.cartIcon).toHaveText("1");
        await expect(homePageObj.backpackRemoveButton).toBeVisible();
        await homePageObj.gotoCart();

        const cartPageObj = new CartPage(page);
        await expect(cartPageObj.backpackItemLink).toHaveText("Sauce Labs Backpack");

});
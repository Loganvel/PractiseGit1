import { Page, Locator } from '@playwright/test';


export class HomePage {
    // Class implementation

    readonly page: Page;
    readonly homepageHeading: Locator;
    readonly backpackAddToCartButton: Locator;
    readonly backpackRemoveButton: Locator;
    readonly cartIcon: Locator;

    constructor(page: Page) {

        this.page = page;
        this.homepageHeading = page.getByText("Swag Labs");
        this.backpackAddToCartButton = page.locator("#add-to-cart-sauce-labs-backpack");
        this.backpackRemoveButton = page.locator("#remove-sauce-labs-backpack");
        this.cartIcon = page.locator(".shopping_cart_link");
    }

    async backpackAddToCart() {
        await this.backpackAddToCartButton.click();
    }

    async gotoCart(){
        await this.cartIcon.click();
    }

}
import { Locator, Page } from "@playwright/test";

export class LoginPage{

    readonly page : Page;
    readonly userNameTextBox : Locator;
    readonly passwordTextBox : Locator;
    readonly loginButton : Locator;
    
    constructor(page : Page){
        this.page = page;
        this.userNameTextBox = page.locator("#user-name");
        this.passwordTextBox = page.locator("#password");
        this.loginButton = page.locator("#login-button");
    }

    async openApplication(){

        this.page.goto("https://www.saucedemo.com/");

    }

    async login(usernamevalue : string, passwordvalue : string){
        await this.userNameTextBox.fill(usernamevalue);
        await this.passwordTextBox.fill(passwordvalue);
        await this.loginButton.click();
    }

}
import {test, expect} from "../fixtures/TestDataFixture"

test.beforeEach(async ({ page, logindata }) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.getByRole('textbox', { name: 'Username' }).fill(logindata.uname);
    await page.getByRole('textbox', { name: 'Password' }).fill(logindata.pwd);
    await page.getByRole('button', { name: 'Login' }).click();
    //await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();

});

test(`Add candidate for recruitment` , async ({ page, testdata }) => {

    await page.getByRole('link', { name: 'Recruitment' }).click();
    await page.getByRole('button', { name: ' Add' }).click();
    await page.getByRole('textbox', { name: 'First Name' }).fill(testdata.fname);
    await page.getByRole('textbox', { name: 'Last Name' }).fill(testdata.lname);
    await page.getByRole('textbox', { name: 'Type here' }).first().fill(testdata.email);
    await page.getByRole('button', { name: 'Save' }).click();
    //await expect(page.getByRole('heading', { name: 'Application Stage' })).toBeVisible();
})
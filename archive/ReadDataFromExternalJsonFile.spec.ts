import { test, expect } from '@playwright/test';
import dataArray from "../testdata/testdata1.json"
import logindata from "../testdata/logindata.json"

test.beforeEach(async ({ page }) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.getByRole('textbox', { name: 'Username' }).fill(logindata.username);
    await page.getByRole('textbox', { name: 'Password' }).fill(logindata.password);
    await page.getByRole('button', { name: 'Login' }).click();
    //await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();

});

test('Verify timesheet card navigation on dashboard page', async ({ page }) => {

    await expect(page.getByText('Quick Launch')).toBeVisible();
    await page.getByRole('button', { name: 'Timesheets' }).click();
    //await expect(page.getByRole('heading', { name: /Timesheets/i })).toBeVisible();
})

dataArray.forEach((data)=>{

   test(`Add candidate for recruitment ${data.fname}` , async ({ page }) => {

    await page.getByRole('link', { name: 'Recruitment' }).click();
    await page.getByRole('button', { name: ' Add' }).click();
    await page.getByRole('textbox', { name: 'First Name' }).fill(data.fname);
    await page.getByRole('textbox', { name: 'Last Name' }).fill(data.lname);
    await page.getByRole('textbox', { name: 'Type here' }).first().fill(data.email);
    await page.getByRole('button', { name: 'Save' }).click();
    //await expect(page.getByRole('heading', { name: 'Application Stage' })).toBeVisible();

});

})

// for(const data of dataArray){

     

// })


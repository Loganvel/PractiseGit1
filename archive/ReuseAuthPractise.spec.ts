import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    // await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
    // await page.getByRole('textbox', { name: 'Password' }).click();
    // await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
    // await page.getByRole('button', { name: 'Login' }).click();
    // await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
});

test('Verify timesheet card navigation on dashboard page', async ({ page }) => {

    await expect(page.getByText('Quick Launch')).toBeVisible();
    await page.waitForTimeout(3000); // waits 3 seconds
    await page.getByRole('button', { name: 'Timesheets' }).click();
    await expect(page.getByLabel('Topbar Menu').getByText('Timesheets')).toBeVisible();
});


test('Test 2', async ({ page }) => {

    await page.getByRole('link', { name: 'Recruitment' }).click();
    await page.waitForTimeout(3000); // waits 3 seconds
    await page.getByRole('button', { name: ' Add' }).click();
    await page.getByRole('textbox', { name: 'First Name' }).click();
    await page.waitForTimeout(3000); // waits 3 seconds
    await page.getByRole('textbox', { name: 'First Name' }).fill('Loganathan');
    await page.getByRole('textbox', { name: 'Last Name' }).click();
    await page.getByRole('textbox', { name: 'Last Name' }).fill('Murugesan');
    await page.getByRole('textbox', { name: 'Type here' }).first().click();
    await page.getByRole('textbox', { name: 'Type here' }).first().fill('loganieee07@gmail.com');
    await page.getByRole('button', { name: 'Save' }).click();
    await page.waitForTimeout(3000); // waits 3 seconds
    await expect(page.getByRole('heading', { name: 'Application Stage' })).toBeVisible();

});
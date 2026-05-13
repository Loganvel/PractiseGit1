import {test} from '@playwright/test';

test('PickLocatorPractise', async ({page}) => {

    await page.getByRole('combobox', { name: 'Search' })



});
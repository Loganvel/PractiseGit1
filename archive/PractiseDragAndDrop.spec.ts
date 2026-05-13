import { test, expect } from "@playwright/test"

test("Practise drag and drop", async ({ page }) => {

    await page.goto("https://demoqa.com/droppable");

    //Approach 1 - Manual way to drag and drop

    // await page.getByLabel('Simple').getByText('Drag Me').hover();
    // await page.mouse.down();
    // await page.getByRole('tabpanel', { name: 'Simple' }).locator('#droppable').hover();
    // await page.mouse.up();
    // //await expect(page.getByLabel('Simple').locator('#droppable')).toHaveText('Droppable!')
    // await page.getByLabel('Simple').getByText('Drag Me').click();

    //Approach 2 - dragto()

    await page.getByText('Drag me', {exact: true}).dragTo(page.getByLabel('Simple').locator('#droppable'),{
        sourcePosition:{x:0,y:0},
        targetPosition:{x:149.9,y:149.9}
    })

})
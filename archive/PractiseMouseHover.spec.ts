import {test} from "@playwright/test"

test("Practise mouse hover action", async({page})=>{
    await page.goto("https://webflow.com/made-in-webflow/mouse-hover");
    await page.getByRole('link', { name: 'View details Glowing Cards on' }).hover()
})
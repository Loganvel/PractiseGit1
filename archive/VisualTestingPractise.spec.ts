import {test, expect} from "@playwright/test"

test("Visual Testing Verification", async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/tables");
    //await expect(page).toHaveScreenshot();
    //await expect(page).toHaveScreenshot("visualTesting.png")
    //await expect(page).toHaveScreenshot(["Childfolder/ChildFolder2","visualTestingchildfolder1.png"]);
    //await expect(page).toHaveScreenshot(["Childfolder/ChildFolder3","abc","visualTestingchildfolder1.png"]);
    //await expect(page).toHaveScreenshot("FullNamePractise.png",{fullPage:true})
    //await expect(page).toHaveScreenshot("MaxDiffPixelPractise.png",{maxDiffPixels:500})
    //await expect(page).toHaveScreenshot("MaxDiffPixelRatioPractise.png",{maxDiffPixelRatio:0.60})
    await expect(page).toHaveScreenshot("MaskPage1.png",{mask:[page.locator("//table[@id='table1']//body//tr//td[4]")]})
})

// test("Visual Testing - Iframe hiding verification", async({page})=>{

// })

// test("Non Image screenshot", async({page})=>{

// })
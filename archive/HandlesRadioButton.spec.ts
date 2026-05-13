import {expect, test} from '@playwright/test';

test("Handles check box", async ({page}) => {

    await page.goto("https://artoftesting.com/samplesiteforselenium");
    const maleRadio =  page.locator('#male');
    
    maleRadio.check();

     await expect(maleRadio).toBeChecked();

    
    const femaleRadio = await page.locator('#female');
    femaleRadio.check();

    await expect(femaleRadio).toBeChecked();


    if(await maleRadio.isChecked()){
        console.log("Male is checked");
    }    else{
        console.log("female is checked");
    }

    

   
});  
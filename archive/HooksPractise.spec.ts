import {test} from '@playwright/test';

test.afterAll("Practise of after all",async () => {

            console.log("Executing after all hook");
    });

    test.beforeAll("Practise of before all",async () => {

            console.log("Executing before all hook");
    });
    

test("Practise test 1", async ({page}) => {

             console.log("Starting practise test 1");
             await page.goto("https://www.saucedemo.com/");
             console.log(await page.title());
             console.log("Ending practise test 1");
});

test("Practise test 2", async ({page}) => {

             console.log("Starting practise test 2");
             await page.goto("https://www.saucedemo.com/");
             console.log(await page.title());
             console.log("Ending practise test 2");
});

test("Practise test 3", async ({page}) => {

             console.log("Starting practise test 3");
             await page.goto("https://www.saucedemo.com/");
             console.log(await page.title());
             console.log("Ending practise test 3");
});

test.describe("Practise of describe", async() => {


    
    

        test("Practise test 4", async ({page}) => {

             console.log("Starting practise test 4");
             await page.goto("https://www.saucedemo.com/");
             console.log(await page.title());
             console.log("Ending practise test 4");
});

test("Practise test 5", async ({page}) => {

             console.log("Starting practise test 5");
             await page.goto("https://www.saucedemo.com/");
             console.log(await page.title());
             console.log("Ending practise test 5");
});

test("Practise test 6", async ({page}) => {

             console.log("Starting practise test 6");
             await page.goto("https://www.saucedemo.com/");
             console.log(await page.title());
             console.log("Ending practise test 6");
});

});


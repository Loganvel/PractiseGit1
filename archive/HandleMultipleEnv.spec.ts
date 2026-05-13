import {test} from '@playwright/test';

//declare const process: { env: { URL?: string } };

test("Handle multiple environment variables", async({page})=>{
   console.log(process.env.URL)
})
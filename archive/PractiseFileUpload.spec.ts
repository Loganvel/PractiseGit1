import {test} from "@playwright/test"

// test("Practise file upload", async({page})=>{

//     await page.goto("https://davidwalsh.name/demo/multiple-file-upload.php")
//     //await page.locator("#filesToUpload").setInputFiles("to-upload\\File1.txt") //To upload single file
//     await page.locator('#filesToUpload').setInputFiles(["to-upload\\File1.txt","to-upload\\File2.txt"])
//     await page.locator('#filesToUpload').setInputFiles([])

// })


test("Practise file upload 2", async({page})=>{

    await page.goto("https://the-internet.herokuapp.com/upload")

    const fileChooserPromise = page.waitForEvent("filechooser")
    await page.locator("#drag-drop-upload").click()
    const fileChooserResolved = await fileChooserPromise;
    await fileChooserResolved.setFiles("to-upload\\File1.txt")

})
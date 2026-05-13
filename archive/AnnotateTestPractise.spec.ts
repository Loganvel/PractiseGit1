import { test, expect } from "@playwright/test"

test("Annotation Test Practise  Test 1",{
    annotation:{
        type:"Jira story",
        description: "https://loganieee07.atlassian.net/browse/KAN-5"
    }
}, async ({ page }) => {
    await page.goto("https://www.google.com");
    await expect(page).toHaveTitle("Google")
})

test.skip("Annotation Test Practise  Test 2",{
    annotation: [{
        type: "Skip reason",
        description: "Requirement change going to happen"
    },{
        type:"Jira story",
        description: "https://loganieee07.atlassian.net/browse/KAN-5"
    }],
    tag:"@UI"
}, async ({ page }) => {
    await page.goto("https://www.google.com");
    await expect(page).toHaveTitle("Google")
})

test.describe("Describe Block 1", async () => {
    test("Practise test 1", async ({ }) => {
        console.log("Practise Test 1")
    })
    test("Practise test 2", async ({ }) => {
        console.log("Practise Test 2")
    })
    test("Practise test 3", async ({ }) => {
        console.log("Practise Test 3")
    })
})
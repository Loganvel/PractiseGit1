import { test } from "@playwright/test"

test.describe("Describe Block 1", { tag: "@sanity" }, async () => {


    test("Practise test 1 @UI", async ({ }) => {
        console.log("Practise Test 1")
    })

    test("Practise test 2 @API", async ({ }) => {
        console.log("Practise Test 2")
    })

    test("Practise test 3 @UI @smoke", async ({ }) => {
        console.log("Practise Test 3")
    })
})

test("Practise test 4", { tag: ["@UI", "@smoke"] }, async ({ }) => {
    console.log("Practise Test 4")
})
test("Practise test 5", { tag: "@API" }, async ({ }) => {
    console.log("Practise Test 5")
})

test("Practise test 6", { tag: "@API" }, async ({ }) => {
    console.log("Practise Test 6")
})
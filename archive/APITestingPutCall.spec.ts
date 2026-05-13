import { test, expect, request, APIRequestContext } from "@playwright/test";

let apiContext: APIRequestContext;
let token: string;

test.beforeAll(async () => {
    apiContext = await request.newContext({
        baseURL: "https://restful-booker.herokuapp.com"
    });

    // Step 1: Generate token
    const authRes = await apiContext.post("/auth", {
        data: {
            username: "admin",
            password: "password123"
        }
    });

    const authJson = await authRes.json();
    token = authJson.token;
});

test("API Testing - Put Call", async () => {

    // Step 2: PUT request with token
    const resPut = await apiContext.put("/booking/1", {
        headers: {
            "Content-Type": "application/json",
            "Cookie": `token=${token}`
        },
        data: {
            firstname: "Sam",
            lastname: "Padrick",
            totalprice: 785,
            depositpaid: true,
            bookingdates: {
                checkin: "2018-01-01",
                checkout: "2019-01-01"
            },
            additionalneeds: "Pan Cakes"
        }
    });

    // Debug response (important)
    console.log(await resPut.text());

    expect(resPut.status()).toBe(200);

    const putJson = await resPut.json();
    console.log(putJson);

    // Step 3: GET request to verify
    const resGet = await apiContext.get("/booking/1");
    const getJson = await resGet.json();

    console.log(getJson);

    expect(getJson).toMatchObject({
        firstname: "Sam",
        lastname: "Padrick",
        totalprice: 785,
        depositpaid: true,
        bookingdates: {
            checkin: "2018-01-01",
            checkout: "2019-01-01"
        },
        additionalneeds: "Pan Cakes"
    });
});



// import { test, expect } from "@playwright/test"

// test("API Testing - Put Call", async ({ request }) => {
//     const resPut = await request.put("/booking/1", {
//         headers: {
//             Authorization: "Basic YWRtaW46cGFzc3dvcmQxMjM="
//         },
//         data: {

//             "firstname": "Sam",
//             "lastname": "Padrick",
//             "totalprice": 785,
//             "depositpaid": true,
//             "bookingdates": {
//                 "checkin": "2018-01-01",
//                 "checkout": "2019-01-01"
//             },
//             "additionalneeds": "Pan Cakes"
//         }
//     })
//     const jsonresp = await resPut.json();
//     console.log(jsonresp)
//     expect(resPut.status()).toBe(200)
//     expect(resPut.statusText()).toBe("OK")
//     expect(resPut.ok()).toBeTruthy()
//     expect(jsonresp).toMatchObject({
//         "firstname": "Sam",
//         "lastname": "Padrick",
//         "totalprice": 785,
//         "depositpaid": true,
//         "bookingdates": {
//             "checkin": "2018-01-01",
//             "checkout": "2019-01-01"
//         },
//         "additionalneeds": "Pan Cakes"
//     })

//     expect(jsonresp.additionalneeds).toEqual("Pan Cakes");

//     const resGet = await request.get("https://restful-booker.herokuapp.com/booking/1")
//     console.log(resGet.json())
//     expect(await resGet.json()).toMatchObject({

//             "firstname": "Adam",
//             "lastname": "Padrick",
//             "totalprice": 785,
//             "depositpaid": true,
//             "bookingdates": {
//                 "checkin": "2018-01-01",
//                 "checkout": "2019-01-01"
//             },
//             "additionalneeds": "Pan Cakes"

//     })
// })
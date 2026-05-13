import {test, request, APIRequestContext, expect} from "@playwright/test"

let reqcontext2!: APIRequestContext;
test.beforeAll("Before all the test", async({})=>{
    reqcontext2 = await request.newContext({
        baseURL: "https://restful-booker.herokuapp.com",
        extraHTTPHeaders:{
            Accept: "application/json"
        }
    })
})

test("API Testing Get Practise", async({request})=>{

    const resp1 = await request.get("https://restful-booker.herokuapp.com/booking",{
        headers:{
            Accept: "application/json"
        }
    });
    console.log(await resp1.json());

})

test("API Testing Get Practise 2", async({})=>{

    const reqcontext = await request.newContext({
        baseURL: "https://restful-booker.herokuapp.com",
        extraHTTPHeaders:{
            Accept: "application/json"
        }
    });
    const resp2 = await reqcontext.get("/booking");
    console.log(await resp2.json());

})

test("API Testing Get Practise 3", async()=>{

    const resp3 = await reqcontext2.get("/booking");
    console.log(await resp3.json());

})

test("API Testing Get Practise 4", async({request})=>{

    const resp4 = await request.get("/booking");
    console.log(await resp4.json());

})

test("API Testing Get Practise 5", async({request})=>{

    const resp5 = await request.get("/booking/223");
    console.log(await resp5.json());

})

test("API Testing Get Practise 6", async({request})=>{

    const resp6 = await request.get("/booking?firstname=John&lastname=Smith");
    console.log(await resp6.json());

})

test("API Testing Get Practise 7", async({request})=>{

    const resp7 = await request.get("/booking",{
        params:{
            firstname: "John",
            lastname: "Smith"
        }
    });
    console.log(await resp7.json());

})

test("API Testing Get Practise 8", async({request})=>{

    const resp8 = await request.get("/booking/2443");
    console.log(await resp8.json());
    //expect(resp8.status()).toBe(200);
    //expect(resp8.ok()).toBeTruthy();
//     expect(await resp8.json()).toMatchObject({

//     "firstname": "John1",
//     "lastname": "Smith1",
//     "totalprice": 111,
//     "depositpaid": true,
//     "bookingdates": {
//         "checkin": "2018-01-01",
//         "checkout": "2019-01-01"
//     },
//     "additionalneeds": "Breakfast"
// })

  const jsonresp = await resp8.json()
  expect(jsonresp.firstname).toEqual("Josh")

})
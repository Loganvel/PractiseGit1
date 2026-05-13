import { test, expect } from "@playwright/test";
import ApiJson from "../testdata/apidata.json"

test("API Testing - Pass Request body from JSON for POST call", async ({ request }) => {

    const reqPost = await request.post("https://restful-booker.herokuapp.com/booking", {
        data: ApiJson
    })

    const respJson = await reqPost.json()
    expect(respJson.booking).toMatchObject(ApiJson)

    expect(respJson.booking.additionalneeds).toEqual(ApiJson.additionalneeds)

})

test("API Testing - Pass Request Payload from JSON for PUT call", async ({ request }) => {

    const resPut = await request.put("https://restful-booker.herokuapp.com/booking/1", {
        data: {
            "firstname": "Logan",
            "lastname": "Vel",
            "totalprice": 555,
            "depositpaid": true,
            "bookingdates": {
                "checkin": "2018-01-01",
                "checkout": "2019-01-01"
            },
            "additionalneeds": "Biriyani"
        }
    })

    const resPutJson = await resPut.json()
    expect(resPutJson).toMatchObject({

        "firstname": "Logan",
            "lastname": "Vel",
            "totalprice": 555,
            "depositpaid": true,
            "bookingdates": {
                "checkin": "2018-01-01",
                "checkout": "2019-01-01"
            },
            "additionalneeds": "Biriyani"
    })

    expect(resPutJson.firstname).toEqual()

})


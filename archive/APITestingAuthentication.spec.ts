import { export, test, expect } from '@playwright/test';

test("Authentication with API key", async({request})=>{
    const resp = awaitrequest.put("https://restful-booker.herokuapp.com/booking/10153",{
        headers : {
            Authorization:"Basic YWRtaW46cGFzc3dvcmQxMjM="
        },
        data : {
            "firstname" : "Logan",
    "lastname" : "Murugeshan",
    "totalprice" : 111,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2018-01-01",
        "checkout" : "2019-01-01"
    },
    "additionalneeds" : "Breakfast"
        }
    })

    expect(resp.status()).toBe(200);

})
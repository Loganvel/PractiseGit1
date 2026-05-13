import { test as baseTest } from '@playwright/test'

type MyFixture = {

    logindata: any;
    testdata: any;
}

export const test = baseTest.extend<MyFixture>({

    logindata: {
        uname: 'Admin',
        pwd: 'admin123'
    },
    testdata: {
        fname: 'Logan',
        lname: 'Vel',
        email: 'loganieee07@gmail.com'
    }

})

export {expect} from '@playwright/test'

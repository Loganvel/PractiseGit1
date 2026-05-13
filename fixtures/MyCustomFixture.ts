import { test as baseTest, Use } from '@playwright/test';

type MyFixtures = {
    fixture1:any;
}

type MyWorkerFixtures = {

    workerFixture1:any;
}

export const test = baseTest.extend<MyFixtures, MyWorkerFixtures>({

    fixture1: async({}: {}, use: Use)=>{

        const fixture1 = 'This is my custom fixture';
        console.log('Before part of fixture1');
        await use(fixture1);
        console.log('After part of fixture1');
    },

    workerFixture1: [async({}: {}, use: Use)=>{
        const workerFixture1 = 'This is my custom fixture';
        console.log('Before part of workerFixture1');
        await use(workerFixture1);
        console.log('After part of workerFixture1');
    }, {scope: 'worker'}]


})
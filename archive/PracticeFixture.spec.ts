import {test} from '../fixtures/MyCustomFixture';

test("Practise Test 1", async({fixture1, workerFixture1}) => {
    console.log(fixture1);
    console.log(workerFixture1);
});

test("Practise Test 2", async({fixture1, workerFixture1}) => {
    console.log(fixture1);
    console.log(workerFixture1);
});
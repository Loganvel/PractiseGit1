import {test, expect} from '@playwright/test';

test.describe.skip('Annotation practise', () => {

    //test.skip(({browserName})=>browserName === 'chromium');

    test('Practise test 1', async ({page}) => {
        console.log("Starting practise test 1");
        console.log("Ending practise test 1");
    });

    test('Practise test 2', async ({page}) => {
        console.log("Starting practise test 2");
        console.log("Ending practise test 2");
    });

    test('Practise test 3', async ({page}) => {
        console.log("Starting practise test 3");
        console.log("Ending practise test 3");
    });

});


test('Practise test 4', async ({page}) => {
    test.fail()
    console.log("Starting practise test 4");
    console.log("Ending practise test 4");
});

test('Practise test 5', async ({page}) => {
    console.log("Starting practise test 5");
    console.log("Ending practise test 5");
});

test('Practise test 6', async ({page}) => {
    console.log("Starting practise test 6");
    console.log("Ending practise test 6");
});
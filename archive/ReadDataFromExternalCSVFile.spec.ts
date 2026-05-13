import { test, expect } from '@playwright/test';
import { parse } from "csv-parse/sync";
import * as fs from 'fs';

type TestData = {
  Id: string;
  FirstName: string;
  LastName: string;
};

const records: TestData[] = parse(
  fs.readFileSync("testdata/testdata.csv"),
  {
    columns: true,
    skip_empty_lines: true,
  }
);

records.forEach((record) => {
  test(`Get data from CSV - ${record.Id}`, async ({ page }) => {

    await page.goto("https://demoqa.com/automation-practice-form");

    await page.getByPlaceholder('First Name').fill(record.FirstName);
    await page.getByPlaceholder('Last Name').fill(record.LastName);

  });
});


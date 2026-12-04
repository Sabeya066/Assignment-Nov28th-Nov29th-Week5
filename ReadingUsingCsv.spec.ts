// In this file automated the flow of leaftap's application to read the data from CSV file


import { test, expect } from "@playwright/test";
import { parse } from "csv-parse/sync";
import fs from "fs";
import path from "path";

let pathOfCsv = fs.readFileSync("Util/Leaf.csv", "utf-8");
console.log(pathOfCsv);

let pathOfFile = path.resolve("Util/Leaf.csv");
console.log(pathOfFile);

let csvFile: any[] = parse(pathOfCsv, { skip_empty_lines: true, columns: true, trim: true });
//console.log(csvFile);

test.describe.serial("Running in serial mode", () => {

    for (let value of csvFile) {

        test(`Using csv for filling the data - Leaftap's application ${value.TCID}`, async ({ page }) => {

            await page.goto("http://leaftaps.com/opentaps/control/main");

            await page.getByLabel("Username", { exact: true }).fill(value.username);

            await page.getByText("Password", { exact: true }).fill(value.password);

            await page.locator("[type='submit']").click();

            // Navigating to CRMSFA link
            await page.locator("#label").click();

            // Clicking on the lead top navigation
            await page.locator("//a[@href='/crmsfa/control/leadsMain']").click();

            // Clicking on create lead
            await page.getByText("Create Lead").first().click();

            //Filling the form details
            await page.locator("#createLeadForm_companyName").fill(value.companyName);

            await page.locator("#createLeadForm_firstName").fill(value.firstName);

            await page.locator("#createLeadForm_lastName").fill(value.lastName);

            await page.locator("#createLeadForm_dataSourceId").selectOption({ label: value.dataSourceId });

            await page.locator("[name='marketingCampaignId']").selectOption({ value: value.marketingCampaignId });

            await page.locator("[name='industryEnumId']").selectOption({ index: Number(value.industryEnumId) });

            await page.locator("[name='currencyUomId']").selectOption({ value: value.currencyUomId });

            await page.locator("[id='createLeadForm_generalCountryGeoId']").selectOption({ value: value.generalCountryGeoId });

            await page.locator("[name='generalStateProvinceGeoId']").selectOption({ value: value.generalStateProvinceGeoId });

            //Getting the count of all states dropdown and printing the relevant options in console
            let stateDropdown = page.locator("[name='generalStateProvinceGeoId'] > option");
            let countOfState = await stateDropdown.count();
            //console.log(`The count of state dd is, ${countOfState}`);

            //console.log("The elements in state dropdown is:");

            for (let i = 0; i < countOfState; i++) {

                const element = await stateDropdown.nth(i).innerText();
                //console.log(element);

            }

            await page.locator("[value='Create Lead']").click();
            await expect(page).toHaveURL(/viewLead/);
            //console.log("Lead created successfully");

        })
    }

})

/* O/P: The count of state dd is, 36
The elements in state dropdown is:

ANDAMAN AND NICOBAR
ANDHRA PRADESH
ARUNACHAL PRADESH
ASSAM
BIHAR
CHANDIGARH
CHHATTISGARH
DADRA AND NAGER HAVELI
DAMAN AND DIU
GOA
GUJARAT
HARYANA
HIMACHAL PRADESH
JAMMU AND KASHMIR
JHARKHAND
KARNATAKA
KERALA
LAKSHADWEEP
MADHYA PRADESH
MAHARASHTRA
MANIPUR
MEGHALAYA
MIZORAM
NAGALAND
NEW DELHI
ORISSA
PONDICHERRY
PUNJAB
RAJASTHAN
SIKKIM
TAMILNADU
TRIPURA
UTTAR PRADESH
UTTARANCHAL
WEST BENGAL
Lead created successfully */
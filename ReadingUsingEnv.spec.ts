//In this program we are going to automate the leaftap's application and reade the data by using env file


import { test, expect } from "@playwright/test";
import dotenv from "dotenv";
import path from "path";

//For multiple files we can use to check the environment and I'm using it here for one file to just check environment before proceeding
let fName = process.env.envFileName || "Leaftaps";

//For single file -Instead of directly giving file name we can concatenate the file name for multiple files
dotenv.config({ path: path.join(__dirname, "../../Util/Leaftaps.env") });


test(`Using env for filling the data - Leaftap's application ${<string>process.env.TCID}`, async ({ page }) => {

    await page.goto(<string>process.env.L_URL);

    await page.getByLabel("Username", { exact: true }).fill(process.env.L_username as string);

    await page.getByText("Password", { exact: true }).fill(process.env.L_password as string);

    await page.locator("[type='submit']").click();

    // Navigating to CRMSFA link
    await page.locator("#label").click();

    // Clicking on the lead top navigation
    await page.locator("//a[@href='/crmsfa/control/leadsMain']").click();

    // Clicking on create lead
    await page.getByText("Create Lead").first().click();

    //Filling the form details
    await page.locator("#createLeadForm_companyName").fill(<string>process.env.L_companyName);

    await page.locator("#createLeadForm_firstName").fill(<string>process.env.L_firstName);

    await page.locator("#createLeadForm_lastName").fill(<string>process.env.L_lastName);

    await page.locator("#createLeadForm_dataSourceId").selectOption({ label: <string>process.env.L_dataSourceId });

    await page.locator("[name='marketingCampaignId']").selectOption({ value: <string>process.env.L_marketingCampaignId });

    await page.locator("[name='industryEnumId']").selectOption({ index: Number(process.env.L_industryEnumId) });

    await page.locator("[name='currencyUomId']").selectOption({ value: <string>process.env.L_currencyUomId });

    await page.locator("[id='createLeadForm_generalCountryGeoId']").selectOption({ value: <string>process.env.L_generalCountryGeoId });

    await page.locator("[name='generalStateProvinceGeoId']").selectOption({ value: <string>process.env.L_generalStateProvinceGeoId });

    //Getting the count of all states dropdown and printing the relevant options in console
    let stateDropdown = page.locator("[name='generalStateProvinceGeoId'] > option");
    let countOfState = await stateDropdown.count();
    console.log(`The count of state dd is, ${countOfState}`);

    console.log("The elements in state dropdown is:");

    for (let i = 0; i < countOfState; i++) {

        const element = await stateDropdown.nth(i).innerText();
        console.log(element);

    }

    await page.locator("[value='Create Lead']").click();
    await expect(page).toHaveURL(/viewLead/);
    console.log("Lead created successfully");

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
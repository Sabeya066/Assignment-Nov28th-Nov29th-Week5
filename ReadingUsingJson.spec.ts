/* In this file automated the flow of leaftap's application to read the data from Json file.
I have used two sets of test data and executed it in the serial mode
It can be run in parallel mode if we remove this for of loops
And instead of fields user definaed name we can directly pass the values
Eg:formData.firstName
 */


import { test, expect } from "@playwright/test";
import formData from "../../Util/Leaftaps.json"

test.describe.serial("To run the test in serial order", () => {

    for (let fields of formData) {
        test(`Using json filling the data - Leaftap's application - ${fields.TCID}`, async ({ page }) => {

            await page.goto("http://leaftaps.com/opentaps/control/main");

            await page.getByLabel("Username", { exact: true }).fill(fields.username);

            await page.getByText("Password", { exact: true }).fill(fields.password);

            await page.locator("[type='submit']").click();

            // Navigating to CRMSFA link
            await page.locator("#label").click();

            // Clicking on the lead top navigation
            await page.locator("//a[@href='/crmsfa/control/leadsMain']").click();

            // Clicking on create lead
            await page.getByText("Create Lead").first().click();

            //Filling the form details
            await page.locator("#createLeadForm_companyName").fill(fields.companyName);

            await page.locator("#createLeadForm_firstName").fill(fields.firstName);

            await page.locator("#createLeadForm_lastName").fill(fields.lastName);

            await page.locator("#createLeadForm_dataSourceId").selectOption({ label: fields.dataSourceId });

            await page.locator("[name='marketingCampaignId']").selectOption({ value: fields.marketingCampaignId });

            await page.locator("[name='industryEnumId']").selectOption({ index: fields.industryEnumId });

            await page.locator("[name='currencyUomId']").selectOption({ value: fields.currencyUomId });

            await page.locator("[id='createLeadForm_generalCountryGeoId']").selectOption({ value: fields.generalCountryGeoId });

            await page.locator("[id='createLeadForm_generalStateProvinceGeoId']").selectOption({ value: fields.generalStateProvinceGeoId });

            //Getting the count of all states dropdown and printing the relevant options in console
            let stateDropdown = page.locator("[id='createLeadForm_generalStateProvinceGeoId'] > option");
            let countOfState = await stateDropdown.count();
            console.log(`The count of state dd is, ${countOfState}`);

            console.log("The elements in state dropdown is:");

            for (let i = 0; i < countOfState; i++) {
                const element = await stateDropdown.nth(i).allTextContents();
                console.log(element);

            }

            await page.locator("[value='Create Lead']").click();
            await expect(page).toHaveURL(/viewLead/);
            console.log("Lead created successfully");

        })
    }

})

/* O/P: The count of state dd is, 36
The elements in state dropdown is:
[ '' ]
[ 'ANDAMAN AND NICOBAR' ]
[ 'ANDHRA PRADESH' ]
[ 'ARUNACHAL PRADESH' ]
[ 'ASSAM' ]
[ 'BIHAR' ]
[ 'CHANDIGARH' ]
[ 'CHHATTISGARH' ]
[ 'DADRA AND NAGER HAVELI' ]
[ 'DAMAN AND DIU' ]
[ 'GOA' ]
[ 'GUJARAT' ]
[ 'HARYANA' ]
[ 'HIMACHAL PRADESH' ]
[ 'JAMMU AND KASHMIR' ]
[ 'JHARKHAND' ]
[ 'KARNATAKA' ]
[ 'KERALA' ]
[ 'LAKSHADWEEP' ]
[ 'MADHYA PRADESH' ]
[ 'MAHARASHTRA' ]
[ 'MANIPUR' ]
[ 'MEGHALAYA' ]
[ 'MIZORAM' ]
[ 'NAGALAND' ]
[ 'NEW DELHI' ]
[ 'ORISSA' ]
[ 'PONDICHERRY' ]
[ 'PUNJAB' ]
[ 'RAJASTHAN' ]
[ 'SIKKIM' ]
[ 'TAMILNADU' ]
[ 'TRIPURA' ]
[ 'UTTAR PRADESH' ]
[ 'UTTARANCHAL' ]
[ 'WEST BENGAL' ]
Lead created successfully */
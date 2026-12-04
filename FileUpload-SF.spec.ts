// In this program automated the sF application and this is automated based on the uploading file scenario

import { test, expect } from "@playwright/test";
import path from "path";

//This use is taken from the storage state steps of login
//await page.context().storageState("LoginData/Sf.json")

test.use({ storageState: "LoginData/SF.json" })
test("Uploading a file in the Salesforce application", async ({ page, context }) => {

    await page.goto("https://orgfarm-9bfd367051-dev-ed.develop.lightning.force.com/lightning/page/home");

    //Clicking the app launcher
    await page.locator("[aria-label='App']").click();

    await page.waitForLoadState("domcontentloaded");

    //Clicking the view All
    await page.locator("[aria-label='View All Applications']").click();

    //Clicking on the accounts
    await page.locator("[data-label='Accounts']").click();

    //Creating new account
    await page.locator("//a[@title='New']").click();

    //Filling the account name
    await page.getByRole("textbox", { name: "Account Name" }).fill("sabeya");

    //Rating Dropdown
    await page.locator("[aria-label='Rating']").first().click();

    await page.locator("//span[@title='Warm' and text()='Warm']").click();

    //Type dropdown
    await page.locator("[aria-label='Type']").first().click();

    await page.locator("//span[text()='Prospect']").click();

    //Industry dropdown
    await page.locator("[aria-label='Industry']").first().click();

    await page.locator("//span[@title='Banking']").click();

    //Ownership dropdown
    await page.locator("[aria-label='Ownership']").first().click();

    await page.locator("//span[@title='Public']").click();

    //Saving the details
    await page.locator("[name='SaveEdit']").click();

    //Asserting the lead created
    await expect(page.locator("//span[@title='We found no potential duplicates of this Account.']")).toBeVisible();
    console.log("Account Created in SF successfully");
    /* 
        /Using setInputFiles the code is not working due to some background event missing or triggered to upload the fike
    
        Uploading the files using setInputFiles()
        const inputFile = page.locator("//input[@type='file']");
        await inputFile.setInputFiles("Util/Logo.png"); */
    const filePath = path.join(__dirname, "../../Util/Logo.png");

    const [fileUploader] = await Promise.all([page.waitForEvent("filechooser"),
    page.locator("//a[@title='Upload Files']").click()
    ]);

    await fileUploader.setFiles(filePath);

    const doneBtn = page.locator("//span[text()='Done']");
    // Ensuring the button is enabled/clickable after the file finishes uploading
    await expect(doneBtn).toBeEnabled({ timeout: 15000 });
    await doneBtn.click();

    const titleOfUpload = await page.title();
    console.log(titleOfUpload);

    await page.waitForTimeout(5000);

    let uploadedFile = page.locator("//span[@title='Logo']");
    console.log(await uploadedFile.innerText());

    await expect(page.locator("//span[@title='Logo']")).toContainText("Logo");

})

/* O/P: Account Created in SF successfully
sabeya | Account | Salesforce
Logo */
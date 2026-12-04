//In this program we are going to use dot env to read the test data and use it in our salesforce application

import { test } from "@playwright/test";
import dotenv from "dotenv";

//console.log(process.env.username);

// Using Single env file to read the data
//dotenv.config({path: "Util/Qa.env"});

//Using multiple env file to read the data
let fName = process.env.envFiles || "Qa" || "Staging";
dotenv.config({ path: `Util/${fName}.env` });


test("Using Env to fetch the data in Salesforce login", async ({ page }) => {

    await page.goto(<string>process.env.url_Sf);

    await page.getByPlaceholder("Enter your email address...", { exact: true }).fill(<string>process.env.username_Sf);

    await page.keyboard.press("Enter");

    await page.locator("//input[@name='password']").fill(process.env.password_sf as string);

    await page.locator("//button[@type='button']/parent::identitylogin-button").click();

})
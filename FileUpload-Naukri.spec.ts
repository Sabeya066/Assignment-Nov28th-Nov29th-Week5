//In this program we are going to upload the resume in Naukri using setInputFiles method

import { test, expect } from "@playwright/test";
import path from "node:path"

test("Uploading Resume in Naukri application", async ({ page }) => {

    await page.goto("https://www.naukri.com/registration/createAccount");

    await page.getByLabel("I'm experienced.   I have work experience (excluding internships)").click();

    let upload = page.locator("input[type='file']");

    await upload.setInputFiles("Util/Sabeya_A Job Resume.pdf");

    const afterUpload = await page.locator("[class='file-name ellipsis']").innerText();
    console.log(afterUpload);

    await expect(page.locator("[class='file-name ellipsis']")).toHaveText("Sabeya_A Job Resume.pdf");

})

//O/P: Sabeya_A Job Resume.pdf

/* I have used another approach to understand the File upload concept which is by using
file chooser event and set files method */

test.only("Used filechooser Event and setFiles method to upload the file - Naukri", async ({ page }) => {

    await page.goto("https://www.naukri.com/registration/createAccount");

    await page.locator("//p[normalize-space()='I have work experience (excluding internships)']").click();

    let upload = page.waitForEvent("filechooser");

    await page.locator("//button[text()='Upload Resume']").click();

    const afterUpload = await upload;

    await afterUpload.setFiles(path.join(__dirname, "../../Util/Sabeya_A Job Resume.pdf"));

    await expect(page.locator("[class='file-name ellipsis']")).toContainText(/Sabeya_A/);

})
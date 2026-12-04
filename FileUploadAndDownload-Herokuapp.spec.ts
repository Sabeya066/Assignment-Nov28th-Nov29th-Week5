// In this file we are going to automate the herokuapp application based on file upload and download

import { test, expect } from "@playwright/test";
import path from "path";

test("Uploading File -Herokuapp", async ({ page }) => {

    await page.goto("https://the-internet.herokuapp.com/upload");

    //Uploading the files without using upload button

    const filePath = path.join(__dirname, "../../Util/Logo.png");

    const [uploader] = await Promise.all([page.waitForEvent("filechooser"),
    page.locator("[id='drag-drop-upload']").click()
    ]);

    await uploader.setFiles(filePath);

    let text = await page.locator(".dz-filename").first().innerText();
    console.log(`The text is :${text}`);

    await expect(page.locator("//div[@class='dz-success-mark dz-clickable dz-started']//div[@class='dz-filename']")).toContainText("Logo.png");

    console.log("File Uploaded successfully")

})

/* O/P: The text is :Logo.png
File Uploaded successfully */


test.only("Downloading File - Herokuapp", async ({ page }) => {

    await page.goto("https://the-internet.herokuapp.com/download");

    // Creating the event for download
    const downloadEvent = page.waitForEvent("download");

    // Performing the click action before resolving the promise
    await page.locator("//a[@href='download/file.json']").click();

    //resolving the promise
    const fileDownloaded = await downloadEvent;

    fileDownloaded.saveAs(`Util/${fileDownloaded.suggestedFilename()}`);

    const expectedText = "file.json";
    const receivedText = fileDownloaded.suggestedFilename();

    //Used assertion for verifying the download
    await expect(expectedText).toBe(receivedText);

    console.log("File downloaded successfully");

})

// O/P: File downloaded successfully
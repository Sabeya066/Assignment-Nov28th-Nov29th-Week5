// Uploading multiple files in leafground application using setInputFiles() method

import { test, expect } from "@playwright/test"
import path from "path";

test("Uploading multiple image -Leafground", async ({ page }) => {

    await page.goto("https://www.leafground.com/file.xhtml");

    // Create the event 
    const eventOfUpload = page.waitForEvent("filechooser");

    //clicking the upload button
    await page.locator("[class='ui-button ui-widget ui-state-default ui-corner-all ui-button-text-icon-left ui-fileupload-choose']").click();

    //Resolving the promise
    const afterFileUpload = await eventOfUpload;

    // Configuring two file paths
    const filePath1 = path.join(__dirname, "../../Util/Logo.png");
    const filePath2 = path.join(__dirname, "../../Util/Testleaf.png");

    // Passing two files as an array
    await afterFileUpload.setFiles([filePath1, filePath2]);

    //Using assertion verifying if all the uploaded files are present
    await expect(page.locator("[class='ui-fileupload-filename']", { hasText: "Logo.png" })).toBeVisible();

    await expect(page.locator("[class='ui-fileupload-filename']", { hasText: "Testleaf.png" })).toBeVisible();

    console.log("Multiple files uploaded successfully");

})

// O/P: Multiple files uploaded successfully
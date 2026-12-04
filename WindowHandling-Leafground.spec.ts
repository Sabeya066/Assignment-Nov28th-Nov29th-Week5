/* In this program we demonstrated how to handle the windows using 
sequentail and concurrent approach - - Parent/child windows */


import { test, Page, expect } from "@playwright/test";

test("Handling Windows in leaftaps application - Sequential approach", async ({ page, context }) => {

    await page.goto("https://www.leafground.com/window.xhtml");

    let parent = context.waitForEvent("page");

    await page.locator("//span[text()='Open']").click();

    let childWindow = await parent;

    await childWindow.getByPlaceholder("E-mail Address", { exact: true }).fill("sabeya@gmail.com");

    await childWindow.getByPlaceholder("Write your message...", { exact: true }).fill("Email Id filled and commited");

    await childWindow.close();

    await page.bringToFront();

    let secondParent = context.waitForEvent("page");

    await page.locator("//span[text()='Open Multiple']").click();

    let multipleChild = await secondParent;

    let count = context.pages();
    console.log(`The total opened windows are: ${count.length}`);

})

// O/P: The total opened windows are: 3


test.only("Handling Windows in leaftaps application - Concurrent approach", async ({ page, context }) => {

    await page.goto("https://www.leafground.com/window.xhtml");

    let [parentWindow] = await Promise.all([context.waitForEvent("page"),
    page.locator("//span[text()='Open']").click()
    ]);
    await parentWindow.waitForLoadState("domcontentloaded");

    const count = parentWindow.context().pages();
    console.log(`The total count after the click action1 is: ${count.length}`);

    let dashboard: Page | undefined;

    for (let i = 0; i < count.length; i++) {
        let title = await count[i].title();
        console.log(title);
        let url = count[i].url();
        console.log(url);

        if (url === "https://www.leafground.com/dashboard.xhtml") {
            dashboard = count[i];
        }
    }

    await dashboard?.getByPlaceholder("E-mail Address", { exact: true }).fill("sabeya@gmail.com");

    await dashboard?.getByPlaceholder("Write your message...", { exact: true }).fill("Email Id filled and commited");

    await dashboard?.close();

    await page.bringToFront();

    let [secondParentWindow] = await Promise.all([context.waitForEvent("page"),
    page.locator("//span[text()='Open Multiple']").click()
    ]);

    await secondParentWindow.waitForLoadState("domcontentloaded");

    let count2 = secondParentWindow.context().pages();
    console.log(`The count of total windows after clicking multiple is: ${count2.length}`);

    let dashboardRef2: Page | undefined;
    let webtableRef2: Page | undefined;

    for (let i = 0; i < count2.length; i++) {

        let title = await count2[i].title();
        console.log(title);
        let url = count2[i].url();
        console.log(url);

        if (title === "Web Table") {
            webtableRef2 = count2[i];
        }

        else if (title === "Dashboard") {
            dashboardRef2 = count2[i];
        }

    }

    await expect(webtableRef2!.getByRole("textbox", { name: "Search", exact: true })).toBeEnabled();
    await expect(dashboardRef2!.getByPlaceholder("E-mail Address", { exact: true })).toBeEditable();

    console.log("Assertions passed - Multiple windows opened");

})

/* O/P:he total count after the click action1 is: 2
Window
https://www.leafground.com/window.xhtml
Dashboard
https://www.leafground.com/dashboard.xhtml
The count of total windows after clicking multiple is: 3
Window
https://www.leafground.com/window.xhtml;jsessionid=node0e9vcasni8qjj16r2i51nw75ca7960757.node0
Web Table
https://www.leafground.com/table.xhtml
Dashboard
https://www.leafground.com/dashboard.xhtml
Assertions passed - Multiple windows opened */
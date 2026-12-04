
//In this program we are using the concurrent approach to handle the windows

import { test, Page } from "@playwright/test";

test("ConcurrectApproach - Leafgrouund", async ({ page, context }) => {

    await page.goto("https://www.leafground.com/window.xhtml");

    const [newWindow] = await Promise.all([context.waitForEvent("page"),
    page.getByRole("button", { name: "Open", exact: true }).click()
    ]);

    await newWindow.waitForLoadState("domcontentloaded");

    const countOfAllWindows = newWindow.context().pages();
    console.log(`The total no of windows is: ${countOfAllWindows.length}`);

    let dashboardRef: Page | undefined;
    for (let i = 0; i < countOfAllWindows.length; i++) {

        const title = await countOfAllWindows[i].title();
        console.log(`Window ${i} : ${title}`);

        if (title === "Dashboard") {
            dashboardRef = countOfAllWindows[i];
        }

    }

    await dashboardRef?.getByPlaceholder("E-mail Address", { exact: true }).fill("sabeya@gmail.com");
    await dashboardRef?.getByPlaceholder("Write your message...", { exact: true }).fill("Email id filled");

})
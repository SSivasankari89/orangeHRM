import{test as setup} from "@playwright/test";

setup("Authenticate User",async({page})=>
{

    await page.goto("");
    await page.locator().fill();
    await page.locator().fill();
    await page.locator().click();

    await page.waitForURL();
    //save authentication state:
    await page.context().storageState({

        path:"playwright/.auth/user.json"
    });
})
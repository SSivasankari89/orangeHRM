import{test,expect} from "@playwright/test";

test(" Page screenshot",async({page})=>
{

    await page.goto("https://www.google.com");
   // await page.waitForTimeout(5000);
   await page.screenshot({path:'tests/screenshots/'+Date.now()+'HomePage.png'});
   
})

test("Full page screenshot", async({page})=>
{
    await page.goto("https://www.facebook.com");
    await page.screenshot({path:'tests/screenshots/'+Date.now()+'FullPage.png',fullPage:true})
}
)

/*test("Specific Elements", async({page})=>
{

})*/

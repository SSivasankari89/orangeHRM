import{expect} from '@playwright/test';
import {loginPage} from '../Pages/login';
import {homePage} from '../Pages/homePage';
import {customtest} from '../util/test-base.js';


customtest('validation1@reg',async({page, testDataForLogin})=>
{

       const login=new loginPage(page);
    await login.gotoLoginPage();
    const username = process.env.USER_NAME;
    const password = process.env.PASSWORD;
    if (!username || !password) {
        throw new Error('Set USER_NAME and PASSWORD in GitHub Actions secrets or the local environment.');
    }

 
    await login.validLogin(username, password);
    await page.waitForTimeout(3000);
    await login.afterLogin(username);
    await page.waitForTimeout(3000);

    const home=new homePage(page);
    await home.displayAllProducts(testDataForLogin.selectProd.prod);

});


import{expect} from '@playwright/test';
import {loginPage} from '../Pages/login';
import {homePage} from '../Pages/homePage';
import {customtest} from '../util/test-base.js';


customtest('validation1@reg',async({page, testDataForLogin})=>
{
    const username = process.env.LOGIN_USERNAME;
    const password = process.env.LOGIN_PASSWORD;
    expect(username, 'Set LOGIN_USERNAME in the environment or GitHub Actions secrets.').toBeTruthy();
    expect(password, 'Set LOGIN_PASSWORD in the environment or GitHub Actions secrets.').toBeTruthy();

    const login=new loginPage(page);
    await login.gotoLoginPage();
    await login.validLogin(username, password);
    await page.waitForTimeout(3000);
    await login.afterLogin();
    await page.waitForTimeout(3000);

    const home=new homePage(page);
    await home.displayAllProducts(testDataForLogin.selectProd.prod);

});


import{expect} from '@playwright/test';
import {loginPage} from '../Pages/login';
import {homePage} from '../Pages/homePage';
import{loginInput} from '../testData/loginInput.js';
import {customtest} from '../util/test-base.js';


customtest('validation1',async({page, testDataForLogin})=>
{
    const login=new loginPage(page);
    await login.gotoLoginPage();
    await login.validLogin(testDataForLogin.credentials.username, testDataForLogin.credentials.password);                                                                                                                                                                                                                                                                               
    await page.waitForTimeout(3000);
    await login.afterLogin();
    await page.waitForTimeout(3000);

    const home=new homePage(page);
    await home.displayAllProducts(testDataForLogin.selectProd.prod);

});


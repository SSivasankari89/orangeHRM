
    import {expect} from '@playwright/test';  
    import 'dotenv/config';

    exports.loginPage=class loginPage{

        constructor(page)
        {
            this.page=page;
            this.loginLink=page.locator("#login2");
            this.userName=page.locator("#loginusername");
            this.password=page.locator("#loginpassword");
            this.loginBtn=page.locator('//button[normalize-space()="Log in"]');
            this.welcomeUser=page.locator("#nameofuser");

        }

        async gotoLoginPage(){

            await this.page.goto("https://demoblaze.com/index.html");
        }

        async validLogin(username,password)
        {
            await this.loginLink.click();
            await this.userName.fill(username);
            await this.password.fill(password);
            await this.loginBtn.click();
            

        }

        async afterLogin(username)
        {
            await expect(this.welcomeUser).toHaveText(`Welcome ${username}`);
        }
    }
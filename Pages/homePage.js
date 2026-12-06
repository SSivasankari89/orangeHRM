import {expect} from '@playwright/test';  
import 'dotenv/config';
exports.homePage=class homePage
{
    constructor(page)
    {
        this.page=page;

    }

    async displayAllProducts(prod)
    {
        const productLink=this.page.getByRole('link',{name:prod,exact:true});
        await expect(productLink).toBeVisible();
        await productLink.click();
        await expect(this.page).toHaveURL(/prod\.html/);
    }


}




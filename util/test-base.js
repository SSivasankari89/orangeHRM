import { test as base } from "@playwright/test";

exports.customtest=base.test.extend(
{
 // baseURL: process.env.BASE_URL, 
 testDataForLogin:
    {
        username : process.env.USERNAME,
        password : process.env.PASSWORD
    }

}
)

exports.customtest = base.extend({
  testDataForLogin: async ({}, use) => {
    const selectProd={
        prod : 'Nexus 6'
    };
    await use({ selectProd });

  }
});
import { test as base } from "@playwright/test";

/*exports.customtest=base.test.extend(
{
 testDataForLogin:
    {
        username : "siva_1",
        password : "pass1"
    }

}
)*/

exports.customtest = base.extend({
  testDataForLogin: async ({}, use) => {
    const selectProd={
        prod : 'Nexus 6'
    };
    await use({ selectProd });

  }
});
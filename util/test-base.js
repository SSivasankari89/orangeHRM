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
    const credentials = {
      username: 'siva_1',
      password: 'pass1'
    };

    const selectProd={
        prod : 'Nexus 6'
    };
    await use({ credentials, selectProd });

  }
});
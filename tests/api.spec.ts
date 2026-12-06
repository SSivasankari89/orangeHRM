import{test,expect} from "@playwright/test"

test("Get user", async({request})=>
{

   const response = await request.get("https://reqres.in/api/users?page=2");
   const body = await response.json();
   console.log(body);
   expect(response.status()).toBe(200);
})
/*
test("Create user", async({request})=>
{

})

test("Update user", async({request})=>
{

})
test("Delete user", async({request})=>
{

})
*/
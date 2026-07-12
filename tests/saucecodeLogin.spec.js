import {test} from "playwright/test"

test("fill", async({page})=>{
    //login
await page.goto("https://www.saucedemo.com/ ")
await page.locator('#user-name').fill("standard_user")
await page.locator ('#user-name').fill('locked_out_user')
await page.locator('#password').type('secret_sauce')
//TM1
await page.locator('#login-button').click()

//branch 1

//team member2
})
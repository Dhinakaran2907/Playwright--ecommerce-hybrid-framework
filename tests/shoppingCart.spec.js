const {test,expect} = require('@playwright/test')
import { shoppingCart } from '../Pages/shoppingCart'
import config from '../test-data/config.json' assert {type: 'json'}
import { LoginPage } from '../Pages/loginPage'

test("Add Items to Cart", async ({page}) => {
    const login = new LoginPage(page)

    await page.goto(config.baseURL)

    await login.logIn("standard_user", "secret_sauce")

    const addItems = new shoppingCart(page)

    await addItems.addItems()
})

test("Remove Items from Cart", async ({page}) => {
    const login = new LoginPage(page)

    await page.goto(config.baseURL)

    await login.logIn("standard_user", "secret_sauce")

    const products = new shoppingCart(page)

    await products.addItems()
    await products.removeItems()

    
})
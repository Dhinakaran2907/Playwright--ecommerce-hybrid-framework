const {test,expect} = require('@playwright/test')
import config from '../test-data/config.json' assert {type: 'json'}
import { ProductsPage } from '../Pages/products'
import { LoginPage } from '../Pages/loginPage'

test("Able to Select products", async ({page}) => {
   
    const login = new LoginPage(page)
    await page.goto(config.baseURL)

    await login.logIn("standard_user", "secret_sauce")

    const productsPage = new ProductsPage(page)

    await productsPage.selectProduct()

})

test("Able to Sort the products", async ({page}) => {
    
    const login = new LoginPage(page)
    await page.goto(config.baseURL)

    await login.logIn("standard_user", "secret_sauce")

    const sort = new ProductsPage(page)

    await sort.sortMenu()
})

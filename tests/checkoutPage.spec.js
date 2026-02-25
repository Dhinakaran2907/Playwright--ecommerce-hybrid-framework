const {test,expect} = require('@playwright/test')
import { LoginPage } from '../Pages/loginPage'
import { shoppingCart } from '../Pages/shoppingCart'
import { CheckOut} from '../Pages/checkoutPage'
import checkout from '../test-data/checkout.json' assert {type:'json'}
import config from '../test-data/config.json' assert {type: 'json'}

test("order checkout", async ({page}) => {
    const login = new LoginPage(page)

    await page.goto(config.baseURL)
    await login.logIn("standard_user","secret_sauce")

    // Add products to the cart
    const shopping = new shoppingCart(page)
    await shopping.addItems()

    // Placing order
    const order = new CheckOut(page)
    await order.placeOrder(checkout.firstname,checkout.lastname,checkout.postal)
    
})
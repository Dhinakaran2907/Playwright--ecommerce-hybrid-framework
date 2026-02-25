const {expect} = require('@playwright/test')

export class CheckOut{
    constructor(page){
        this.page = page
        this.cart = "//a[@class='shopping_cart_link']"
        this.Checkout = "//button[@id='checkout']"
        this.previous = "//button[@id='continue-shopping']"
        this.firstname = "//input[@id='first-name']"
        this.lastname = "//input[@id='last-name']"
        this.postalcode = "//input[@id='postal-code']"
        this.continue = "//input[@id='continue']"
        this.cancel = "//button[@id='cancel']"
        this.paymentInfo = "//div[normalize-space()='Payment Information:']"
        this.deliveryinfo = "//div[normalize-space()='Shipping Information:']"
        this.price = "//div[normalize-space()='Price Total']"
        this.finish = "//button[@id='finish']"
        this.orderverification = "//h2[normalize-space()='Thank you for your order!']"
        this.backhome = "//button[@id='back-to-products']"
        this.verifyHomePage = "//div[normalize-space()='Sauce Labs Backpack']"
    }

    async placeOrder(first, last, pin){
        await this.page.click(this.cart)
        await this.page.click(this.previous)
        await expect(this.page.locator(this.verifyHomePage)).toBeVisible()

        await this.page.click(this.cart)
        await this.page.click(this.Checkout)
        await this.page.click(this.cancel)
       
        await this.page.click(this.Checkout)
        await this.page.type(this.firstname, first)
        await this.page.type(this.lastname, last)
        await this.page.type(this.postalcode, pin)
        await this.page.click(this.continue)

        await expect(this.page.locator(this.paymentInfo)).toBeVisible()
        await expect(this.page.locator(this.deliveryinfo)).toBeVisible()
        await expect(this.page.locator(this.price)).toBeVisible()

        await this.page.click(this.finish)
        await expect(this.page.locator(this.orderverification)).toBeVisible()

        await this.page.click(this.backhome)
        await expect(this.page.locator(this.verifyHomePage)).toBeVisible()
    }
}
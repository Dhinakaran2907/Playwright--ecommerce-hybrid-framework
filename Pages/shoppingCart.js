const {expect} = require('@playwright/test')

export class shoppingCart{
    constructor(page){
        this.page = page
        this.addToCart1 = "//button[@id='add-to-cart-sauce-labs-backpack']"
        this.addToCart2 = "//button[@id='add-to-cart-sauce-labs-bike-light']"
        this.addToCart3 = "//button[@id='add-to-cart-sauce-labs-bolt-t-shirt']"
        this.addToCart4 = "//button[@id='add-to-cart-sauce-labs-fleece-jacket']"
        this.addToCart5 = "//button[@id='add-to-cart-sauce-labs-onesie']"
        this.addToCart6 = "//button[@id='add-to-cart-test.allthethings()-t-shirt-(red)']"
        this.cart = "//a[@class='shopping_cart_link']"
        this.verifyCart1="//div[normalize-space()='Sauce Labs Backpack']"
        this.verifyCart2="//div[normalize-space()='Sauce Labs Bike Light']"
        this.verifyCart3="//div[normalize-space()='Sauce Labs Bolt T-Shirt']"
        this.verifyCart4="//div[normalize-space()='Sauce Labs Fleece Jacket']"
        this.verifyCart5="//div[normalize-space()='Sauce Labs Fleece Jacket']"
        this.verifyCart6="//div[normalize-space()='Test.allTheThings() T-Shirt (Red)']"
        this.previous = "//button[@id='continue-shopping']"
        this.removeItem1 = "//button[@id='remove-sauce-labs-backpack']"
        this.removeItem2 = "//button[@id='remove-sauce-labs-bike-light']"
        this.removeItem3 = "//button[@id='remove-sauce-labs-bolt-t-shirt']"
        this.removeItem4 = "//button[@id='remove-sauce-labs-fleece-jacket']"
        this.removeItem5 = "//button[@id='remove-sauce-labs-onesie']"
        this.removeItem6 = "//button[@id='remove-test.allthethings()-t-shirt-(red)']"
        
    }

    async addItems(){
        await this.page.click(this.addToCart1)
        await this.page.click(this.cart)
        await expect(this.page.locator(this.verifyCart1)).toBeVisible()
        await this.page.click(this.previous)

        await this.page.click(this.addToCart2)
        await this.page.click(this.cart)
        await expect(this.page.locator(this.verifyCart2)).toBeVisible()
        await this.page.click(this.previous)

        await this.page.click(this.addToCart3)
        await this.page.click(this.cart)
        await expect(this.page.locator(this.verifyCart3)).toBeVisible()
        await this.page.click(this.previous)

        await this.page.click(this.addToCart4)
        await this.page.click(this.cart)
        await expect(this.page.locator(this.verifyCart4)).toBeVisible()
        await this.page.click(this.previous)

        await this.page.click(this.addToCart5)
        await this.page.click(this.cart)
        await expect(this.page.locator(this.verifyCart5)).toBeVisible()
        await this.page.click(this.previous)

        await this.page.click(this.addToCart6)
        await this.page.click(this.cart)
        await expect(this.page.locator(this.verifyCart6)).toBeVisible()
        await this.page.click(this.previous)
    }

      async removeItems(){
        await this.page.click(this.cart)
        await this.page.click(this.removeItem1)
        await this.page.click(this.removeItem2)
        await this.page.click(this.removeItem3)
        await this.page.click(this.removeItem4)
        await this.page.click(this.removeItem5)
        await this.page.click(this.removeItem6)
    }
}



  

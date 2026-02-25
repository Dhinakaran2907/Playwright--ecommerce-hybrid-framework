const {expect} = require('@playwright/test')

export class ProductsPage{
    constructor(page){
        this.page = page
        this.product1 = "//div[normalize-space()='Sauce Labs Backpack']"
        this.product2 = "//div[normalize-space()='Sauce Labs Bike Light']"
        this.product3 = "//div[normalize-space()='Sauce Labs Bolt T-Shirt']"
        this.product4 = "//div[normalize-space()='Sauce Labs Fleece Jacket']"
        this.product5 = "//div[normalize-space()='Sauce Labs Onesie']"
        this.product6 = "//div[normalize-space()='Test.allTheThings() T-Shirt (Red)']"
        this.previous = "//button[@id='back-to-products']"
        this.inventory1 = "//div[@class='inventory_details_name large_size']"
        this.sort = "//select[@class='product_sort_container']"
     
    }


    async selectProduct(){
        await this.page.click(this.product1)
        await expect(this.page.locator(this.inventory1)).toBeVisible()
        await this.page.click(this.previous)
        await this.page.click(this.product2)
        await expect(this.page.locator(this.inventory1)).toBeVisible()
        await this.page.click(this.previous)
        await this.page.click(this.product3)
        await expect(this.page.locator(this.inventory1)).toBeVisible()
        await this.page.click(this.previous)
        await this.page.click(this.product4)
        await expect(this.page.locator(this.inventory1)).toBeVisible()
        await this.page.click(this.previous)
        await this.page.click(this.product5)
        await expect(this.page.locator(this.inventory1)).toBeVisible()
        await this.page.click(this.previous)
        await this.page.click(this.product6)
        await expect(this.page.locator(this.inventory1)).toBeVisible()
        await this.page.click(this.previous)
    }

    async sortMenu(){
        await this.page.click(this.sort)
        await this.page.selectOption(this.sort, {value : "hilo"})
        await expect(this.page.locator(this.product4)).toBeVisible()

       await this.page.click(this.sort)
        await this.page.selectOption(this.sort, {value : "lohi"})
        await expect(this.page.locator(this.product5)).toBeVisible()

        await this.page.click(this.sort)
        await this.page.selectOption(this.sort,{value : "za"})
        await expect(this.page.locator(this.product6)).toBeVisible()

       await this.page.click(this.sort)
        await this.page.selectOption(this.sort, {value : "az"})
        await expect(this.page.locator(this.product1)).toBeVisible()
    }
}





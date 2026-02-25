const {expect} = require('@playwright/test')

export class HomePage{
    constructor(page){
        this.page = page
        this.menu = "//button[@id='react-burger-menu-btn']"
        this.logoutOption = "//a[@id='logout_sidebar_link']"
        this.loginPage = "//div[@class='login_logo']"
        

    }

    async verifyMenu(){
    
        await expect(this.page.locator(this.menu)).toBeVisible()
    }

    async verifyLogout(){

        await expect(this.page.locator(this.loginPage)).toBeVisible()
    }

    async logOut(){
        await this.page.click(this.menu)
        await this.page.hover(this.logoutOption)
        await this.page.click(this.logoutOption)
    }
}
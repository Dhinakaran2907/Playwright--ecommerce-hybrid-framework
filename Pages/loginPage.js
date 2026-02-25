//import locators from '../test-data/locators.json' assert {type: 'json'}
const {expect} = require('@playwright/test')

export class LoginPage{


    constructor(page)
    {
      this.page = page
      this.username = "//input[@id='user-name']"
      this.password = "//input[@id='password']"
      this.loginbutton = "//input[@id='login-button']"
      this.verifylogin = "//div[@class='app_logo']"
    }

    async verifyLogin(){
       await expect(this.page.locator(this.verifylogin)).toBeVisible()
    }

    async logIn(user, pass){
        await this.page.type(this.username, user)
        await this.page.type(this.password, pass)
        await this.page.click(this.loginbutton)
    }


}


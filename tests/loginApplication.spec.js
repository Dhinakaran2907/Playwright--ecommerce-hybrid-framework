const {test,expect} = require('@playwright/test')
import { HomePage } from '../Pages/homePage'
import { LoginPage } from '../Pages/loginPage'
import usersdata from '../test-data/users.json' assert {type: 'json'}
import config from '../test-data/config.json' assert {type: 'json'}
import { generateTestTitle } from '../utils/testHelper'




     usersdata.users.forEach(user => {

     test(generateTestTitle(user), async ({page}) => {
              
              const login = new LoginPage(page)

              await page.goto(config.baseURL)

              await login.logIn(user.username,user.password)

              await login.verifyLogin() // to verify login


              const logout = new HomePage(page)

              await logout.verifyMenu() // to verify HomePage

              await logout.logOut()

              await logout.verifyLogout() // to verify logout

              })

      })        



         




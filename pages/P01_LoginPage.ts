import { Page } from '@playwright/test';
import { Utility , environment, testData} from '../utilities/utility';


export class P01_LoginPage {
  constructor(private page: Page) {}

/*************************Function goto******************** */
 async GoToLoginPage()
 {
 await Utility.GoToURL(this.page,environment.shopping_page)
 }


  async login(username: string, password: string)
  {
    await Utility.Fill(this.page, '#user-name', username);
    await Utility.Fill(this.page, '#password', password);

  }

async pressed_LoginBtn()
 {
    await Utility.Click(this.page,"#login-button");
 }


async verify_Login_successful()
{
    await Utility.verifyURL(this.page,environment.shopping_page);
 }

 async verify_FailedLogin()
 {
     await Utility.VerifyTextToBeVisible(this.page,"text=Epic sadface: Username and password do not match any user in this service");
  }

async takeScreen(Name_photo:string)
{
 await   Utility.TakeScreenshot(this.page,Name_photo);
    }







}
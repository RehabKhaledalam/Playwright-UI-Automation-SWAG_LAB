import { Page, expect } from '@playwright/test';
import { Utility, environment } from '../utilities/utility';
import testData from '../data/testData.json';

export class P10_Logout{
  constructor(private page: Page) {}

/**************************************ClickLogout***************************************** */
async PressedMenuItem()
{
          //  PressedMenuItem
  await Utility.Click(this.page,'#react-burger-menu-btn');

      //Pressed Logout
  await Utility.Click(this.page,'#logout_sidebar_link');

  //verify Logout
  await Utility.verifyURL(this.page,environment.login_page);

}

}
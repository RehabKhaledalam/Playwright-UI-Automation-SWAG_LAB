import { Page, expect } from '@playwright/test';
import { Utility, environment } from '../utilities/utility';
import testData from '../data/testData.json';

export class P07_CancelCheckout{
  constructor(private page: Page) {}

/*
The same fun in P06_CheckoutForm
1-PressedCart()
2-PressedCheckout()
3-FillForm()
*/


/*************************pressed the Cancel Button************** */

async PressedCancel()
{
    await Utility.Click(this.page,'#cancel');
    await Utility.verifyURL(this.page,environment.shopping_page);
    await Utility.TakeScreenshot(this.page,"verify cancellation successful")

 }

    }











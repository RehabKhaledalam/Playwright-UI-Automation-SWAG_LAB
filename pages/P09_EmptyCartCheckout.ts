import { Page, expect } from '@playwright/test';
import { Utility, environment } from '../utilities/utility';
import testData from '../data/testData.json';



export class P09_EmptyCartCheckout{
  constructor(private page: Page) {}


/*
The same fun in P06_CheckoutForm
1-PressedCart()
2-PressedCheckout()
3-FillForm()
*/



/*****************************GetErrormessage*********************************** */


async ErrorMessage_CartEmpty()
{
//Locate the message element on the page
const errorLocator = this.page.locator('[data-test="error"]');

  if (await errorLocator.isVisible()) {

      //Get the Text in the message
      const errorMessage = await errorLocator.textContent();

//verify error message is found
      if (errorMessage?.match('Cart is empty')) {
        console.log('❌ Error message verified: Cart is empty');
      }
  else
       {
        console.warn('🪲 Error message text does not match expected');
        await Utility.TakeScreenshot(this.page, "ErrorTextMismatch");

        //stop proccess make error with name..
        throw new Error('🪲 Error message found but text is incorrect');
         }
      }
else
      {
      console.warn('❌ Error message not visible');
      await Utility.TakeScreenshot(this.page, "ErrorMessageNotVisible");
      throw new Error(' Error message not found on the page');
      }
  }

  }






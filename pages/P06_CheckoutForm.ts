import { Page, expect } from '@playwright/test';
import { Utility, environment } from '../utilities/utility';
import testData from '../data/testData.json';

export class P06_CheckoutForm{
  constructor(private page: Page) {}


                       /*************************pressed the Button of cart************** */
async PressedCart()
{
  await Utility.Click(this.page,'.shopping_cart_link');
  await Utility.verifyURL(this.page,environment.cart_page);
}
                        /****************************pressed check out************************ */
async PressedCheckout()
{
     await Utility.Click(this.page,'#checkout');
     await Utility.verifyURL(this.page,environment.checkoutStepOne);
 }

                   /****************************fill the data ************************ */
async FillForm(firstname:string,lastname:string,postalcode:string)
{
   await Utility.Fill(this.page,"#first-name",firstname);
   await Utility.Fill(this.page,"#last-name",lastname);
   await Utility.Fill(this.page,"#postal-code",postalcode);
   await Utility.Click(this.page,"#continue");
   await Utility.verifyURL(this.page,environment.checkoutStepTwo);
}
                   /******************************Finish procces************************* */
async verifyFinish()
{
await Utility.Click(this.page,"#finish");
await Utility.VerifyText(this.page,'.complete-header','Thank you for your order!');
await Utility.TakeScreenshot(this.page,"Finish procces");
}

 }
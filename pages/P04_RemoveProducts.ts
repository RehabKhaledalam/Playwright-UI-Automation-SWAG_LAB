import { Page, expect } from '@playwright/test';
import { Utility, environment } from '../utilities/utility';
import testData from '../data/testData.json';
import {P03_AddProducts} from './P03_AddProducts';



export class P04_RemoveProducts{
constructor(private page: Page, private selectedProductNames: string[]) {}

private removeButtons: Locator;


/*
The same fun in P03_AddProducts
1-GetNoOfProductINPage()
2-AddRandomProduct()
3-verifycartnumber()


*/

                            /**************************RemoveButtons********************************* */
async RemoveButtonsInPage()
{
    for (const productName of this.selectedProductNames) {
       const productCard = this.page.locator(`.inventory_item:has-text("${productName}")`);
      const removeButton = productCard.locator('button:has-text("Remove")');

 if (await removeButton.isVisible() && await removeButton.isEnabled()) {
        await removeButton.scrollIntoViewIfNeeded();
        await removeButton.click();
        await this.page.waitForTimeout(500);
        console.log(`🗑️ Removed product: ${productName}`);
      } else {
        console.warn(`⚠️ Remove button for "${productName}" is not visible or not enabled`);
      }
    }
  }



  /**************************Verifythecartempty********************************* */

 async Verifythecartempty()
 {
    await Utility.VerifyElementNotExist(this.page, '.shopping_cart_badge');

  }


  }







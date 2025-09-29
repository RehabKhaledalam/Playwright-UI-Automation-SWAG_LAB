import { Page, expect } from '@playwright/test';
import { Utility, environment } from '../utilities/utility';
import testData from '../data/testData.json';


export class P03_AddProducts{
  constructor(private page: Page) {}

/*private const addButtons;
private const totalProducts;
private const selectedIndexes;
*/
public addButtons: Locator;
public totalProducts: number;
public selectedProductNames: string[] = [];




                            /**************************GetNoOfProductINPage********************************* */
async GetNoOfProductINPage()
{
  this.addButtons = this.page.locator('button:has-text("Add to cart")');  //Get all Button(Addtocart) of the same class
  this.totalProducts= await this.addButtons.count();                      //Get No of Product
}

                       /********************************AddRandomProduct********************************* */


async AddRandomProduct()
{

       let addedCount = 0;
       await this.GetNoOfProductINPage();

 while (addedCount < testData.settings.numberToAdd){

     const index = Math.floor(Math.random() * this.totalProducts);
         const button = this.addButtons.nth(index);
        const nameLocator = this.page.locator('.inventory_item_name').nth(index);
        const productName = await nameLocator.innerText();

if (!this.selectedProductNames.includes(productName) && await button.isVisible() && await button.isEnabled()) {
        await button.scrollIntoViewIfNeeded();
        await button.click();
        this.selectedProductNames.push(productName);
        addedCount++;
        console.log(`✅ Added product: ${productName}`);
      } else {
        console.warn(`⚠️ Cannot add product: ${productName}`);
      }
    }
}



                        /*****************************Make sure the cart number equals the number of added products*******/
  async verifycartnumber() {
    await Utility.VerifyText(this.page, '.shopping_cart_badge', String(testData.settings.numberToAdd));
  }


}

import { Page, expect } from '@playwright/test';
import { Utility, environment } from '../utilities/utility';
import testData from '../data/testData.json';
import {P03_AddProducts} from './P03_AddProducts';

export class P05_ViewCart{
  constructor(private page: Page,private selectedProductNames: string[]) {}

private cartItems: Locator;


  /******************************GotoCartPage******************************************* */

async GotoCartPage()
{
    await Utility.Click(this.page,'.shopping_cart_link');
    await Utility.verifyURL(this.page,environment.cart_page);

    this.cartItems= this.page.locator('.cart_item');
await expect(this.cartItems).toHaveCount(this.selectedProductNames.length);
 }

 /************************************check of Details of Products***************************************************** */
 async ShowDetailsProducts()
 {
      const cartItems = await this.page.locator('.cart_item');
      const count = await cartItems.count();

      for (let i = 0; i < count; i++) {
        const item = cartItems.nth(i);
        const name = await item.locator('.inventory_item_name').innerText();

        if (this.selectedProductNames.includes(name)) {
          await expect(item.locator('.inventory_item_price')).toBeVisible();
          await expect(item.locator('button:has-text("Remove")')).toBeVisible();
          console.log(`🛒 Verified cart item: ${name}`);
        }
      }
  }
}
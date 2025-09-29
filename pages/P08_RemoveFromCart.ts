import { Page, expect } from '@playwright/test';
import { Utility, environment } from '../utilities/utility';
import testData from '../data/testData.json';

export class P08_RemoveFromCart{
  constructor(private page: Page) {}

/*
The same fun in P03_AddProducts
1-GetNoOfProductINPage
2-AddRandomProduct()
*/



async PressedCart()
{
  await Utility.Click(this.page,'.shopping_cart_link');
  await Utility.verifyURL(this.page,environment.cart_page);
}

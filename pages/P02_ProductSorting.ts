import { Page, expect } from '@playwright/test';


export class P02_ProductSorting {
  constructor(private page: Page) {}

  private Price_Elements;
  private NoOfElement: number = 0;
  private array_price: number[] = [];


/***********************************Sorting By Price******************************** */
async SortingByPrice()//: Promise<this>       //switch

{
const dropdown = this.page.locator('.product_sort_container');
 await dropdown.selectOption('lohi');               //sort by value
return this;
}


/********************************* Find all price that have the same class name*************************/
async FindAllPrice()
{
this.Price_Elements =this.page.locator('.inventory_item_price');
this.NoOfElement=await this.Price_Elements.count();    //give no of element in the page
return this;
}

/********************************* Remove $ from all Price*************************/

async RemoveSignFromPrice()

{
this.array_price=[];

for (let i = 0; i < this.NoOfElement; i++) {
  var text = await this.Price_Elements.nth(i).textContent();
  var number = parseFloat(text.replace('$', ''));
      this.array_price.push(number);
      }
      return this;
}

/********************************* verify sorting*************************/

async verifySorting()
{
let isSorted = true;

for (var i = 0; i < this.array_price.length - 1; i++) {
  if (this.array_price[i] > this.array_price[i + 1]) {
    isSorted = false;
    break;
  }
}
await expect(isSorted).toBe(true);
}
}
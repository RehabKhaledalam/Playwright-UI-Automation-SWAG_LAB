import { Page,expect } from '@playwright/test';

//for read from  Files
import * as fs from 'fs';
import * as path from 'path';




export class Utility {

                        /**************************************Go to URL********************* */
  static async GoToURL(page: Page,url:string)
  {
   await   page.goto(url);
  }

                         /****************************Click********************************* */
   static async Click(page:Page,Dom_locator:string)
  {
     await page.locator(Dom_locator).click();
  }

                            /************************FillElement************************** */
    static async Fill(page:Page,Dom_locator:string,value:string)
  {
      await page.locator(Dom_locator).fill(value);

  }

                             /***********************VerifyURL******************************** */
   static  async verifyURL(page:Page,expected_url)
  {
       await expect(page).toHaveURL(expected_url);

  }

  /***************************************VerifyText************************************ */

  static async VerifyText(page:Page,Dom_locator:string,text:string)
{
    await expect(page.locator(Dom_locator)).toHaveText(text);
 }

/***************************************VerifyText toBeVisible************************************ */
static async VerifyTextToBeVisible(page:Page,Dom_locator:string)
{
    await expect(page.locator(Dom_locator)).toBeVisible();
 }




/***************************Wait for element to appear*************************** */

  static async WaitForElement(page: Page, Dom_locator: string, timeout = 5000) {
    await page.locator(Dom_locator).waitFor({ state: 'visible', timeout });
  }

/***************************Get attribute value*************************** */

  static async GetAttribute(page: Page, Dom_locator: string, attribute: string): Promise<string | null> {
    return await page.locator(Dom_locator).getAttribute(attribute);
  }

/***************************VerifyElementNotExist*************************** */
static async VerifyElementNotExist(page: Page, Dom_locator: string) {
  await expect(page.locator(Dom_locator)).toHaveCount(0);
}




/***************************Take screenshot*************************** */

  static async TakeScreenshot(page: Page, name: string) {
    const dir = path.join(__dirname, '../screenshots');
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir);
    }
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const fileName = `${name}-${timestamp}.png`;
    const filePath = path.join(dir, fileName);
    await page.screenshot({ path: filePath });
  }


/*************************************** scrollIntoViewIfNeeded*************************************/
static async scrollIntoViewIfNeeded(page: Page, Dom_locator: string) {
  const element = page.locator(Dom_locator);
  const isVisible = await element.isVisible();

  if (!isVisible) {
    await element.scrollIntoViewIfNeeded();
  }
}





/***************************Get Data From Json File*************************** */
   static testData: any = (() => {
       const dataPath = path.join(__dirname, '../data/testData.json');
       const rawData = fs.readFileSync(dataPath, 'utf-8');
       return JSON.parse(rawData);
     })();
 }

/*
Utility.testData.credentials.validUser
Utility.testData.products[0]
*/

/***************************Get Data From properties File*************************** */

const envPath = path.join(__dirname, '../data/environment.properties');
const raw = fs.readFileSync(envPath, 'utf-8');

export const environment: Record<string, string> = {};
raw.split('\n').forEach(line => {
  const [key, value] = line.split('=');
  if (key && value) {
    environment[key.trim()] = value.trim();
  }
});















/*

import { urls } from '../config/properties';

await page.goto(urls.base);
await expect(page).toHaveURL(urls.inventory);




/******************************************** use the file**********************

import { Utility } from '../utils/utility';
import { urls } from '../utils/utility';

await Utility.GoToURL(page, urls.base);
await Utility.Fill(page, '#user-name', Utility.testData.credentials.validUser);
*/


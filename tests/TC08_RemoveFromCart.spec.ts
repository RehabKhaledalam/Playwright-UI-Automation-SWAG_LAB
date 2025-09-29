import { test ,expect} from "@playwright/test";
import { P01_LoginPage } from '../pages/P01_LoginPage';
import { P03_AddProducts } from '../pages/P03_AddProducts';
import { P08_RemoveFromCart } from '../pages/P08_RemoveFromCart';
import { Utility, environment } from '../utilities/utility';
import testData from '../data/testData.json';


test.describe('Remove from Cart ', () => {
 test('remove items from the shopping cart', async ({ page }) =>
  {
    //object from class P01_LoginPage
     const  loginPage = new P01_LoginPage(page);

     await loginPage.GoToLoginPage();
     await  loginPage.login(testData.credentials.ValidUserName,testData.credentials.ValidPassword);
     await  loginPage.pressed_LoginBtn();


    //object from class P03_AddProducts
    const  AddProducts = new P03_AddProducts(page);

   await AddProducts.GetNoOfProductINPage();
   await AddProducts.AddRandomProduct();



     });
 });

/* "For Execute Testcase"

npx playwright test tests/TC08_RemoveFromCart.spec.ts

 */

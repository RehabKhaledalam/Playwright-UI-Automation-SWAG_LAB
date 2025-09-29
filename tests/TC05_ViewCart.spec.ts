import { test ,expect} from "@playwright/test";
import { P01_LoginPage } from '../pages/P01_LoginPage';
import { P03_AddProducts } from '../pages/P03_AddProducts';
import { P05_ViewCart } from '../pages/P05_ViewCart';
import { Utility, environment } from '../utilities/utility';
import testData from '../data/testData.json';

test.describe('View Cart ', () => {
 test(' verify cart contents display correctly', async ({ page }) =>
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
   await AddProducts.verifycartnumber();




    //object from class P05_ViewCart
       const  ViewCart = new P05_ViewCart(page,AddProducts.selectedProductNames);

    await ViewCart.GotoCartPage();
    await ViewCart.ShowDetailsProducts();




     });
 });


/* "For Execute Testcase"

npx playwright test tests/TC05_ViewCart.spec.ts

 */

import { test ,expect} from "@playwright/test";
import { P01_LoginPage } from '../pages/P01_LoginPage';
import { P06_CheckoutForm } from '../pages/P06_CheckoutForm';
import { P09_EmptyCartCheckout } from '../pages/P09_EmptyCartCheckout';
import { Utility, environment } from '../utilities/utility';
import testData from '../data/testData.json';


test.describe('Empty Cart Checkout ', () => {
 test(' attempt checkout with an empty cart', async ({ page }) =>
 {
    //object from class P01_LoginPage
    const  loginPage = new P01_LoginPage(page);

    await loginPage.GoToLoginPage();
    await  loginPage.login(testData.credentials.ValidUserName,testData.credentials.ValidPassword);
    await  loginPage.pressed_LoginBtn();


      //object from class P06_CheckoutForm
      const CheckoutForm=new P06_CheckoutForm(page);

         await   CheckoutForm.PressedCart();
         await  CheckoutForm.PressedCheckout();
         await  CheckoutForm.FillForm(testData.checkoutInfo.firstName,testData.checkoutInfo.lastName,testData.checkoutInfo.postalCode);





           //object from class page
          const  EmptyCartCheckout = new P09_EmptyCartCheckout(page);


           await EmptyCartCheckout.ErrorMessage_CartEmpty();





  });


});


/* "For Execute Testcase"

npx playwright test tests/TC09_EmptyCartCheckout.spec.ts

 */

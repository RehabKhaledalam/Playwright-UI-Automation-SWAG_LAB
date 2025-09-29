import { test ,expect} from "@playwright/test";
import { P01_LoginPage } from '../pages/P01_LoginPage';
import { P06_CheckoutForm } from '../pages/P06_CheckoutForm';
import { Utility, environment } from '../utilities/utility';
import testData from '../data/testData.json';

test.describe('Checkout Form', () => {
test('checkout information form', async ({ page }) =>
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
         await  CheckoutForm.verifyFinish();

         });
         });
         // For RUN

         //npx playwright test tests/TC06_CheckoutForm.spec.ts

/* "For Execute Testcase"

npx playwright test tests/TC06_CheckoutForm.spec.ts

 */

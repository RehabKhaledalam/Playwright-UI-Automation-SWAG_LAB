import { test ,expect} from "@playwright/test";
import { P01_LoginPage } from '../pages/P01_LoginPage';
import { P10_Logout} from '../pages/P10_Logout';
import { Utility, environment } from '../utilities/utility';
import testData from '../data/testData.json';


test.describe('Logout  ', () => {
 test('verify successful logout functionality', async ({ page }) =>
  {
    //object from class P01_LoginPage
     const  loginPage = new P01_LoginPage(page);

     await loginPage.GoToLoginPage();
     await  loginPage.login(testData.credentials.ValidUserName,testData.credentials.ValidPassword);
     await  loginPage.pressed_LoginBtn();


    //object from class P10_Logout
    const  Logout = new P10_Logout(page);

   await Logout.PressedMenuItem();




     });
 });


/* "For Execute Testcase"

npx playwright test tests/TC10_Logout.spec.ts

 */

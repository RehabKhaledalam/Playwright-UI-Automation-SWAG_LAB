import { test ,expect} from "@playwright/test";
import { P01_LoginPage } from '../pages/P01_LoginPage';
import { Utility, environment } from '../utilities/utility';
import testData from '../data/testData.json';



test.describe('Login Tests', () => {

  test('Successful login with valid credentials', async ({ page }) =>
  {

    //object from class P01_LoginPage
    const  loginPage = new P01_LoginPage(page);

    await loginPage.GoToLoginPage();
    await  loginPage.login(testData.credentials.ValidUserName,testData.credentials.ValidPassword);
    await  loginPage.pressed_LoginBtn();
    await   loginPage.verify_Login_successful();


  });

                       /**************************NegativeTC******************************* */

test('Failed login with invalid credentials', async ({ page }) =>
  {


    const  loginPage = new P01_LoginPage(page);

    await  loginPage.GoToLoginPage();
    await  loginPage.login(testData.credentials.InValidUserName,testData.credentials.InValidUserName);
    await  loginPage.pressed_LoginBtn();
    await  loginPage.verify_FailedLogin();
    await  loginPage.takeScreen("Faild Login");



  });


});

/* "For Execute Testcase"

 npx playwright test tests/TC01_LoginPage.spec.ts

 */


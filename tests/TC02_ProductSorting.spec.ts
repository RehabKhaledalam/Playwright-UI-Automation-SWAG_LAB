import { test ,expect} from "@playwright/test";
import { P02_ProductSorting } from '../pages/P02_ProductSorting';
import { P01_LoginPage } from '../pages/P01_LoginPage';
import { Utility, environment } from '../utilities/utility';
import testData from '../data/testData.json';

test.describe('verify sorting', () => {
 test('verify sorting with By Price', async ({ page }) =>
 {
    //object from class P01_LoginPage
    const  loginPage = new P01_LoginPage(page);

    await loginPage.GoToLoginPage();
    await  loginPage.login(testData.credentials.ValidUserName,testData.credentials.ValidPassword);
    await  loginPage.pressed_LoginBtn();



     //object from class P02_ProductSorting
     const ProductSort=new P02_ProductSorting(page);

       await ProductSort.SortingByPrice( );
       await ProductSort.FindAllPrice();
       await ProductSort.RemoveSignFromPrice();
       await ProductSort.verifySorting();


     });
 });


/* "For Execute Testcase"

npx playwright test tests/TC02_ProductSorting.spec.ts

 */

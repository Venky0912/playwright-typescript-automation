import { test, expect } from '@playwright/test'
import { loginpage } from '../pages/login.page'
import { readExcelData } from '../utils/excelReader';
import path from 'path';

const excelPath = path.join(process.cwd(), 'test-data', 'testdata.xlsx');
const testData = readExcelData(excelPath);

//console.log('Excel Path:', excelPath);
//console.log('Excel Data:', testData);


for (const data of testData as any[]) {

test(`Login test for ${data.username}`, async ({ page }) => {

      const LoginPage = new loginpage(page);
      await LoginPage.OpenLoginPage();
      await LoginPage.login(data.username, data.password);
      

      if (data.expected === 'success'){
        const currentURL = page.url();
        console.log('Current URL is:', currentURL);
        const first1 = await expect(page).toHaveURL(/.*inventory\.html/);
        // =  await expect(page).toHaveTitle('Swag Labs');
         //console.log (first1);
      }
      else{
         await LoginPage.VerifyErrorMessage(data.expected);
      }


   });

}
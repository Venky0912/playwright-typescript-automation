import { Page, Locator, expect } from '@playwright/test';

export class loginpage {

     page: Page;
     userNameInput: Locator;
     PasswordInput : Locator;
     loginButton : Locator;
     ErrorMessage : Locator;

   constructor  (page : Page){
     this.page = page;
     this.userNameInput = page.locator("//input[@id='user-name']");
     this.PasswordInput = page.locator ("//input[@id='password']");
     this.loginButton = page.locator ("//input[@id='login-button']");
     this.ErrorMessage = page.locator ("//input[@id='password']/following::div[contains (@class,'error-message-container')]");

   }
  
   async OpenLoginPage(){
 
      await this.page.goto ('https://www.saucedemo.com/');

   }

   async login(username : string, password : string){

      await this.userNameInput.fill(username);
      await this.PasswordInput.fill(password);
      await this.loginButton.click();
      
   }

   async VerifyErrorMessage (expectedText : string){

      await expect(this.ErrorMessage).toHaveText(expectedText);
   }

}   
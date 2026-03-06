import { Page, expect, Locator } from "@playwright/test";


export class CartPageDetails {

    readonly Productname : Locator;
    readonly Carbutton : Locator;
    readonly Checkout  : Locator;



constructor(page:Page){

this.Productname = page.locator('[data-test="cart-list"] [data-test="inventory-item-name"]');
this.Carbutton = page.locator('//div[@id="shopping_cart_container"]');
this.Checkout = page.locator('[data-test="checkout"]');

}

async ProductDetails(): Promise<string[]>{

    await this.Carbutton.click();
    

    //Get Cart page product names
    return await this.Productname.allInnerTexts();
    //console.log ("port Valyes2 :" +Productdetails)
    
}

async ClickCheckoutButton(){

    await this.Checkout.click();
}
};
import { Page, Locator, expect } from "@playwright/test";
import { notEqual } from "node:assert";
import { count } from "node:console";


export class InventoryPage{

page : Page;

readonly AddtoCartButtons : Locator;
//readonly cartIcon: Locator;
//readonly ShoppingCartPage : Locator;
readonly cartBatch: Locator;

readonly ProductName: Locator;
readonly RemoveButton : Locator;
readonly cartbutton : Locator;





constructor(page: Page){

this.page = page;
this.AddtoCartButtons = page.locator('[data-test^="add-to-cart"]');
this.RemoveButton = page.locator ('[data-test^="remove"]');
this.cartBatch = page.locator("//span[contains(@class,'shopping_cart_badge')]");
this.ProductName = page.locator ('//div[@class="inventory_list"]//*[@data-test="inventory-item-name"]');
this.cartbutton = page.locator ('shopping-cart-link');
}

async Clickcart (){

    await this.cartBatch.click();
}

async AddproductintoCart(count : number) {
  
    // Get total product count

        const totalbutton = await this.AddtoCartButtons.count();
        //console.log ("Cart Total  :" + totalbutton);
        
        for (let i=0; i< totalbutton; i++){
          
        const button = await this.AddtoCartButtons.nth(i);
        await expect(button).toBeVisible();
        await expect (button).toHaveText("Add to cart");
        
        }

        // Add 5 product into cart

        for (let i=0; i< count; i++){

              await this.AddtoCartButtons.first().click();
        }
     



    /*let Prdcount = await this.ProductName.allInnerTexts();
    const countAsNumber: number = Number(Prdcount);
    
    

    for (let i=0; i< count ;i++){

        await this.AddtoCartButtons.first().click();
    } */
}


// Get product name which is name have "Remove"(Button)

async getProductNamesSto (): Promise<string[]>{

    //console.log ("1");
    const RemoveProductcount = await this.RemoveButton.count();
    const addedProduct: string[] = [];
    

    for (let i=0; i < RemoveProductcount; i++){
        //console.log ("2");
        const product = this.ProductName.nth(i);
        const Removepro = await this.RemoveButton;

       if (await Removepro.isVisible){

        const productname = await product.textContent();
        addedProduct.push(productname?.trim() ?? '');

       }
    }
            return addedProduct;
        }
        

    
    



async VerifyCartbatch():Promise<number>{

   // Verify Addtocart batch count
    
    const batchcount = await this.cartBatch.textContent();
    //console.log ("Batchcount Value is :" + batchvount);
    return Number(batchcount)


}};

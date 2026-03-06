import { Page, Locator, expect  } from "@playwright/test";

export class CheckoutPage {
    //readonly page : Page;
    readonly Fname : Locator;
    readonly Lname : Locator;
    readonly ZipCode : Locator;
    readonly Productprice : Locator;
    readonly CheckoutContinue : Locator;
    readonly Total: Locator;


constructor(page: Page){

    this.Fname = page.locator('[data-test="firstName"]');
    this.Lname = page.locator ('[data-test="lastName"]')
    this.ZipCode = page.locator('[data-test="postalCode"]');
    this.Productprice = page.locator('[data-test="inventory-item-price"]')
    this.CheckoutContinue = page.locator('[data-test="continue"]');
    this.Total = page.locator ('[data-test="subtotal-label"]');
}

async CheckoutContinues(){

    await this.CheckoutContinue.click();
}

async CheckoutYourInformaion(firstName: string, lastName: string, zip: string){
    
    await this.Fname.fill(firstName);
    await this.Lname.fill(lastName);
    await this.ZipCode.fill(zip);

   

}

async CheckoutproductPrices(): Promise<number>{

    
    const Productpr = await this.Productprice.allTextContents();
    let total = 0;

    for (const price of Productpr){

        const numericvalue = Number(price.replace('$','').trim());

        total += numericvalue;
    }
 
    console.log("Total Price:", total);
    return total;
}

//Get Checkoutpage Total Price

async CHeckoutItemTotal(): Promise<number>{

    const TotalPri = await this.Total.allInnerTexts();
    
    const TotalText = TotalPri[0];
    
    
    const TotalPricevalue = Number(TotalText.replace("Item total: $", '').trim());
    console.log (TotalPricevalue);

    return TotalPricevalue;
}
};
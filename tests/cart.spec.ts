//import { expect } from "@playwright/test";

import {test, expect} from '../fixture/pages.fixture';
//import { InventoryPage } from '../pages/inventory.page';




// Verify the Added cart product count and cart batch is equal
test.describe ('CartPage', ()=>{

    
test ('Verify add to cart Products and Cart Batch is equal', async ({login, inventory,cart}) =>{

    await login.OpenLoginPage();
    await login.login('standard_user' , 'secret_sauce');
    await inventory .AddproductintoCart(5);
    const Batchcount = await inventory.VerifyCartbatch();
    const inventoryProductName = await inventory.getProductNamesSto();
    // Get Length of string
    const inventoryProductcount = inventoryProductName.length;

    // Verify Added product and cart batch count
    expect(inventoryProductcount).toBe(Batchcount);


});

});



// Validate the product added to the cart is the same as the product on the cart page.
test.describe ('CartPage', ()=>{

test ('Click add to cartButton', async ({login, inventory,cart}) =>{

    await login.OpenLoginPage();
    await login.login('standard_user' , 'secret_sauce');
    await inventory.AddproductintoCart(5);
    //await inventory.VerifyCartbatch();
    const inventoryProductName = await inventory.getProductNamesSto();
    const cartProduct = await cart.ProductDetails();

    //console.log ("Inventory:", inventoryProductName);
    //console.log ("CartProduct:", cartProduct);
    expect(cartProduct).toEqual(inventoryProductName);
    await cart.ClickCheckoutButton();

});

});

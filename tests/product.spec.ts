//import { Expect, test, } from "@playwright/test";
//import { InventoryPage } from "../pages/inventory.page";
//import { loginpage } from "../pages/login.page";
//import { count } from "node:console";
import {test, expect} from '../fixture/pages.fixture';



// Add product
test.describe ('Inventory page', () => {

test ('Add product in cart', async ({ login, inventory }) => {
     
    //const Loginpage = new loginpage(page);
    //const inventorypage = new InventoryPage(page);
     
    await login.OpenLoginPage();
    await login.login('standard_user' , 'secret_sauce');
    await inventory .AddproductintoCart(5);
    await inventory.getProductNamesSto();
    await inventory.VerifyCartbatch();
    
});
});
import {test as base, expect} from '@playwright/test';
import { loginpage } from '../pages/login.page';
import { InventoryPage } from '../pages/inventory.page';
import { CartPageDetails } from '../pages/cart.page';
import { CheckoutPage } from '../pages/checkout.page';

type PageFixtures = {
  login: loginpage;
  inventory: InventoryPage;
  cart : CartPageDetails;
  CheckoutPage : CheckoutPage;
  
};

export const test = base.extend<PageFixtures>({
  login: async ({ page }, use) => {
    await use(new loginpage(page));
  },

  inventory: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
  
  cart: async ({page}, use) =>{

    await use (new CartPageDetails(page));
  },


  
  //cart: async ({ page }, use) => {
    //await use(new CartPage(page));
  //},

  CheckoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },
});
export { expect };

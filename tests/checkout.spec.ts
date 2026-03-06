import {test, expect} from '../fixture/pages.fixture';

// Validate checkoutpage userdetails input are visible and enter appropriate details.
test.describe ('CheckoutPage',()=> {

    test ('CheckoutPageUserDetails', async ({login,inventory,cart,CheckoutPage})=>{
        await login.OpenLoginPage();
        await login.login('standard_user' , 'secret_sauce');
        await inventory .AddproductintoCart(5);
        await inventory.Clickcart();
        await cart.ClickCheckoutButton();

        await expect(CheckoutPage.Fname).toBeVisible();
        await expect(CheckoutPage.Lname).toBeVisible();
        await expect(CheckoutPage.ZipCode).toBeVisible();

        await CheckoutPage.CheckoutYourInformaion("Myown", "Test", "00621");
    
    });


    test ('', async ({login, inventory,cart,CheckoutPage})=>{

        await login.OpenLoginPage();
        await login.login('standard_user' , 'secret_sauce');
        await inventory .AddproductintoCart(5);
        await inventory.Clickcart();
        await cart.ClickCheckoutButton();
        await CheckoutPage.CheckoutYourInformaion("Myown", "Test", "00621");
        await CheckoutPage.CheckoutContinues();

        const itemTotal = await CheckoutPage.CheckoutproductPrices();
        const productsum = await CheckoutPage. CHeckoutItemTotal();

        expect (itemTotal).toBe(productsum);
        

    });
});




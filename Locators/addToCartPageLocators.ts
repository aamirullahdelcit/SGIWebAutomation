import { Locator, Page } from "@playwright/test"

export class addtoCartPageLocators {

    private page: Page;
    addToCartButton: Locator;
    viewshoppingCartButton: Locator;
    guestCheckoutButton: Locator;
    verifyProduct: Locator;
    

    constructor(page: Page) {
        this.page = page;
        this.addToCartButton = this.page.getByRole('button', { name: 'Add to cart' });
        this.verifyProduct = this.page.getByRole('tablist');;  
        this.viewshoppingCartButton = this.page.locator("//a[contains(text(),'View shopping cart')]");
        this.guestCheckoutButton = this.page.getByRole('link', { name: 'Guest Checkout' });

    }

   
    
   

    

}
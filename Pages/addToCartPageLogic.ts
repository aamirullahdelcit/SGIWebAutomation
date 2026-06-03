import { expect, Page } from "@playwright/test";
import { addtoCartPageLocators } from "../Locators/addToCartPageLocators";

export class addToCartPageLogic {

    private page: Page;
    private addtoCartPageLocators: addtoCartPageLocators;

    constructor(page: Page,addtoCartPageLocators: addtoCartPageLocators) {
        this.page = page;
        this.addtoCartPageLocators = addtoCartPageLocators;
    }

    async addBookToCart(){
        await this.page.waitForLoadState('networkidle', { timeout: 10000 });
        await expect(this.addtoCartPageLocators.verifyProduct).toBeVisible({ timeout: 10000 });
        await this.addtoCartPageLocators.addToCartButton.click();
        await this.page.waitForLoadState('networkidle');
        await expect(this.addtoCartPageLocators.viewshoppingCartButton).toBeVisible({ timeout: 10000 });
        console.log('viewshoppingButton locator: ', await this.addtoCartPageLocators.viewshoppingCartButton.count());
        await this.addtoCartPageLocators.viewshoppingCartButton.click();
        await this.page.waitForLoadState('networkidle', { timeout: 10000 });
        await expect(this.addtoCartPageLocators.guestCheckoutButton).toBeVisible({ timeout: 10000 });
        await this.addtoCartPageLocators.guestCheckoutButton.click();
           

        
    }


}
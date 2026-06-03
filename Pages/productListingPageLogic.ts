import { Page } from "@playwright/test";
import { productListingPageLocators } from "../Locators/productLIsitngPageLocators";

export class productListingPageLogic {

    private page: Page;
    private productListingPageLocators: productListingPageLocators; 
    constructor(page: Page, productListingPageLocators: productListingPageLocators) {
        this.page = page;
        this.productListingPageLocators = productListingPageLocators;
    }

    async selectABook(){
        await this.productListingPageLocators.theHumanRevolutionBookLink.click();
    }

}
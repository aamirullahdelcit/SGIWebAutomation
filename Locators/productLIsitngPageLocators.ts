import { Locator, Page } from "@playwright/test";

export class productListingPageLocators {

    private page: Page;
    theHumanRevolutionBookLink: Locator;
    constructor(page: Page) {
        this.page = page;
        this.theHumanRevolutionBookLink= this.page.locator('(//li[@class="ms-product-search-result__item product__description"])[1]');
    }

    

}
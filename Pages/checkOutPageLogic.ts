import { Page } from "@playwright/test";
import { checkoutPageLocators } from "../Locators/checkOutPageLocators";

export class checkOutPageLogic {

    private page: Page;
    private checkoutPageLocators: checkoutPageLocators;     
    constructor(page: Page, checkoutPageLocators: checkoutPageLocators) {
        this.page = page;
        this.checkoutPageLocators = checkoutPageLocators;
    }

    async checkoutAsGuest(){

        await this.page.waitForLoadState('load',{ timeout: 10000 });
        await this.checkoutPageLocators.name.fill('John Doe');
        await this.page.waitForLoadState('load',{ timeout: 10000 });
        await this.checkoutPageLocators.address1.fill('12 State Highway 12');
        await this.page.waitForLoadState('load');
        await this.checkoutPageLocators.city.fill('North Norwich');
        await this.page.waitForLoadState('load');
        await this.checkoutPageLocators.state.selectOption('NY');
        await this.page.waitForLoadState('load');
        await this.checkoutPageLocators.zipCode.fill('13460');
        await this.page.waitForLoadState('load');
        await this.checkoutPageLocators.country.selectOption('USA');
        await this.page.waitForLoadState('load');
        await this.checkoutPageLocators.phone.fill('+1 (999) 999-9999');
        await this.page.waitForLoadState('load');
        await this.checkoutPageLocators.saveAddressButton.click();
        await this.page.waitForLoadState('load');
      


    }

}
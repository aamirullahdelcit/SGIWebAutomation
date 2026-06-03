import { Locator, Page } from "@playwright/test";

export class checkoutPageLocators {

    private page: Page;
    public name: Locator;
    public address1: Locator
    public city: Locator;
    public state: Locator;
    public zipCode: Locator;
    public country: Locator;
    public phone: Locator;
    public saveAddressButton: Locator;
    constructor(page: Page) {
        this.page = page;
        this.name = this.page.getByRole('textbox', { name: 'Name *' });
        this.address1 = this.page.getByRole('textbox', { name: 'Address Line 1 *' });
        this.city = this.page.getByRole('textbox', { name: 'City *' });
        this.state = this.page.getByRole('combobox', { name: 'State *' });
        this.zipCode = this.page.getByRole('textbox', { name: 'Zip code *' });
        this.country = this.page.getByLabel('Country *');
        this.phone = this.page.getByRole('textbox', { name: 'Phone *' });
        this.saveAddressButton = this.page.getByRole('button', { name: 'Save & continue' });
    }


}
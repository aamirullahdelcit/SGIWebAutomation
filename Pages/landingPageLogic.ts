import { Page } from "@playwright/test";
import { landingPageLocators } from "../Locators/landingPageLocators";


export class LandingPageLogic {

    private page: Page;
    private landingPageLocators: landingPageLocators

    constructor(page: Page,landingPageLocators: landingPageLocators) {
    this.page = page;
    this.landingPageLocators = landingPageLocators;
  }
  // Method to accept cookies if the button is visible
  async acceptCookies() {
    await this.page.waitForLoadState('load');
    if (await this.landingPageLocators.acceptCookiesButton.isVisible({ timeout: 20000 }).catch(() => false)) {
      await this.landingPageLocators.acceptCookiesButton.click();
      console.log('Cookies accepted.');
    }
  else{
    console.log('Accept Cookies button not found, skipping.');
  }
  }

  // Method to navigate to the books category
  async navigateToBooksCategory() {
    await this.page.waitForLoadState('load');
    await this.landingPageLocators.menuButton.click();
    await this.page.waitForLoadState('load');
    await this.landingPageLocators.booksCategoryLink.click();
    await this.page.waitForLoadState('load');
  }

}
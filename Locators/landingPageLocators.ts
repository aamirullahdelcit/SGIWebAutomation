import { Page, Locator } from "@playwright/test"

export class landingPageLocators {
  acceptCookiesButton: Locator;
  menuButton: Locator;
  booksCategoryLink: Locator;
  public page: Page;

  constructor(page: Page) {
    this.page = page;
    this.acceptCookiesButton =  this.page.getByRole('button', { name: 'Accept cookies' }); //Get this by role and name
    this.page.locator('ms-cookie-compliance__accept-button msc-btn'); //Get this by class
    this.menuButton= this.page.locator('//div[@class="desktop-navicon-container"]//button[@class="ms-header__nav-icon msc-btn"]');
    this.booksCategoryLink= this.page.locator('(//a[contains(text(),"The New Human Revolution")])[1]');

  }



}
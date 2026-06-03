import { Page } from "@playwright/test";
import { landingPageLocators } from "../Locators/landingPageLocators";
import { LandingPageLogic } from "./landingPageLogic";
import { productListingPageLocators } from "../Locators/productLIsitngPageLocators";
import { checkOutPageLogic } from "./checkOutPageLogic";
import { checkoutPageLocators } from "../Locators/checkOutPageLocators.ts";
import { productListingPageLogic } from "./productListingPageLogic.ts";
import { addToCartPageLogic } from "./addToCartPageLogic";
import { addtoCartPageLocators } from "../Locators/addToCartPageLocators.ts";

export class PageManager {
  
  landingPage: LandingPageLogic;
  checkOutPage : checkOutPageLogic;
  productListingPage : productListingPageLogic;
  addToCartPage : addToCartPageLogic;

  constructor(page: Page) {
    this.landingPage = new LandingPageLogic(page, new landingPageLocators(page));
    this.checkOutPage = new checkOutPageLogic(page, new checkoutPageLocators(page));
    this.productListingPage = new productListingPageLogic(page, new productListingPageLocators(page));
    this.addToCartPage = new addToCartPageLogic(page, new addtoCartPageLocators(page)); 
  }

    


}

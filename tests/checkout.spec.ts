import { test, expect } from '@playwright/test';
import { PageManager } from '../Pages/SGIPageManager';

let pageManager: PageManager;

//test.describe('Checkout Tests @smoke', () => {
  test.beforeEach(async ({ page }) => {
    pageManager = new PageManager(page);
    await page.goto('https://sgiusaecommuat.dynamics365commerce.ms/', { waitUntil: 'domcontentloaded' });
            
//   Wait for the page to load
    await page.waitForLoadState('networkidle');
    
  });

  test('User is able to checkout as guest @smoke', async () => {
    // Arrange
    // Act
    // Assert
    await pageManager.landingPage.acceptCookies();
    await pageManager.landingPage.navigateToBooksCategory();
    await pageManager.productListingPage.selectABook();
    await pageManager.addToCartPage.addBookToCart();
    await pageManager.checkOutPage.checkoutAsGuest();
    
  });



  // test.afterEach(async ({ page }) => {
  //   await page.close();
  // });
//}); 

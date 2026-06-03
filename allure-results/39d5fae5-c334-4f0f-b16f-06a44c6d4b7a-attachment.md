# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: checkout.spec.ts >> User is able to checkout as guest @smoke
- Location: tests\checkout.spec.ts:16:7

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.waitForLoadState: Test timeout of 30000ms exceeded.
=========================== logs ===========================
  "domcontentloaded" event fired
  "load" event fired
============================================================
```

# Page snapshot

```yaml
- generic [ref=e2]:
  - link "Skip to main content" [ref=e3] [cursor=pointer]:
    - /url: "#main"
  - banner [ref=e4]:
    - banner "Header" [ref=e8]:
      - generic [ref=e10]:
        - generic [ref=e12]:
          - button "Expand Navigation Menu to see list of items" [ref=e13] [cursor=pointer]: 
          - text: 
        - text: 
        - link "SGIUSA" [ref=e15] [cursor=pointer]:
          - /url: /
          - img "SGI-Logo" [ref=e17]
        - generic [ref=e18]:
          - text: 
          - search "Search" [ref=e20]:
            - button "Submit search" [ref=e21]: 
            - textbox "Search" [ref=e22]:
              - /placeholder: Search SGI-USA Bookstore
        - button "Store locator" [ref=e24] [cursor=pointer]:
          - text: 
          - generic [ref=e25]: Store locator
        - link "Sign in" [ref=e27] [cursor=pointer]:
          - /url: https://sgiusaecommuat.dynamics365commerce.ms/_msdyn365/signin
          - text: 
          - generic [ref=e28]: Sign in
        - button "Shopping cart, (1) items" [ref=e30] [cursor=pointer]:
          - button "Shopping cart, (1) items" [ref=e31]:
            - text: 
            - generic [ref=e32]: "1"
  - generic [ref=e37]:
    - link "SGI_FP_Ban_20_V2.png" [ref=e38] [cursor=pointer]:
      - /url: /
      - img "SGI_FP_Ban_20_V2.png" [ref=e41]
    - generic [ref=e42]:
      - heading "Shopping Cart" [level=2] [ref=e43]
      - button "Back to Shopping" [ref=e45] [cursor=pointer]:
        - generic [ref=e46]: Back to Shopping
  - main [ref=e47]:
    - generic [ref=e51]:
      - generic [ref=e53]:
        - generic [ref=e54]:
          - paragraph
          - generic [ref=e55]:
            - text: Shipping
            - paragraph [ref=e56]: (1 item)
        - generic [ref=e57]:
          - generic [ref=e58]:
            - link "The New Human Revolution, vol. 28" [ref=e59] [cursor=pointer]:
              - /url: /the-new-human-revolution%2C-vol.-28/5657229577.p
              - img [ref=e61]
            - generic [ref=e62]:
              - generic [ref=e63]:
                - link "The New Human Revolution, vol. 28" [ref=e64] [cursor=pointer]:
                  - /url: /the-new-human-revolution%2C-vol.-28/5657229577.p
                - generic [ref=e67]: $15.95
                - paragraph
              - generic [ref=e68]:
                - generic [ref=e69]: Quantity
                - generic [ref=e70]:
                  - button [disabled] [ref=e71] [cursor=pointer]: 
                  - spinbutton "quantity input" [ref=e72]: "1"
                  - button "Press to increment quantity by 1" [ref=e73] [cursor=pointer]: 
                - generic [ref=e74]: ea
              - generic [ref=e77]: $15.95
          - button "Remove" [ref=e80] [cursor=pointer]
      - generic [ref=e81]:
        - generic [ref=e82]:
          - heading "Order summary" [level=2] [ref=e83]
          - generic [ref=e84]:
            - paragraph [ref=e85]:
              - text: Subtotal
              - generic [ref=e86]: $15.95
            - paragraph [ref=e87]:
              - text: Estimated Shipping
              - generic [ref=e88]: To be calculated
            - paragraph [ref=e89]:
              - text: Estimated Tax
              - generic [ref=e90]: To be calculated
            - paragraph [ref=e91]:
              - text: Total
              - generic [ref=e92]: $15.95
        - generic [ref=e94]:
          - link "Checkout" [ref=e95] [cursor=pointer]:
            - /url: https://sgiusaecommuat.dynamics365commerce.ms/_msdyn365/signin?ru=/checkout
          - link "Guest Checkout" [ref=e96] [cursor=pointer]:
            - /url: /checkout
  - contentinfo [ref=e102]:
    - generic [ref=e104]:
      - generic [ref=e107]:
        - list [ref=e109]:
          - listitem [ref=e110]:
            - list [ref=e111]:
              - listitem [ref=e112]:
                - generic [ref=e114]:
                  - generic [ref=e115]: 
                  - heading "Find a Store" [level=2] [ref=e116]
              - listitem [ref=e117]:
                - link "Store locator" [ref=e119] [cursor=pointer]:
                  - /url: /stores
                  - generic [ref=e120]: Store locator
          - listitem [ref=e121]:
            - list [ref=e122]:
              - listitem [ref=e123]:
                - generic [ref=e125]:
                  - generic [ref=e126]: 
                  - heading "Customer Service" [level=2] [ref=e127]
              - listitem [ref=e128]:
                - link "1-800-626-1313" [ref=e130] [cursor=pointer]:
                  - /url: tel:1-800-626-1313
                  - generic [ref=e131]: 1-800-626-1313
          - listitem [ref=e132]:
            - list [ref=e133]:
              - listitem [ref=e134]:
                - generic [ref=e136]:
                  - generic [ref=e137]: 
                  - heading "Need Help?" [level=2] [ref=e138]
              - listitem [ref=e139]:
                - link "FAQ" [ref=e141] [cursor=pointer]:
                  - /url: /faq
                  - generic [ref=e142]: FAQ
        - list [ref=e144]:
          - listitem [ref=e145]:
            - list [ref=e146]:
              - listitem [ref=e147]:
                - heading "About" [level=2] [ref=e150]
              - listitem [ref=e151]:
                - link "Our Story" [ref=e153] [cursor=pointer]:
                  - /url: /our-story
                  - generic [ref=e154]: Our Story
          - listitem [ref=e155]:
            - list [ref=e156]:
              - listitem [ref=e157]:
                - heading "Help" [level=2] [ref=e160]
              - listitem [ref=e161]:
                - link "Return Policy" [ref=e163] [cursor=pointer]:
                  - /url: /returns
                  - generic [ref=e164]: Return Policy
              - listitem [ref=e165]:
                - link "Shipping" [ref=e167] [cursor=pointer]:
                  - /url: /delivery-and-shipping-policies
                  - generic [ref=e168]: Shipping
              - listitem [ref=e169]:
                - link "Terms and Conditions" [ref=e171] [cursor=pointer]:
                  - /url: /termsandconditions
                  - generic [ref=e172]: Terms and Conditions
              - listitem [ref=e173]:
                - link "Privacy Policies" [ref=e175] [cursor=pointer]:
                  - /url: /privacy-policy
                  - generic [ref=e176]: Privacy Policies
          - listitem [ref=e177]:
            - list [ref=e178]:
              - listitem [ref=e179]:
                - heading "My SGI Bookstore" [level=2] [ref=e182]
              - listitem [ref=e183]:
                - link "My Account" [ref=e185] [cursor=pointer]:
                  - /url: /myaccount
                  - generic [ref=e186]: My Account
              - listitem [ref=e187]:
                - link "Order Status" [ref=e189] [cursor=pointer]:
                  - /url: /orderhistory
                  - generic [ref=e190]: Order Status
              - listitem [ref=e191]:
                - link "Wishlist" [ref=e193] [cursor=pointer]:
                  - /url: /wishlist
                  - generic [ref=e194]: Wishlist
          - listitem [ref=e195]:
            - list [ref=e196]:
              - listitem [ref=e197]:
                - heading "Customer Service" [level=2] [ref=e200]
              - listitem [ref=e201]:
                - link "English" [ref=e203] [cursor=pointer]:
                  - /url: /contact
                  - generic [ref=e204]: Contact Us
              - listitem [ref=e205]:
                - link "FAQ" [ref=e207] [cursor=pointer]:
                  - /url: /faq
                  - generic [ref=e208]: FAQ
      - generic:    
      - list [ref=e216]:
        - listitem [ref=e217]:
          - list [ref=e218]:
            - listitem [ref=e219]:
              - img "sgi-logo-white" [ref=e222]
        - listitem [ref=e223]:
          - list [ref=e224]:
            - listitem [ref=e225]:
              - generic [ref=e227]: © Soka Gakkai International-USA. 2023 All rights reserved.
        - listitem [ref=e228]:
          - list [ref=e229]:
            - listitem [ref=e230]:
              - link "Terms of Use" [ref=e232] [cursor=pointer]:
                - /url: /termsandconditions
                - generic [ref=e233]: Terms of Use
            - listitem [ref=e234]:
              - link "Privacy Policy" [ref=e236] [cursor=pointer]:
                - /url: /privacy-policy
                - generic [ref=e237]: Privacy Policy
        - listitem [ref=e238]:
          - list [ref=e239]:
            - listitem [ref=e240]:
              - link "Facebook" [ref=e242] [cursor=pointer]:
                - /url: https://www.facebook.com/sgiusa.info
                - img "Facebook.png" [ref=e244]
            - listitem [ref=e245]:
              - link "Twitter" [ref=e247] [cursor=pointer]:
                - /url: https://x.com/sgiusa
                - img "Twitter.png" [ref=e249]
            - listitem [ref=e250]:
              - link "Instagram" [ref=e252] [cursor=pointer]:
                - /url: https://www.instagram.com/sgiusa/?igshid=YmMyMTA2M2Y%3D
                - img "Instagram.png" [ref=e254]
            - listitem [ref=e255]:
              - link "Youtube" [ref=e257] [cursor=pointer]:
                - /url: https://www.youtube.com/user/SGIUSAmedia
                - img "YouTube.png" [ref=e259]
      - generic:
        - list:
          - listitem:
            - link [ref=e260] [cursor=pointer]:
              - /url: "#"
              - text: 
```

# Test source

```ts
  1  | import { expect, Page } from "@playwright/test";
  2  | import { addtoCartPageLocators } from "../Locators/addToCartPageLocators";
  3  | 
  4  | export class addToCartPageLogic {
  5  | 
  6  |     private page: Page;
  7  |     private addtoCartPageLocators: addtoCartPageLocators;
  8  | 
  9  |     constructor(page: Page,addtoCartPageLocators: addtoCartPageLocators) {
  10 |         this.page = page;
  11 |         this.addtoCartPageLocators = addtoCartPageLocators;
  12 |     }
  13 | 
  14 |     async addBookToCart(){
  15 |         await this.page.waitForLoadState('networkidle', { timeout: 10000 });
  16 |         await expect(this.addtoCartPageLocators.verifyProduct).toBeVisible({ timeout: 10000 });
  17 |         await this.addtoCartPageLocators.addToCartButton.click();
  18 |         await this.page.waitForLoadState('networkidle');
  19 |         await expect(this.addtoCartPageLocators.viewshoppingCartButton).toBeVisible({ timeout: 10000 });
  20 |         console.log('viewshoppingButton locator: ', await this.addtoCartPageLocators.viewshoppingCartButton.count());
  21 |         await this.addtoCartPageLocators.viewshoppingCartButton.click();
> 22 |         await this.page.waitForLoadState('networkidle');
     |                         ^ Error: page.waitForLoadState: Test timeout of 30000ms exceeded.
  23 |         await expect(this.addtoCartPageLocators.guestCheckoutButton).toBeVisible({ timeout: 5000 });
  24 |         await this.addtoCartPageLocators.guestCheckoutButton.click();
  25 |            
  26 | 
  27 |         
  28 |     }
  29 | 
  30 | 
  31 | }
```
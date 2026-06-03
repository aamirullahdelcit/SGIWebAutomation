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
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('textbox', { name: 'Name' })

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
  - generic [ref=e34]:
    - img "SGI_FP_Ban_20_V2.png" [ref=e37]
    - generic [ref=e38]:
      - heading "Checkout" [level=1] [ref=e39]
      - button "Back to Shopping" [ref=e41] [cursor=pointer]:
        - generic [ref=e42]: Back to Shopping
  - main [ref=e45]
  - contentinfo [ref=e52]:
    - generic [ref=e54]:
      - generic [ref=e57]:
        - list [ref=e59]:
          - listitem [ref=e60]:
            - list [ref=e61]:
              - listitem [ref=e62]:
                - generic [ref=e64]:
                  - generic [ref=e65]: 
                  - heading "Find a Store" [level=2] [ref=e66]
              - listitem [ref=e67]:
                - link "Store locator" [ref=e69] [cursor=pointer]:
                  - /url: /stores
                  - generic [ref=e70]: Store locator
          - listitem [ref=e71]:
            - list [ref=e72]:
              - listitem [ref=e73]:
                - generic [ref=e75]:
                  - generic [ref=e76]: 
                  - heading "Customer Service" [level=2] [ref=e77]
              - listitem [ref=e78]:
                - link "1-800-626-1313" [ref=e80] [cursor=pointer]:
                  - /url: tel:1-800-626-1313
                  - generic [ref=e81]: 1-800-626-1313
          - listitem [ref=e82]:
            - list [ref=e83]:
              - listitem [ref=e84]:
                - generic [ref=e86]:
                  - generic [ref=e87]: 
                  - heading "Need Help?" [level=2] [ref=e88]
              - listitem [ref=e89]:
                - link "FAQ" [ref=e91] [cursor=pointer]:
                  - /url: /faq
                  - generic [ref=e92]: FAQ
        - list [ref=e94]:
          - listitem [ref=e95]:
            - list [ref=e96]:
              - listitem [ref=e97]:
                - heading "About" [level=2] [ref=e100]
              - listitem [ref=e101]:
                - link "Our Story" [ref=e103] [cursor=pointer]:
                  - /url: /our-story
                  - generic [ref=e104]: Our Story
          - listitem [ref=e105]:
            - list [ref=e106]:
              - listitem [ref=e107]:
                - heading "Help" [level=2] [ref=e110]
              - listitem [ref=e111]:
                - link "Return Policy" [ref=e113] [cursor=pointer]:
                  - /url: /returns
                  - generic [ref=e114]: Return Policy
              - listitem [ref=e115]:
                - link "Shipping" [ref=e117] [cursor=pointer]:
                  - /url: /delivery-and-shipping-policies
                  - generic [ref=e118]: Shipping
              - listitem [ref=e119]:
                - link "Terms and Conditions" [ref=e121] [cursor=pointer]:
                  - /url: /termsandconditions
                  - generic [ref=e122]: Terms and Conditions
              - listitem [ref=e123]:
                - link "Privacy Policies" [ref=e125] [cursor=pointer]:
                  - /url: /privacy-policy
                  - generic [ref=e126]: Privacy Policies
          - listitem [ref=e127]:
            - list [ref=e128]:
              - listitem [ref=e129]:
                - heading "My SGI Bookstore" [level=2] [ref=e132]
              - listitem [ref=e133]:
                - link "My Account" [ref=e135] [cursor=pointer]:
                  - /url: /myaccount
                  - generic [ref=e136]: My Account
              - listitem [ref=e137]:
                - link "Order Status" [ref=e139] [cursor=pointer]:
                  - /url: /orderhistory
                  - generic [ref=e140]: Order Status
              - listitem [ref=e141]:
                - link "Wishlist" [ref=e143] [cursor=pointer]:
                  - /url: /wishlist
                  - generic [ref=e144]: Wishlist
          - listitem [ref=e145]:
            - list [ref=e146]:
              - listitem [ref=e147]:
                - heading "Customer Service" [level=2] [ref=e150]
              - listitem [ref=e151]:
                - link "English" [ref=e153] [cursor=pointer]:
                  - /url: /contact
                  - generic [ref=e154]: Contact Us
              - listitem [ref=e155]:
                - link "FAQ" [ref=e157] [cursor=pointer]:
                  - /url: /faq
                  - generic [ref=e158]: FAQ
      - generic:    
      - list [ref=e166]:
        - listitem [ref=e167]:
          - list [ref=e168]:
            - listitem [ref=e169]:
              - img "sgi-logo-white" [ref=e172]
        - listitem [ref=e173]:
          - list [ref=e174]:
            - listitem [ref=e175]:
              - generic [ref=e177]: © Soka Gakkai International-USA. 2023 All rights reserved.
        - listitem [ref=e178]:
          - list [ref=e179]:
            - listitem [ref=e180]:
              - link "Terms of Use" [ref=e182] [cursor=pointer]:
                - /url: /termsandconditions
                - generic [ref=e183]: Terms of Use
            - listitem [ref=e184]:
              - link "Privacy Policy" [ref=e186] [cursor=pointer]:
                - /url: /privacy-policy
                - generic [ref=e187]: Privacy Policy
        - listitem [ref=e188]:
          - list [ref=e189]:
            - listitem [ref=e190]:
              - link "Facebook" [ref=e192] [cursor=pointer]:
                - /url: https://www.facebook.com/sgiusa.info
                - img "Facebook.png" [ref=e194]
            - listitem [ref=e195]:
              - link "Twitter" [ref=e197] [cursor=pointer]:
                - /url: https://x.com/sgiusa
                - img "Twitter.png" [ref=e199]
            - listitem [ref=e200]:
              - link "Instagram" [ref=e202] [cursor=pointer]:
                - /url: https://www.instagram.com/sgiusa/?igshid=YmMyMTA2M2Y%3D
                - img "Instagram.png" [ref=e204]
            - listitem [ref=e205]:
              - link "Youtube" [ref=e207] [cursor=pointer]:
                - /url: https://www.youtube.com/user/SGIUSAmedia
                - img "YouTube.png" [ref=e209]
      - generic:
        - list:
          - listitem:
            - link [ref=e210] [cursor=pointer]:
              - /url: "#"
              - text: 
```

# Test source

```ts
  1  | import { Page } from "@playwright/test";
  2  | import { checkoutPageLocators } from "../Locators/checkOutPageLocators";
  3  | 
  4  | export class checkOutPageLogic {
  5  | 
  6  |     private page: Page;
  7  |     private checkoutPageLocators: checkoutPageLocators;     
  8  |     constructor(page: Page, checkoutPageLocators: checkoutPageLocators) {
  9  |         this.page = page;
  10 |         this.checkoutPageLocators = checkoutPageLocators;
  11 |     }
  12 | 
  13 |     async checkoutAsGuest(){
  14 | 
  15 |         await this.page.waitForLoadState('networkidle',{ timeout: 10000 });
> 16 |         await this.checkoutPageLocators.name.fill('John Doe');
     |                                              ^ Error: locator.fill: Test timeout of 30000ms exceeded.
  17 |         await this.page.waitForLoadState('networkidle',{ timeout: 10000 });
  18 |         await this.checkoutPageLocators.address1.fill('12 State Highway 12');
  19 |         await this.page.waitForLoadState('networkidle');
  20 |         await this.checkoutPageLocators.city.fill('North Norwich');
  21 |         await this.page.waitForLoadState('networkidle');
  22 |         await this.checkoutPageLocators.state.selectOption('NY');
  23 |         await this.page.waitForLoadState('networkidle');
  24 |         await this.checkoutPageLocators.zipCode.fill('13460');
  25 |         await this.page.waitForLoadState('networkidle');
  26 |         await this.checkoutPageLocators.country.selectOption('USA');
  27 |         await this.page.waitForLoadState('networkidle');
  28 |         await this.checkoutPageLocators.phone.fill('+1 (999) 999-9999');
  29 |         await this.page.waitForLoadState('networkidle');
  30 |         await this.checkoutPageLocators.saveAddressButton.click();
  31 |         await this.page.waitForLoadState('networkidle');
  32 |       
  33 | 
  34 | 
  35 |     }
  36 | 
  37 | }
```
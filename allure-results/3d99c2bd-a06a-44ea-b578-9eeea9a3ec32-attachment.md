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
    - img "SGI_FP_Ban_20_V2.png" [ref=e40]
    - generic [ref=e41]:
      - heading "Checkout" [level=1] [ref=e42]
      - button "Back to Shopping" [ref=e44] [cursor=pointer]:
        - generic [ref=e45]: Back to Shopping
  - main [ref=e48]:
    - generic [ref=e53]:
      - generic [ref=e54]:
        - generic [ref=e55]:
          - generic [ref=e56]:
            - heading "Shipping Address" [level=2] [ref=e58]:
              - generic [ref=e59]: Shipping Address
            - generic [ref=e60]:
              - generic [ref=e63]:
                - paragraph [ref=e65]:
                  - text: Only letters
                  - strong [ref=e66]: Aa-Zz
                  - text: numbers
                  - strong [ref=e67]: 0-9
                  - text: and characters
                  - strong [ref=e68]: ". / # -"
                  - text: are allowed
                - generic [ref=e69]:
                  - generic [ref=e70]: Name *
                  - alert
                  - textbox "Name *" [ref=e71]
                - generic [ref=e72]:
                  - generic [ref=e73]: Address Line 1 *
                  - alert
                  - textbox "Address Line 1 *" [ref=e74]
                - generic [ref=e75]:
                  - generic [ref=e76]: Address Line 2
                  - alert
                  - textbox "Address Line 2" [ref=e77]
                - generic [ref=e78]:
                  - generic [ref=e79]: City *
                  - alert
                  - textbox "City *" [ref=e80]
                - generic [ref=e81]:
                  - generic [ref=e82]: State *
                  - alert
                  - combobox "State *" [ref=e83]:
                    - option "Select state" [selected]
                    - option
                    - option "Armed Forces America"
                    - option "Armed Forces Europe"
                    - option "Alaska"
                    - option "Alabama"
                    - option "Armed Forces Pacific"
                    - option "Arkansas"
                    - option "American Samoa"
                    - option "Arizona"
                    - option "California"
                    - option "Colorado"
                    - option "Connecticut"
                    - option "District of Columbia"
                    - option "Delaware"
                    - option
                    - option
                    - option "Florida"
                    - option "Georgia"
                    - option "Guam"
                    - option "HA"
                    - option "Hawaii"
                    - option "Iowa"
                    - option "Idaho"
                    - option "Illinois"
                    - option "Indiana"
                    - option "Kansas"
                    - option "Kentucky"
                    - option "Louisiana"
                    - option "Massachusetts"
                    - option
                    - option "Maryland"
                    - option "Maine"
                    - option "Marshall Islands"
                    - option "Michigan"
                    - option
                    - option "Minnesota"
                    - option "Missouri"
                    - option "Northern Mariana Isl"
                    - option "Mississippi"
                    - option "Montana"
                    - option "North Carolina"
                    - option "North Dakota"
                    - option "Nebraska"
                    - option "New Hampshire"
                    - option "New Jersey"
                    - option "New Mexico"
                    - option "Nevada"
                    - option "New York"
                    - option "Ohio"
                    - option "Oklahoma"
                    - option "Oregon"
                    - option "Pennsylvania"
                    - option "Puerto Rico"
                    - option "PALAU"
                    - option "Rhode Island"
                    - option "South Carolina"
                    - option "South Dakota"
                    - option "SJ"
                    - option "Tennessee"
                    - option "Texas"
                    - option "Utah"
                    - option "Virginia"
                    - option "Virgin Islands"
                    - option "Vermont"
                    - option "Washington"
                    - option "Wisconsin"
                    - option "West Virginia"
                    - option "Wyoming"
                - generic [ref=e84]:
                  - generic [ref=e85]: Zip code *
                  - alert
                  - textbox "Zip code *" [ref=e86]
                - generic [ref=e87]:
                  - generic [ref=e88]: Country *
                  - alert
                  - combobox "Country *" [ref=e89]:
                    - option "Guam"
                    - option "Northern Mariana Islands"
                    - option "Puerto Rico"
                    - option "United States" [selected]
                    - option "Virgin Islands"
                - generic [ref=e90]:
                  - generic [ref=e91]: Phone *
                  - alert
                  - textbox "Phone *" [ref=e92]
              - button "Save & continue" [ref=e94] [cursor=pointer]
          - heading "Delivery Options" [level=2] [ref=e97]:
            - generic [ref=e98]: Delivery Options
          - heading "Payment Method" [level=2] [ref=e101]:
            - generic [ref=e102]: Payment Method
          - heading "Contact Information" [level=2] [ref=e105]:
            - generic [ref=e106]: Contact Information
        - generic [ref=e107]:
          - button "Place order" [disabled] [ref=e108] [cursor=pointer]
          - link "Back to shopping" [ref=e109] [cursor=pointer]:
            - /url: /
      - generic [ref=e110]:
        - generic [ref=e111]:
          - heading "Order Summary" [level=1] [ref=e112]
          - generic [ref=e113]:
            - paragraph [ref=e114]:
              - text: Subtotal
              - generic [ref=e115]: $15.95
            - paragraph [ref=e116]:
              - text: Shipping
              - generic [ref=e117]: To be calculated
            - paragraph [ref=e118]:
              - text: Tax
              - generic [ref=e119]: To be calculated
            - paragraph [ref=e120]:
              - text: Amount Due
              - generic [ref=e121]: $15.95
        - generic [ref=e122]:
          - button "Place order" [disabled] [ref=e123] [cursor=pointer]
          - link "Back to shopping" [ref=e124] [cursor=pointer]:
            - /url: /
        - generic [ref=e125]:
          - generic [ref=e126]:
            - heading "Shopping Cart" [level=2] [ref=e127]
            - link "Edit Cart" [ref=e128] [cursor=pointer]:
              - /url: /cart
          - generic [ref=e129]:
            - generic [ref=e130]:  Shipping (1 item)
            - generic [ref=e133]:
              - link "The New Human Revolution, vol. 28" [ref=e134] [cursor=pointer]:
                - /url: /the-new-human-revolution%2C-vol.-28/5657229577.p
              - generic [ref=e136]:
                - generic [ref=e137]:
                  - link "The New Human Revolution, vol. 28" [ref=e138] [cursor=pointer]:
                    - /url: /the-new-human-revolution%2C-vol.-28/5657229577.p
                  - generic [ref=e139]:
                    - generic [ref=e141]: $15.95
                    - generic [ref=e142]: ea
                  - paragraph
                - generic [ref=e143]:
                  - generic [ref=e144]: "Quantity:"
                  - text: "1"
  - contentinfo [ref=e147]:
    - generic [ref=e149]:
      - generic [ref=e152]:
        - list [ref=e154]:
          - listitem [ref=e155]:
            - list [ref=e156]:
              - listitem [ref=e157]:
                - generic [ref=e159]:
                  - generic [ref=e160]: 
                  - heading "Find a Store" [level=2] [ref=e161]
              - listitem [ref=e162]:
                - link "Store locator" [ref=e164] [cursor=pointer]:
                  - /url: /stores
                  - generic [ref=e165]: Store locator
          - listitem [ref=e166]:
            - list [ref=e167]:
              - listitem [ref=e168]:
                - generic [ref=e170]:
                  - generic [ref=e171]: 
                  - heading "Customer Service" [level=2] [ref=e172]
              - listitem [ref=e173]:
                - link "1-800-626-1313" [ref=e175] [cursor=pointer]:
                  - /url: tel:1-800-626-1313
                  - generic [ref=e176]: 1-800-626-1313
          - listitem [ref=e177]:
            - list [ref=e178]:
              - listitem [ref=e179]:
                - generic [ref=e181]:
                  - generic [ref=e182]: 
                  - heading "Need Help?" [level=2] [ref=e183]
              - listitem [ref=e184]:
                - link "FAQ" [ref=e186] [cursor=pointer]:
                  - /url: /faq
                  - generic [ref=e187]: FAQ
        - list [ref=e189]:
          - listitem [ref=e190]:
            - list [ref=e191]:
              - listitem [ref=e192]:
                - heading "About" [level=2] [ref=e195]
              - listitem [ref=e196]:
                - link "Our Story" [ref=e198] [cursor=pointer]:
                  - /url: /our-story
                  - generic [ref=e199]: Our Story
          - listitem [ref=e200]:
            - list [ref=e201]:
              - listitem [ref=e202]:
                - heading "Help" [level=2] [ref=e205]
              - listitem [ref=e206]:
                - link "Return Policy" [ref=e208] [cursor=pointer]:
                  - /url: /returns
                  - generic [ref=e209]: Return Policy
              - listitem [ref=e210]:
                - link "Shipping" [ref=e212] [cursor=pointer]:
                  - /url: /delivery-and-shipping-policies
                  - generic [ref=e213]: Shipping
              - listitem [ref=e214]:
                - link "Terms and Conditions" [ref=e216] [cursor=pointer]:
                  - /url: /termsandconditions
                  - generic [ref=e217]: Terms and Conditions
              - listitem [ref=e218]:
                - link "Privacy Policies" [ref=e220] [cursor=pointer]:
                  - /url: /privacy-policy
                  - generic [ref=e221]: Privacy Policies
          - listitem [ref=e222]:
            - list [ref=e223]:
              - listitem [ref=e224]:
                - heading "My SGI Bookstore" [level=2] [ref=e227]
              - listitem [ref=e228]:
                - link "My Account" [ref=e230] [cursor=pointer]:
                  - /url: /myaccount
                  - generic [ref=e231]: My Account
              - listitem [ref=e232]:
                - link "Order Status" [ref=e234] [cursor=pointer]:
                  - /url: /orderhistory
                  - generic [ref=e235]: Order Status
              - listitem [ref=e236]:
                - link "Wishlist" [ref=e238] [cursor=pointer]:
                  - /url: /wishlist
                  - generic [ref=e239]: Wishlist
          - listitem [ref=e240]:
            - list [ref=e241]:
              - listitem [ref=e242]:
                - heading "Customer Service" [level=2] [ref=e245]
              - listitem [ref=e246]:
                - link "English" [ref=e248] [cursor=pointer]:
                  - /url: /contact
                  - generic [ref=e249]: Contact Us
              - listitem [ref=e250]:
                - link "FAQ" [ref=e252] [cursor=pointer]:
                  - /url: /faq
                  - generic [ref=e253]: FAQ
      - generic:    
      - list [ref=e261]:
        - listitem [ref=e262]:
          - list [ref=e263]:
            - listitem [ref=e264]:
              - img "sgi-logo-white" [ref=e267]
        - listitem [ref=e268]:
          - list [ref=e269]:
            - listitem [ref=e270]:
              - generic [ref=e272]: © Soka Gakkai International-USA. 2023 All rights reserved.
        - listitem [ref=e273]:
          - list [ref=e274]:
            - listitem [ref=e275]:
              - link "Terms of Use" [ref=e277] [cursor=pointer]:
                - /url: /termsandconditions
                - generic [ref=e278]: Terms of Use
            - listitem [ref=e279]:
              - link "Privacy Policy" [ref=e281] [cursor=pointer]:
                - /url: /privacy-policy
                - generic [ref=e282]: Privacy Policy
        - listitem [ref=e283]:
          - list [ref=e284]:
            - listitem [ref=e285]:
              - link "Facebook" [ref=e287] [cursor=pointer]:
                - /url: https://www.facebook.com/sgiusa.info
                - img "Facebook.png" [ref=e289]
            - listitem [ref=e290]:
              - link "Twitter" [ref=e292] [cursor=pointer]:
                - /url: https://x.com/sgiusa
                - img "Twitter.png" [ref=e294]
            - listitem [ref=e295]:
              - link "Instagram" [ref=e297] [cursor=pointer]:
                - /url: https://www.instagram.com/sgiusa/?igshid=YmMyMTA2M2Y%3D
                - img "Instagram.png" [ref=e299]
            - listitem [ref=e300]:
              - link "Youtube" [ref=e302] [cursor=pointer]:
                - /url: https://www.youtube.com/user/SGIUSAmedia
                - img "YouTube.png" [ref=e304]
      - generic:
        - list:
          - listitem:
            - link [ref=e305] [cursor=pointer]:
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
  22 |         await this.page.waitForLoadState('networkidle');
  23 |         await expect(this.addtoCartPageLocators.guestCheckoutButton).toBeVisible({ timeout: 5000 });
  24 |         await this.addtoCartPageLocators.guestCheckoutButton.click();
  25 |         
> 26 |         await this.page.waitForLoadState('networkidle');    
     |                         ^ Error: page.waitForLoadState: Test timeout of 30000ms exceeded.
  27 | 
  28 |         
  29 |     }
  30 | 
  31 | 
  32 | }
```
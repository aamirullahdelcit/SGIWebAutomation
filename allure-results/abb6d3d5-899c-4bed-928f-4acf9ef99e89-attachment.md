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
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('//a[contains(text(),\'View shopping cart\')]')
    - locator resolved to <a href="/cart" title="View shopping cart (1)" class="ms-cart-icon__btn-gotocart msc-btn" data-exp-event-id="Default product details.Sgi cart icon.View shopping bag.CheckOut">View shopping cart (1)</a>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - element is outside of the viewport
    - retrying click action
    - waiting 20ms
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - element is outside of the viewport
  2 × retrying click action
      - waiting 100ms
      - waiting for element to be visible, enabled and stable
      - element is not stable
  19 × retrying click action
       - waiting 500ms
       - waiting for element to be visible, enabled and stable
       - element is visible, enabled and stable
       - scrolling into view if needed
       - done scrolling
       - <div id="" class="ms-cookie-compliance" data-m-t="cookie-compliance">…</div> from <div id="renderPage" aria-hidden="true" data-exp-event-id="Default product details.PageView">…</div> subtree intercepts pointer events
  - retrying click action
    - waiting 500ms
    - waiting for" https://sgiusaecommuat.dynamics365commerce.ms/the-new-human-revolution%2C-vol.-28/5657229577.p" navigation to finish...
    - navigated to "https://sgiusaecommuat.dynamics365commerce.ms/the-new-human-revolution%2C-vol.-28/5657229577.p"
    - waiting for element to be visible, enabled and stable
  - element was detached from the DOM, retrying
    - locator resolved to <a href="/cart" title="View shopping cart (0)" class="ms-cart-icon__btn-gotocart msc-btn" data-exp-event-id="Default product details.Sgi cart icon.View shopping bag.CheckOut">View shopping cart (0)</a>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is not visible
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is not visible
    - retrying click action
      - waiting 100ms
    9 × waiting for element to be visible, enabled and stable
      - element is not visible
    - retrying click action
      - waiting 500ms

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
  - main [ref=e33]:
    - generic [ref=e37]:
      - generic [ref=e39]:
        - text:     
        - generic [ref=e41]:
          - text:  
          - tablist [ref=e43]:
            - generic [ref=e44]:
              - tab "The New Human Revolution, vol. 28" [selected] [ref=e45]:
                - img "The New Human Revolution, vol. 28" [ref=e47]
              - button "" [ref=e49]
            - generic [ref=e50]:
              - tab "The New Human Revolution, vol. 28" [ref=e51]:
                - img "The New Human Revolution, vol. 28" [ref=e53]
              - button "" [ref=e55]
            - generic [ref=e56]:
              - tab "The New Human Revolution, vol. 28" [ref=e57]:
                - img "The New Human Revolution, vol. 28" [ref=e59]
              - button "" [ref=e61]
      - generic [ref=e62]:
        - heading "The New Human Revolution, vol. 28" [level=1] [ref=e63]
        - generic [ref=e65]: SKU:328760
        - generic [ref=e66]:
          - generic [ref=e67]: Price
          - generic [ref=e69]: $15.95
        - generic [ref=e72]:
          - generic [ref=e73]:
            - button [disabled] [ref=e74] [cursor=pointer]: 
            - spinbutton "Quantity To Purchase" [ref=e75]: "1"
            - button "Increase quantity by 1" [ref=e76] [cursor=pointer]: 
          - generic [ref=e77]: ea
        - button "Add to cart" [ref=e79] [cursor=pointer]
        - button "Add to Wishlist" [ref=e81]:  Add to Wishlist
        - generic [ref=e83]:
          - generic [ref=e84]: Description
          - paragraph [ref=e86]: In this novelized history of the Soka Gakkai and the stories of ordinary people who transformed their lives through Nichiren Buddhism, you will find inspiring and practical Buddhist wisdom for living happily and compassionately in today's world.
        - generic [ref=e87]:
          - generic [ref=e88]: About this Item
          - paragraph [ref=e90]: "Chapter Summaries Chapter 1: Songs of Kosen-rufu In the summer of 1978, Shin’ichi Yamamoto creates hope-filled songs for the student division, as well as for members of the Kansai, Kyushu, and Chugoku regions. Chapter 2: Great Path Shin’ichi uses each spare moment to continue composing songs during his travels to encourage people in Shikoku, Chubu, Tokyo, and Nagano who had been striving to practice Buddhism in the face of persecution. Chapter 3: Inner Change Shin’ichi makes his fourth trip to China, where he meets with the late premier Zhou Enlai’s widow Madame Deng. He strives to deepen bonds of friendship with the nation’s top leaders and youth. Chapter 4: Victory Isles Shin’ichi attends the first general meeting of the Outlying Islands Headquarters. He encourages the members gathered from the islands to give their all to make their islands the happiest of islands. Publisher: World Tribune Press Paperback: 432 pages Dimensions: 5” x 8” E-book available at Amazon.com or from your favorite e-book seller"
    - generic [ref=e98]:
      - heading "New Arrivals" [level=2] [ref=e99]
      - generic [ref=e100]:
        - button [disabled]:
          - generic: 
        - button "New Arrivals Next" [ref=e101] [cursor=pointer]:
          - generic [ref=e102]: 
        - list [ref=e104]:
          - listitem [ref=e105]:
            - link "Faith, Practice, and Study $5.95" [ref=e106] [cursor=pointer]:
              - /url: /faith%2C-practice%2C-and-study/5657225073.p
              - img "Faith, Practice, and Study" [ref=e109]
              - generic [ref=e110]:
                - heading "Faith, Practice, and Study" [level=5] [ref=e111]
                - generic [ref=e113]: $5.95
          - listitem [ref=e114]:
            - link "The Winning Life rev. ed. $2.95" [ref=e115] [cursor=pointer]:
              - /url: /the-winning-life-rev.-ed./5657246098.p
              - img "The Winning Life rev. ed." [ref=e118]
              - generic [ref=e119]:
                - heading "The Winning Life rev. ed." [level=5] [ref=e120]
                - generic [ref=e122]: $2.95
          - listitem [ref=e123]:
            - link "Discussions on Youth $16.95" [ref=e124] [cursor=pointer]:
              - /url: /discussions-on-youth/5657238589.p
              - img "Discussions on Youth" [ref=e127]
              - generic [ref=e128]:
                - heading "Discussions on Youth" [level=5] [ref=e129]
                - generic [ref=e131]: $16.95
          - listitem [ref=e132]:
            - link "For Our Wonderful New Members $6.95" [ref=e133] [cursor=pointer]:
              - /url: /for-our-wonderful-new-members/5657262575.p
              - img "For Our Wonderful New Members" [ref=e136]
              - generic [ref=e137]:
                - heading "For Our Wonderful New Members" [level=5] [ref=e138]
                - generic [ref=e140]: $6.95
          - listitem [ref=e141]:
            - link "Champions of Hope $6.95" [ref=e142] [cursor=pointer]:
              - /url: /champions-of-hope/5657270823.p
              - img "Champions of Hope" [ref=e145]
              - generic [ref=e146]:
                - heading "Champions of Hope" [level=5] [ref=e147]
                - generic [ref=e149]: $6.95
    - generic [ref=e152]:
      - heading "Reviews" [level=1] [ref=e153]
      - generic [ref=e157]:
        - generic [ref=e158]: "0"
        - generic [ref=e160]:
          - generic [ref=e161]: Ratings and reviews section. Average 0 of 5 stars
          - generic [ref=e162]:     
        - generic [ref=e163]: 0 reviews
      - generic [ref=e165]:
        - paragraph [ref=e166]: Please sign in to rate and review.
        - link "To rate and review, please sign in" [ref=e167] [cursor=pointer]:
          - /url: https://sgiusaecommuat.dynamics365commerce.ms/_msdyn365/signin
          - text: Sign in
    - generic [ref=e174]: No reviews available. Be the first to review this product.
  - contentinfo [ref=e177]:
    - generic [ref=e179]:
      - generic [ref=e182]:
        - list [ref=e184]:
          - listitem [ref=e185]:
            - list [ref=e186]:
              - listitem [ref=e187]:
                - generic [ref=e189]:
                  - generic [ref=e190]: 
                  - heading "Find a Store" [level=2] [ref=e191]
              - listitem [ref=e192]:
                - link "Store locator" [ref=e194] [cursor=pointer]:
                  - /url: /stores
                  - generic [ref=e195]: Store locator
          - listitem [ref=e196]:
            - list [ref=e197]:
              - listitem [ref=e198]:
                - generic [ref=e200]:
                  - generic [ref=e201]: 
                  - heading "Customer Service" [level=2] [ref=e202]
              - listitem [ref=e203]:
                - link "1-800-626-1313" [ref=e205] [cursor=pointer]:
                  - /url: tel:1-800-626-1313
                  - generic [ref=e206]: 1-800-626-1313
          - listitem [ref=e207]:
            - list [ref=e208]:
              - listitem [ref=e209]:
                - generic [ref=e211]:
                  - generic [ref=e212]: 
                  - heading "Need Help?" [level=2] [ref=e213]
              - listitem [ref=e214]:
                - link "FAQ" [ref=e216] [cursor=pointer]:
                  - /url: /faq
                  - generic [ref=e217]: FAQ
        - list [ref=e219]:
          - listitem [ref=e220]:
            - list [ref=e221]:
              - listitem [ref=e222]:
                - heading "About" [level=2] [ref=e225]
              - listitem [ref=e226]:
                - link "Our Story" [ref=e228] [cursor=pointer]:
                  - /url: /our-story
                  - generic [ref=e229]: Our Story
          - listitem [ref=e230]:
            - list [ref=e231]:
              - listitem [ref=e232]:
                - heading "Help" [level=2] [ref=e235]
              - listitem [ref=e236]:
                - link "Return Policy" [ref=e238] [cursor=pointer]:
                  - /url: /returns
                  - generic [ref=e239]: Return Policy
              - listitem [ref=e240]:
                - link "Shipping" [ref=e242] [cursor=pointer]:
                  - /url: /delivery-and-shipping-policies
                  - generic [ref=e243]: Shipping
              - listitem [ref=e244]:
                - link "Terms and Conditions" [ref=e246] [cursor=pointer]:
                  - /url: /termsandconditions
                  - generic [ref=e247]: Terms and Conditions
              - listitem [ref=e248]:
                - link "Privacy Policies" [ref=e250] [cursor=pointer]:
                  - /url: /privacy-policy
                  - generic [ref=e251]: Privacy Policies
          - listitem [ref=e252]:
            - list [ref=e253]:
              - listitem [ref=e254]:
                - heading "My SGI Bookstore" [level=2] [ref=e257]
              - listitem [ref=e258]:
                - link "My Account" [ref=e260] [cursor=pointer]:
                  - /url: /myaccount
                  - generic [ref=e261]: My Account
              - listitem [ref=e262]:
                - link "Order Status" [ref=e264] [cursor=pointer]:
                  - /url: /orderhistory
                  - generic [ref=e265]: Order Status
              - listitem [ref=e266]:
                - link "Wishlist" [ref=e268] [cursor=pointer]:
                  - /url: /wishlist
                  - generic [ref=e269]: Wishlist
          - listitem [ref=e270]:
            - list [ref=e271]:
              - listitem [ref=e272]:
                - heading "Customer Service" [level=2] [ref=e275]
              - listitem [ref=e276]:
                - link "English" [ref=e278] [cursor=pointer]:
                  - /url: /contact
                  - generic [ref=e279]: Contact Us
              - listitem [ref=e280]:
                - link "FAQ" [ref=e282] [cursor=pointer]:
                  - /url: /faq
                  - generic [ref=e283]: FAQ
      - generic:    
      - list [ref=e291]:
        - listitem [ref=e292]:
          - list [ref=e293]:
            - listitem [ref=e294]:
              - img "sgi-logo-white" [ref=e297]
        - listitem [ref=e298]:
          - list [ref=e299]:
            - listitem [ref=e300]:
              - generic [ref=e302]: © Soka Gakkai International-USA. 2023 All rights reserved.
        - listitem [ref=e303]:
          - list [ref=e304]:
            - listitem [ref=e305]:
              - link "Terms of Use" [ref=e307] [cursor=pointer]:
                - /url: /termsandconditions
                - generic [ref=e308]: Terms of Use
            - listitem [ref=e309]:
              - link "Privacy Policy" [ref=e311] [cursor=pointer]:
                - /url: /privacy-policy
                - generic [ref=e312]: Privacy Policy
        - listitem [ref=e313]:
          - list [ref=e314]:
            - listitem [ref=e315]:
              - link "Facebook" [ref=e317] [cursor=pointer]:
                - /url: https://www.facebook.com/sgiusa.info
                - img "Facebook.png" [ref=e319]
            - listitem [ref=e320]:
              - link "Twitter" [ref=e322] [cursor=pointer]:
                - /url: https://x.com/sgiusa
                - img "Twitter.png" [ref=e324]
            - listitem [ref=e325]:
              - link "Instagram" [ref=e327] [cursor=pointer]:
                - /url: https://www.instagram.com/sgiusa/?igshid=YmMyMTA2M2Y%3D
                - img "Instagram.png" [ref=e329]
            - listitem [ref=e330]:
              - link "Youtube" [ref=e332] [cursor=pointer]:
                - /url: https://www.youtube.com/user/SGIUSAmedia
                - img "YouTube.png" [ref=e334]
      - generic:
        - list:
          - listitem:
            - link [ref=e335] [cursor=pointer]:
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
> 21 |         await this.addtoCartPageLocators.viewshoppingCartButton.click();
     |                                                                 ^ Error: locator.click: Test timeout of 30000ms exceeded.
  22 |         await this.page.waitForLoadState('networkidle', { timeout: 10000 });
  23 |         await expect(this.addtoCartPageLocators.guestCheckoutButton).toBeVisible({ timeout: 10000 });
  24 |         await this.addtoCartPageLocators.guestCheckoutButton.click();
  25 |            
  26 | 
  27 |         
  28 |     }
  29 | 
  30 | 
  31 | }
```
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
  - retrying click action
    - waiting 500ms

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e2]:
    - link [ref=e3] [cursor=pointer]:
      - /url: "#main"
      - text: Skip to main content
    - banner [ref=e4]:
      - banner [ref=e8]:
        - generic [ref=e10]:
          - generic [ref=e12]:
            - button [ref=e13] [cursor=pointer]: 
            - text: 
          - text: 
          - link [ref=e15] [cursor=pointer]:
            - /url: /
            - img [ref=e17]
          - generic [ref=e18]:
            - text: 
            - search [ref=e20]:
              - button [ref=e21]: 
              - textbox [ref=e22]:
                - /placeholder: Search SGI-USA Bookstore
          - button [ref=e24] [cursor=pointer]:
            - text: 
            - generic [ref=e25]: Store locator
          - link [ref=e27] [cursor=pointer]:
            - /url: https://sgiusaecommuat.dynamics365commerce.ms/_msdyn365/signin
            - text: 
            - generic [ref=e28]: Sign in
          - button [ref=e30] [cursor=pointer]:
            - button [ref=e31]:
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
                - tab [selected] [ref=e45]:
                  - img [ref=e47]
                - button [ref=e49]: 
              - generic [ref=e50]:
                - tab [ref=e51]:
                  - img [ref=e53]
                - button [ref=e55]: 
              - generic [ref=e56]:
                - tab [ref=e57]:
                  - img [ref=e59]
                - button [ref=e61]: 
        - generic [ref=e62]:
          - heading [level=1] [ref=e63]: The New Human Revolution, vol. 28
          - generic [ref=e65]: SKU:328760
          - generic [ref=e66]:
            - generic [ref=e67]: Price
            - generic [ref=e69]: $15.95
          - generic [ref=e72]:
            - generic [ref=e73]:
              - button [disabled] [ref=e74] [cursor=pointer]: 
              - spinbutton [ref=e75]: "1"
              - button [ref=e76] [cursor=pointer]: 
            - generic [ref=e77]: ea
          - button [ref=e79] [cursor=pointer]: Add to cart
          - button [ref=e81]:  Add to Wishlist
          - generic [ref=e83]:
            - generic [ref=e84]: Description
            - paragraph [ref=e86]: In this novelized history of the Soka Gakkai and the stories of ordinary people who transformed their lives through Nichiren Buddhism, you will find inspiring and practical Buddhist wisdom for living happily and compassionately in today's world.
          - generic [ref=e87]:
            - generic [ref=e88]: About this Item
            - paragraph [ref=e90]: "Chapter Summaries Chapter 1: Songs of Kosen-rufu In the summer of 1978, Shin’ichi Yamamoto creates hope-filled songs for the student division, as well as for members of the Kansai, Kyushu, and Chugoku regions. Chapter 2: Great Path Shin’ichi uses each spare moment to continue composing songs during his travels to encourage people in Shikoku, Chubu, Tokyo, and Nagano who had been striving to practice Buddhism in the face of persecution. Chapter 3: Inner Change Shin’ichi makes his fourth trip to China, where he meets with the late premier Zhou Enlai’s widow Madame Deng. He strives to deepen bonds of friendship with the nation’s top leaders and youth. Chapter 4: Victory Isles Shin’ichi attends the first general meeting of the Outlying Islands Headquarters. He encourages the members gathered from the islands to give their all to make their islands the happiest of islands. Publisher: World Tribune Press Paperback: 432 pages Dimensions: 5” x 8” E-book available at Amazon.com or from your favorite e-book seller"
      - generic [ref=e98]:
        - heading [level=2] [ref=e99]: New Arrivals
        - generic [ref=e100]:
          - button [disabled]:
            - generic: 
          - button [ref=e101] [cursor=pointer]:
            - generic [ref=e102]: 
          - list [ref=e104]:
            - listitem [ref=e105]:
              - link [ref=e106] [cursor=pointer]:
                - /url: /faith%2C-practice%2C-and-study/5657225073.p
                - img [ref=e109]
                - generic [ref=e110]:
                  - heading [level=5] [ref=e111]: Faith, Practice, and Study
                  - generic [ref=e113]: $5.95
            - listitem [ref=e114]:
              - link [ref=e115] [cursor=pointer]:
                - /url: /discussions-on-youth/5657238589.p
                - img [ref=e118]
                - generic [ref=e119]:
                  - heading [level=5] [ref=e120]: Discussions on Youth
                  - generic [ref=e122]: $16.95
            - listitem [ref=e123]:
              - link [ref=e124] [cursor=pointer]:
                - /url: /the-winning-life-rev.-ed./5657246098.p
                - img [ref=e127]
                - generic [ref=e128]:
                  - heading [level=5] [ref=e129]: The Winning Life rev. ed.
                  - generic [ref=e131]: $2.95
            - listitem [ref=e132]:
              - link [ref=e133] [cursor=pointer]:
                - /url: /for-our-wonderful-new-members/5657262575.p
                - img [ref=e136]
                - generic [ref=e137]:
                  - heading [level=5] [ref=e138]: For Our Wonderful New Members
                  - generic [ref=e140]: $6.95
            - listitem [ref=e141]:
              - link [ref=e142] [cursor=pointer]:
                - /url: /champions-of-hope/5657270823.p
                - img [ref=e145]
                - generic [ref=e146]:
                  - heading [level=5] [ref=e147]: Champions of Hope
                  - generic [ref=e149]: $6.95
      - generic [ref=e152]:
        - heading [level=1] [ref=e153]: Reviews
        - generic [ref=e157]:
          - generic [ref=e158]: "0"
          - generic [ref=e160]:
            - generic [ref=e161]: Ratings and reviews section. Average 0 of 5 stars
            - generic [ref=e162]:     
          - generic [ref=e163]: 0 reviews
        - generic [ref=e165]:
          - paragraph [ref=e166]: Please sign in to rate and review.
          - link [ref=e167] [cursor=pointer]:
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
                    - heading [level=2] [ref=e191]: Find a Store
                - listitem [ref=e192]:
                  - link [ref=e194] [cursor=pointer]:
                    - /url: /stores
                    - generic [ref=e195]: Store locator
            - listitem [ref=e196]:
              - list [ref=e197]:
                - listitem [ref=e198]:
                  - generic [ref=e200]:
                    - generic [ref=e201]: 
                    - heading [level=2] [ref=e202]: Customer Service
                - listitem [ref=e203]:
                  - link [ref=e205] [cursor=pointer]:
                    - /url: tel:1-800-626-1313
                    - generic [ref=e206]: 1-800-626-1313
            - listitem [ref=e207]:
              - list [ref=e208]:
                - listitem [ref=e209]:
                  - generic [ref=e211]:
                    - generic [ref=e212]: 
                    - heading [level=2] [ref=e213]: Need Help?
                - listitem [ref=e214]:
                  - link [ref=e216] [cursor=pointer]:
                    - /url: /faq
                    - generic [ref=e217]: FAQ
          - list [ref=e219]:
            - listitem [ref=e220]:
              - list [ref=e221]:
                - listitem [ref=e222]:
                  - heading [level=2] [ref=e225]: About
                - listitem [ref=e226]:
                  - link [ref=e228] [cursor=pointer]:
                    - /url: /our-story
                    - generic [ref=e229]: Our Story
            - listitem [ref=e230]:
              - list [ref=e231]:
                - listitem [ref=e232]:
                  - heading [level=2] [ref=e235]: Help
                - listitem [ref=e236]:
                  - link [ref=e238] [cursor=pointer]:
                    - /url: /returns
                    - generic [ref=e239]: Return Policy
                - listitem [ref=e240]:
                  - link [ref=e242] [cursor=pointer]:
                    - /url: /delivery-and-shipping-policies
                    - generic [ref=e243]: Shipping
                - listitem [ref=e244]:
                  - link [ref=e246] [cursor=pointer]:
                    - /url: /termsandconditions
                    - generic [ref=e247]: Terms and Conditions
                - listitem [ref=e248]:
                  - link [ref=e250] [cursor=pointer]:
                    - /url: /privacy-policy
                    - generic [ref=e251]: Privacy Policies
            - listitem [ref=e252]:
              - list [ref=e253]:
                - listitem [ref=e254]:
                  - heading [level=2] [ref=e257]: My SGI Bookstore
                - listitem [ref=e258]:
                  - link [ref=e260] [cursor=pointer]:
                    - /url: /myaccount
                    - generic [ref=e261]: My Account
                - listitem [ref=e262]:
                  - link [ref=e264] [cursor=pointer]:
                    - /url: /orderhistory
                    - generic [ref=e265]: Order Status
                - listitem [ref=e266]:
                  - link [ref=e268] [cursor=pointer]:
                    - /url: /wishlist
                    - generic [ref=e269]: Wishlist
            - listitem [ref=e270]:
              - list [ref=e271]:
                - listitem [ref=e272]:
                  - heading [level=2] [ref=e275]: Customer Service
                - listitem [ref=e276]:
                  - link [ref=e278] [cursor=pointer]:
                    - /url: /contact
                    - generic [ref=e279]: Contact Us
                - listitem [ref=e280]:
                  - link [ref=e282] [cursor=pointer]:
                    - /url: /faq
                    - generic [ref=e283]: FAQ
        - text:    
        - list [ref=e291]:
          - listitem [ref=e292]:
            - list [ref=e293]:
              - listitem [ref=e294]:
                - img [ref=e297]
          - listitem [ref=e298]:
            - list [ref=e299]:
              - listitem [ref=e300]:
                - generic [ref=e302]: © Soka Gakkai International-USA. 2023 All rights reserved.
          - listitem [ref=e303]:
            - list [ref=e304]:
              - listitem [ref=e305]:
                - link [ref=e307] [cursor=pointer]:
                  - /url: /termsandconditions
                  - generic [ref=e308]: Terms of Use
              - listitem [ref=e309]:
                - link [ref=e311] [cursor=pointer]:
                  - /url: /privacy-policy
                  - generic [ref=e312]: Privacy Policy
          - listitem [ref=e313]:
            - list [ref=e314]:
              - listitem [ref=e315]:
                - link [ref=e317] [cursor=pointer]:
                  - /url: https://www.facebook.com/sgiusa.info
                  - img [ref=e319]
              - listitem [ref=e320]:
                - link [ref=e322] [cursor=pointer]:
                  - /url: https://x.com/sgiusa
                  - img [ref=e324]
              - listitem [ref=e325]:
                - link [ref=e327] [cursor=pointer]:
                  - /url: https://www.instagram.com/sgiusa/?igshid=YmMyMTA2M2Y%3D
                  - img [ref=e329]
              - listitem [ref=e330]:
                - link [ref=e332] [cursor=pointer]:
                  - /url: https://www.youtube.com/user/SGIUSAmedia
                  - img [ref=e334]
        - link [ref=e335] [cursor=pointer]:
          - /url: "#"
          - text: 
  - generic [ref=e336]:
    - dialog [active]:
      - document [ref=e337]:
        - generic [ref=e338]:
          - generic [ref=e339]: Your shopping cart
          - generic [ref=e340]: 0 items
          - button "Close" [ref=e341]: 
        - generic [ref=e343]:
          - generic [ref=e344]: "Subtotal: $15.95"
          - paragraph [ref=e345]: Not including tax and shipping
          - link "Checkout" [ref=e346] [cursor=pointer]:
            - /url: https://sgiusaecommuat.dynamics365commerce.ms/_msdyn365/signin?ru=https://sgiusaecommuat.dynamics365commerce.ms/checkout
          - link "View shopping cart (1)" [ref=e347] [cursor=pointer]:
            - /url: /cart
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
  22 |         await this.page.waitForLoadState('networkidle');
  23 |         await expect(this.addtoCartPageLocators.guestCheckoutButton).toBeVisible({ timeout: 5000 });
  24 |         await this.addtoCartPageLocators.guestCheckoutButton.click();
  25 |         
  26 |         await this.page.waitForLoadState('networkidle');    
  27 | 
  28 |         
  29 |     }
  30 | 
  31 | 
  32 | }
```
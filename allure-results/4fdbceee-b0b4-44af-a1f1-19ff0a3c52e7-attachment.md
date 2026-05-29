# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: saucedemo.spec.js >> SauceDemo E2E Tests >> should complete the checkout process
- Location: tests\saucedemo.spec.js:42:5

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "THANK YOU FOR YOUR ORDER"
Received: "Thank you for your order!"
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]:
    - generic [ref=e5]:
      - generic [ref=e6]:
        - generic [ref=e7]:
          - button "Open Menu" [ref=e8] [cursor=pointer]
          - img "Open Menu" [ref=e9]
        - generic [ref=e11]: Swag Labs
      - generic [ref=e15]: "Checkout: Complete!"
    - generic [ref=e16]:
      - img "Pony Express" [ref=e17]
      - heading "Thank you for your order!" [level=2] [ref=e18]
      - generic [ref=e19]: Your order has been dispatched, and will arrive just as fast as the pony can get there!
      - button "Back Home" [ref=e20] [cursor=pointer]
  - contentinfo [ref=e21]:
    - list [ref=e22]:
      - listitem [ref=e23]:
        - link "Twitter" [ref=e24] [cursor=pointer]:
          - /url: https://twitter.com/saucelabs
      - listitem [ref=e25]:
        - link "Facebook" [ref=e26] [cursor=pointer]:
          - /url: https://www.facebook.com/saucelabs
      - listitem [ref=e27]:
        - link "LinkedIn" [ref=e28] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/sauce-labs/
    - generic [ref=e29]: © 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy
```

# Test source

```ts
  1  | const { test, expect } = require('@playwright/test');
  2  | const LoginPage = require('../pages/LoginPage');
  3  | const InventoryPage = require('../pages/InventoryPage');
  4  | const CartPage = require('../pages/CartPage');
  5  | const CheckoutPage = require('../pages/CheckoutPage');
  6  | const logger = require('../utils/logger');
  7  | 
  8  | test.describe('SauceDemo E2E Tests', () => {
  9  |     let page;
  10 |     let loginPage;
  11 |     let inventoryPage;
  12 |     let cartPage;
  13 |     let checkoutPage;
  14 | 
  15 |     test.beforeEach(async ({ browser }) => {
  16 |         page = await browser.newPage();
  17 |         loginPage = new LoginPage(page);
  18 |         inventoryPage = new InventoryPage(page);
  19 |         cartPage = new CartPage(page);
  20 |         checkoutPage = new CheckoutPage(page);
  21 |         await loginPage.navigate('https://www.saucedemo.com/');
  22 |         await loginPage.login('standard_user', 'secret_sauce');
  23 |     });
  24 | 
  25 |     test('should add a product to the cart', async () => {
  26 |         logger.info('Running test: should add a product to the cart');
  27 |         await inventoryPage.addProductToCart('Sauce Labs Backpack');
  28 |         await inventoryPage.goToCart();
  29 |         const productInCart = await page.waitForSelector(`//div[text()='Sauce Labs Backpack']`);
  30 |         expect(productInCart).toBeTruthy();
  31 |     });
  32 | 
  33 |     test('should remove a product from the cart', async () => {
  34 |         logger.info('Running test: should remove a product from the cart');
  35 |         await inventoryPage.addProductToCart('Sauce Labs Backpack');
  36 |         await inventoryPage.goToCart();
  37 |         await cartPage.removeProductFromCart('Sauce Labs Backpack');
  38 |         const productInCart = await page.$(`//div[text()='Sauce Labs Backpack']`);
  39 |         expect(productInCart).toBeFalsy();
  40 |     });
  41 | 
  42 |     test('should complete the checkout process', async () => {
  43 |         logger.info('Running test: should complete the checkout process');
  44 |         await inventoryPage.addProductToCart('Sauce Labs Backpack');
  45 |         await inventoryPage.goToCart();
  46 |         await cartPage.goToCheckout();
  47 |         await checkoutPage.fillCheckoutInformation('John', 'Doe', '12345');
  48 |         await checkoutPage.continueCheckout();
  49 |         await checkoutPage.finishCheckout();
  50 |         const thankYouText = await checkoutPage.getThankYouHeaderText();
> 51 |         expect(thankYouText).toBe('THANK YOU FOR YOUR ORDER');
     |                              ^ Error: expect(received).toBe(expected) // Object.is equality
  52 |     });
  53 | 
  54 |     test('should be able to login and logout', async () => {
  55 |         logger.info('Running test: should be able to login and logout');
  56 |         await page.click('#react-burger-menu-btn');
  57 |         await page.click('#logout_sidebar_link');
  58 |         const loginButton = await page.waitForSelector('#login-button');
  59 |         expect(loginButton).toBeTruthy();
  60 |     });
  61 | 
  62 |     test('should sort products by price (low to high)', async () => {
  63 |         logger.info('Running test: should sort products by price (low to high)');
  64 |         await page.selectOption('.product_sort_container', 'lohi');
  65 |         const prices = await page.$$eval('.inventory_item_price', items => items.map(item => parseFloat(item.innerText.replace('$', ''))));
  66 |         for (let i = 0; i < prices.length - 1; i++) {
  67 |             expect(prices[i]).toBeLessThanOrEqual(prices[i + 1]);
  68 |         }
  69 |     });
  70 | 
  71 |     test.afterEach(async () => {
  72 |         await page.close();
  73 |     });
  74 | });
  75 | 
```
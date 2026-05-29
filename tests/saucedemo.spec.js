const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const InventoryPage = require('../pages/InventoryPage');
const CartPage = require('../pages/CartPage');
const CheckoutPage = require('../pages/CheckoutPage');
const logger = require('../utils/logger');

test.describe('SauceDemo E2E Tests', () => {
    let page;
    let loginPage;
    let inventoryPage;
    let cartPage;
    let checkoutPage;

    test.beforeEach(async ({ browser }) => {
        page = await browser.newPage();
        loginPage = new LoginPage(page);
        inventoryPage = new InventoryPage(page);
        cartPage = new CartPage(page);
        checkoutPage = new CheckoutPage(page);
        await loginPage.navigate('https://www.saucedemo.com/');
        await loginPage.login('standard_user', 'secret_sauce');
    });

    test('should add a product to the cart', async () => {
        logger.info('Running test: should add a product to the cart');
        await inventoryPage.addProductToCart('Sauce Labs Backpack');
        await inventoryPage.goToCart();
        const productInCart = await page.waitForSelector(`//div[text()='Sauce Labs Backpack']`);
        expect(productInCart).toBeTruthy();
    });

    test('should remove a product from the cart', async () => {
        logger.info('Running test: should remove a product from the cart');
        await inventoryPage.addProductToCart('Sauce Labs Backpack');
        await inventoryPage.goToCart();
        await cartPage.removeProductFromCart('Sauce Labs Backpack');
        const productInCart = await page.$(`//div[text()='Sauce Labs Backpack']`);
        expect(productInCart).toBeFalsy();
    });

    test('should complete the checkout process', async () => {
        logger.info('Running test: should complete the checkout process');
        await inventoryPage.addProductToCart('Sauce Labs Backpack');
        await inventoryPage.goToCart();
        await cartPage.goToCheckout();
        await checkoutPage.fillCheckoutInformation('John', 'Doe', '12345');
        await checkoutPage.continueCheckout();
        await checkoutPage.finishCheckout();
        const thankYouText = await checkoutPage.getThankYouHeaderText();
        expect(thankYouText).toBe('Thank you for your order!');
    });

    test('should be able to login and logout', async () => {
        logger.info('Running test: should be able to login and logout');
        await page.click('#react-burger-menu-btn');
        await page.click('#logout_sidebar_link');
        const loginButton = await page.waitForSelector('#login-button');
        expect(loginButton).toBeTruthy();
    });

    test('should sort products by price (low to high)', async () => {
        logger.info('Running test: should sort products by price (low to high)');
        await page.selectOption('.product_sort_container', 'lohi');
        const prices = await page.$$eval('.inventory_item_price', items => items.map(item => parseFloat(item.innerText.replace('$', ''))));
        for (let i = 0; i < prices.length - 1; i++) {
            expect(prices[i]).toBeLessThanOrEqual(prices[i + 1]);
        }
    });

    test.afterEach(async () => {
        await page.close();
    });
});

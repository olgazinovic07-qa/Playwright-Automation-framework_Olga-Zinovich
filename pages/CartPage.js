const BasePage = require('./BasePage');
const logger = require('../utils/logger');

class CartPage extends BasePage {
    constructor(page) {
        super(page);
        this.checkoutButton = '#checkout';
    }

    /**
     * Removes a product from the cart by its name.
     * @param {string} productName - The name of the product to remove.
     */
    async removeProductFromCart(productName) {
        logger.info(`Removing product "${productName}" from cart`);
        await this.click(`//div[text()='${productName}']/ancestor::div[@class='cart_item']//button`);
    }

    /**
     * Navigates to the checkout page.
     */
    async goToCheckout() {
        logger.info('Navigating to the checkout page');
        await this.click(this.checkoutButton);
    }
}

module.exports = CartPage;

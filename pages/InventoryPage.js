const BasePage = require('./BasePage');
const logger = require('../utils/logger');

class InventoryPage extends BasePage {
    constructor(page) {
        super(page);
        this.shoppingCartLink = '.shopping_cart_link';
    }

    /**
     * Adds a product to the cart by its name.
     * @param {string} productName - The name of the product to add.
     */
    async addProductToCart(productName) {
        logger.info(`Adding product "${productName}" to cart`);
        await this.click(`//div[text()='${productName}']/ancestor::div[@class='inventory_item']//button`);
    }

    /**
     * Navigates to the shopping cart.
     */
    async goToCart() {
        logger.info('Navigating to the shopping cart');
        await this.click(this.shoppingCartLink);
    }
}

module.exports = InventoryPage;

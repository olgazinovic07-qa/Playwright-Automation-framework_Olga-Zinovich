const BasePage = require('./BasePage');
const logger = require('../utils/logger');

class CheckoutPage extends BasePage {
    constructor(page) {
        super(page);
        this.firstNameInput = '#first-name';
        this.lastNameInput = '#last-name';
        this.postalCodeInput = '#postal-code';
        this.continueButton = '#continue';
        this.finishButton = '#finish';
        this.thankYouHeader = '.complete-header';
    }

    /**
     * Fills the checkout form with the given information.
     * @param {string} firstName - The first name to use.
     * @param {string} lastName - The last name to use.
     * @param {string} postalCode - The postal code to use.
     */
    async fillCheckoutInformation(firstName, lastName, postalCode) {
        logger.info(`Filling checkout information`);
        await this.fill(this.firstNameInput, firstName);
        await this.fill(this.lastNameInput, lastName);
        await this.fill(this.postalCodeInput, postalCode);
    }

    /**
     * Continues to the next step of the checkout process.
     */
    async continueCheckout() {
        logger.info('Continuing checkout');
        await this.click(this.continueButton);
    }

    /**
     * Finishes the checkout process.
     */
    async finishCheckout() {
        logger.info('Finishing checkout');
        await this.click(this.finishButton);
    }

    /**
     * Gets the text of the thank you header.
     * @returns {Promise<string>} - The text of the thank you header.
     */
    async getThankYouHeaderText() {
        return await this.getText(this.thankYouHeader);
    }
}

module.exports = CheckoutPage;

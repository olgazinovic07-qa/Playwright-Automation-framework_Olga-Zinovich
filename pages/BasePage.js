const logger = require('../utils/logger');

class BasePage {
    constructor(page) {
        this.page = page;
    }

    /**
     * Navigates to a specified URL.
     * @param {string} url - The URL to navigate to.
     */
    async navigate(url) {
        logger.info(`Navigating to ${url}`);
        await this.page.goto(url);
    }

    /**
     * Clicks a specified element.
     * @param {string} selector - The selector of the element to click.
     */
    async click(selector) {
        logger.info(`Clicking on element ${selector}`);
        await this.page.click(selector);
    }

    /**
     * Fills a specified input field with the given text.
     * @param {string} selector - The selector of the input field.
     * @param {string} text - The text to fill the input with.
     */
    async fill(selector, text) {
        logger.info(`Filling input ${selector} with text "${text}"`);
        await this.page.fill(selector, text);
    }

    /**
     * Gets the text content of a specified element.
     * @param {string} selector - The selector of the element.
     * @returns {Promise<string>} - The text content of the element.
     */
    async getText(selector) {
        logger.info(`Getting text from element ${selector}`);
        return await this.page.textContent(selector);
    }
}

module.exports = BasePage;

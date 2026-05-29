const BasePage = require('./BasePage');
const logger = require('../utils/logger');

class LoginPage extends BasePage {
    constructor(page) {
        super(page);
        this.usernameInput = '#user-name';
        this.passwordInput = '#password';
        this.loginButton = '#login-button';
    }

    /**
     * Logs in a user with the given credentials.
     * @param {string} username - The username to use for login.
     * @param {string} password - The password to use for login.
     */
    async login(username, password) {
        logger.info(`Attempting to log in with username: ${username}`);
        await this.fill(this.usernameInput, username);
        await this.fill(this.passwordInput, password);
        await this.click(this.loginButton);
    }
}

module.exports = LoginPage;

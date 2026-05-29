# Playwright Automation Framework

This is a test automation framework using Playwright for E2E testing of the SauceDemo website.

## Project Structure

- `tests/`: Contains all the test files.
- `pages/`: Contains the Page Object classes for different pages of the application.
- `utils/`: Contains utility files like logger.
- `allure-results/`: Contains the results of the test run in Allure format.
- `allure-report/`: Contains the HTML report generated from the Allure results.
- `logs/`: Contains the log files of the test runs.

## Dependencies

- `@playwright/test`: The Playwright test runner.
- `allure-playwright`: For generating Allure reports.
- `winston`: For logging.

## How to run tests

1.  Install dependencies:
    ```bash
    npm install
    ```
2.  Run tests:
    ```bash
    npm test
    ```

## How to see the report

1.  Generate the report:
    ```bash
    allure generate allure-results --clean
    ```
2.  Open the report:
    ```bash
    npm run report
    ```

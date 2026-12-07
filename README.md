# SauceDemo E2E Testing

## Project Description

This project contains an automated End-to-End (E2E) test for the SauceDemo web application, verifying the complete product purchase flow.

## Technologies

- Cypress 16.5.0
- JavaScript
- Node.js
- npm

## Test Scenario

The test verifies the complete product purchase flow:

1. Log in with valid credentials.
2. Add Sauce Labs Backpack to the shopping cart.
3. Verify the product name and quantity in the cart.
4. Start the checkout process.
5. Enter customer information.
6. Verify the order overview.
7. Complete the purchase.
8. Verify the successful order confirmation message.

## Installation

```bash
npm ci
```

## Running the Test

To open the Cypress Test Runner:

```bash
npx cypress open
```

Select E2E Testing, choose Chrome and open `purchase.cy.js`.

To run the test in headless mode:

```bash
npx cypress run --browser chrome
```

## Test Files

- `cypress/e2e/purchase.cy.js` – E2E purchase test.
- `cypress/fixtures/user.json` – Test data.

## Test Result

- Passed: 1
- Failed: 0
- Status: PASSED
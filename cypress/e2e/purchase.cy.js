
describe('SauceDemo - End-to-End Purchase Test', () => {

    beforeEach(() => {
        cy.visit('https://www.saucedemo.com/');
    });

    it('Verify that a user can successfully purchase a product', () => {

        cy.fixture('user').then((user) => {

            // 1. Log in with valid credentials
            cy.get('[data-test="username"]').type(user.username);
            cy.get('[data-test="password"]').type(user.password);
            cy.get('[data-test="login-button"]').click();

            cy.url().should('include', '/inventory.html');

            // 2. Add a product to the shopping cart
            cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();

            cy.get('[data-test="shopping-cart-badge"]')
                .should('have.text', '1');

            // 3. Open the cart and verify the product
            cy.get('[data-test="shopping-cart-link"]').click();

            cy.url().should('include', '/cart.html');

            cy.get('[data-test="inventory-item-name"]')
                .should('have.text', 'Sauce Labs Backpack');

            cy.get('[data-test="item-quantity"]')
                .should('have.text', '1');

            // 4. Start the checkout process
            cy.get('[data-test="checkout"]').click();

            cy.url().should('include', '/checkout-step-one.html');

            // 5. Enter customer information
            cy.get('[data-test="firstName"]').type(user.firstName);
            cy.get('[data-test="lastName"]').type(user.lastName);
            cy.get('[data-test="postalCode"]').type(user.postalCode);
            cy.get('[data-test="continue"]').click();

            // 6. Verify the order overview
            cy.url().should('include', '/checkout-step-two.html');

            cy.get('[data-test="inventory-item-name"]')
                .should('have.text', 'Sauce Labs Backpack');

            // 7. Complete the purchase
            cy.get('[data-test="finish"]').click();

            // 8. Verify successful order confirmation
            cy.url().should('include', '/checkout-complete.html');

            cy.get('[data-test="complete-header"]')
                .should('be.visible')
                .and('have.text', 'Thank you for your order!');
        });
    });
});

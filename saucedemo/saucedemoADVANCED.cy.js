describe('SauceDemo Checkout Flow', () => {
  it('logs in, adds item to cart, and completes checkout successfully', () => {
    cy.log('Visiting the SauceDemo login page');
    cy.visit('https://www.saucedemo.com/');

    // Login
    cy.log('Entering valid username and password');
    cy.get('[data-test="username"]').type("standard_user");
    cy.get('[data-test="password"]').type("secret_sauce{enter}");

    cy.log('Verifying successful login and redirection to inventory page');
    cy.url().should('include', '/inventory.html');
    cy.get('.title').should('contain.text', 'Products');

    // Scroll
    cy.log('Scrolling down to view more products');
    cy.scrollTo(0, 500);

    // Add to Cart
    cy.log('Adding Sauce Labs Bolt T-Shirt to cart');
    cy.get('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]').click();

    cy.log('Verifying cart badge count');
    cy.get('.shopping_cart_badge').should('have.text', '1');

    cy.log('Scrolling back to top of the page');
    cy.scrollTo('top');

    // Go to Cart
    cy.log('Navigating to shopping cart');
    cy.get('[data-test="shopping-cart-link"]').click();

    cy.log('Verifying item is present in the cart');
    cy.url().should('include', '/cart.html');
    cy.get('.cart_item').should('have.length', 1);
    cy.get('.inventory_item_name').should('contain.text', 'Sauce Labs Bolt T-Shirt');

    // Checkout Step One
    cy.log('Clicking Checkout button');
    cy.get('[data-test="checkout"]').click();

    cy.log('Filling in customer information');
    cy.url().should('include', '/checkout-step-one.html');
    cy.get('[data-test="firstName"]').type("standard");
    cy.get('[data-test="lastName"]').type("user");
    cy.get('[data-test="postalCode"]').type("12345");
    cy.get('[data-test="continue"]').click();

    // Checkout Step Two
    cy.log('Reviewing order summary');
    cy.url().should('include', '/checkout-step-two.html');
    cy.get('.summary_total_label').should('exist');
    cy.scrollTo('bottom');

    // Finish Order
    cy.log('Finishing the order');
    cy.get('[data-test="finish"]').click();

    cy.log('Verifying thank you message is displayed');
    cy.get('.complete-header').should('contain.text', 'Thank you for your order!');

    // Back to Products
    cy.log('Returning to inventory page');
    cy.get('[data-test="back-to-products"]').click();

    cy.log('Verifying return to inventory page');
    cy.url().should('include', '/inventory.html');
    cy.get('.title').should('contain.text', 'Products');

    cy.log('Test completed successfully ✅');
  });
});

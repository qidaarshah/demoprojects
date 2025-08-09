describe('template spec', () => {
  it('passes', () => {
    cy.visit('https://www.saucedemo.com/')
    //login
    cy.get('[data-test="username"]').type("standard_user");
    cy.get('[data-test="password"]').type("secret_sauce{enter}")

    //scroll
    cy.scrollTo(0, 500);

    //addtocart
    cy.get('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]').click();
    cy.scrollTo('top');      

    //cart
    cy.get('[data-test="shopping-cart-link"]').click();

    //checkout
    cy.get('[data-test="checkout"]').click();

    cy.get('[data-test="firstName"]').type("standard");
    cy.get('[data-test="lastName"]').type("user");
    cy.get('[data-test="postalCode"]').type("12345");
    cy.get('[data-test="continue"]').click();
    cy.scrollTo('bottom'); 

    //finish
    cy.get('[data-test="finish"]').click();
    cy.get('[data-test="back-to-products"]').click();

  })

})
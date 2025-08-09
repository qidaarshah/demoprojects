describe('Login Functionality', () => {
  it('Does Basic Auth with inline credentials', () => {
    cy.log('Visiting site with basic authentication');

    cy.visit('https://admin:admin@the-internet.herokuapp.com/basic_auth');

    cy.contains('Congratulations', { matchCase: false }).should('be.visible');
 

    });
});

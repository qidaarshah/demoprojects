// checkboxes.cy.js

describe('Checkboxes Page Tests', () => {
    const CHECKBOXES_URL = 'https://the-internet.herokuapp.com/checkboxes';

    beforeEach(() => {
        cy.log('Navigating to Checkboxes Page.');
        cy.visit(CHECKBOXES_URL);
        cy.url().should('eq', CHECKBOXES_URL);
    });

    it('should verify page heading, initial checkbox states, and toggle them', () => {
        cy.log('Verifying page heading.');
        cy.get('h3')
            .should('be.visible')
            .and('have.text', 'Checkboxes');
        cy.log('Page heading verified.');

        cy.log('Verifying initial states and toggling checkboxes.');

        // Get all checkboxes
        cy.get('input[type="checkbox"]').as('checkboxes'); // Alias the checkboxes for reuse

        // Verify initial state of checkbox 1 and toggle it
        cy.get('@checkboxes').eq(0)
            .should('not.be.checked') // Initially unchecked
            .click() // Click to check
            .should('be.checked') // Now checked
            .click() // Click to uncheck
            .should('not.be.checked'); // Now unchecked
        cy.log('Checkbox 1 initial state verified and toggled.');


        // Verify initial state of checkbox 2 and toggle it
        cy.get('@checkboxes').eq(1)
            .should('be.checked') // Initially checked
            .click() // Click to uncheck
            .should('not.be.checked') // Now unchecked
            .click() // Click to check
            .should('be.checked'); // Now checked
        cy.log('Checkbox 2 initial state verified and toggled.');
    });
});

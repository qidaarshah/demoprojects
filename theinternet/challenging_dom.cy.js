// challenging_dom.cy.js

describe('Challenging DOM Page Tests', () => {
    // Define the URL for the Challenging DOM page
    const CHALLENGING_DOM_URL = 'https://the-internet.herokuapp.com/challenging_dom';

    // This block runs before each individual test ('it' block)
    beforeEach(() => {
        cy.log('--- Starting new test run: Navigating to Challenging DOM Page ---');
        // Visit the Challenging DOM page
        cy.visit(CHALLENGING_DOM_URL);
        // Assert that the URL matches the expected page
        cy.url().should('eq', CHALLENGING_DOM_URL);
        cy.log(`Successfully navigated to: ${CHALLENGING_DOM_URL}`);
    });

    // Test case 1: Verify the main heading of the page
    it('should display the correct heading', () => {
        cy.log('Test Step: Verifying the main page heading.');
        // Get the h3 element which contains the page title
        cy.get('h3')
            .should('be.visible') // Assert that the heading is visible
            .and('have.text', 'Challenging DOM') // Assert that the heading text is correct
            .then(($heading) => {
                cy.log(`Heading found and verified: "${$heading.text()}"`);
            });
    });

    // Test case 2: Click each of the three dynamic "buttons" (which are actually anchor tags)
    // These elements have dynamic IDs and potentially dynamic text. We must re-query them
    // after each click because the page re-renders, detaching previous elements.
    it('should click all dynamic "buttons" (anchor tags) sequentially', () => {
        cy.log('Test Step: Attempting to click the dynamic "buttons" (anchor tags) sequentially.');

        // Click the first button (index 0)
        cy.get('a.button')
            .eq(0) // Select the first button
            .should('be.visible')
            .click()
            .then(($button) => {
                cy.log(`Clicked first "button" with text: "${$button.text()}"`);
            });

        // Click the second button (index 1) - Re-query to get a fresh element reference
        cy.get('a.button')
            .eq(1) // Select the second button
            .should('be.visible')
            .click()
            .then(($button) => {
                cy.log(`Clicked second "button" with text: "${$button.text()}"`);
            });

        // Click the third button (index 2) - Re-query to get a fresh element reference
        cy.get('a.button')
            .eq(2) // Select the third button
            .should('be.visible')
            .click()
            .then(($button) => {
                cy.log(`Clicked third "button" with text: "${$button.text()}"`);
            });

        cy.log('All dynamic "buttons" clicked sequentially.');
    });

    // Test case 3: Verify the headers of the table
    it('should verify the table headers', () => {
        cy.log('Test Step: Verifying the table column headers.');
        // Get all table header elements (<th>)
        cy.get('table thead th')
            .should('have.length', 7) // Assert there are 7 headers (Lorem, Ipsum, ..., Action)
            .each(($th, index) => {
                const expectedHeaders = ['Lorem', 'Ipsum', 'Dolor', 'Sit', 'Amet', 'Diceret', 'Action'];
                // Assert that each header's text matches the expected value
                expect($th.text()).to.equal(expectedHeaders[index]);
                cy.log(`Header ${index + 1} verified: "${$th.text()}"`);
            });
        cy.log('Table headers verified.');
    });

    // Test case 4: Interact with specific 'edit' and 'delete' links within the table
    // Since table content (e.g., "Lorem0") is dynamic, we'll target the first available 'edit'/'delete' link.
    it('should interact with the first "edit" and "delete" links in the table', () => {
        cy.log('Test Step: Interacting with the first available "edit" and "delete" links in the table.');

        // Click the first 'edit' link found in the table
        cy.log('Attempting to click the first "edit" link.');
        cy.get('table tbody tr a') // Get all links within the table body rows
            .contains('edit') // Filter for links containing 'edit' text
            .first() // Select the first one
            .should('be.visible')
            .click()
            .then(() => {
                cy.log('Clicked the first "edit" link successfully.');
                // Add assertions here if clicking 'edit' has a visible effect (e.g., input fields appear)
            });

        // Click the first 'delete' link found in the table
        cy.log('Attempting to click the first "delete" link.');
        cy.get('table tbody tr a') // Get all links within the table body rows
            .contains('delete') // Filter for links containing 'delete' text
            .first() // Select the first one
            .should('be.visible')
            .click()
            .then(() => {
                cy.log('Clicked the first "delete" link successfully.');
                // Add assertions here if clicking 'delete' has a visible effect (e.g., row disappears)
            });

        cy.log('Table link interactions completed.');
    });

    // Test case 5: Verify the presence and basic properties of the canvas element
    // Reading text from a canvas is very complex and generally requires specialized libraries
    // or image processing, which is outside the scope of typical Cypress functional testing.
    it('should verify the presence of the canvas element', () => {
        cy.log('Test Step: Verifying the presence of the canvas element.');
        cy.get('canvas')
            .should('be.visible') // Assert that the canvas element is visible
            .then(($canvas) => {
                cy.log(`Canvas element found and is visible. Dimensions: ${$canvas.width()}x${$canvas.height()}`);
                cy.log('Note: Reading dynamic text directly from a canvas element is not straightforward with standard Cypress commands.');
            });
    });

    // Test case 6: Verify the footer link
    it('should check for the "Powered by Elemental Selenium" link', () => {
        cy.log('Test Step: Verifying the "Powered by Elemental Selenium" footer link.');
        // Get the footer link element by its parent div and then the anchor tag
        cy.get('div.large-4.columns.large-centered a')
            .should('be.visible') // Assert the link is visible
            .and('have.text', 'Elemental Selenium') // Assert the link text is correct
            .and('have.attr', 'href', 'http://elementalselenium.com/') // Assert the link's href attribute
            .then(($link) => {
                cy.log(`Footer link found and verified: "${$link.text()}" with href: "${$link.attr('href')}"`);
            });
        cy.log('--- Test finished ---');
    });
});

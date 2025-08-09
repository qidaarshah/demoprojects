describe('Broken Images Page Tests', () => {
    // Before each test, visit the page
    beforeEach(() => {
        cy.log('--- Starting new test: Visiting Broken Images Page ---');
        cy.visit('https://the-internet.herokuapp.com/broken_images');
        cy.url().should('include', '/broken_images'); // Verify URL after visit
        cy.log('Successfully navigated to Broken Images page.');
    });

    it('should display the correct heading', () => {
        cy.log('Test: Verifying page heading.');
        // Verify that the page heading is visible and contains the expected text
        cy.get('h3')
            .should('be.visible')
            .and('have.text', 'Broken Images')
            .then(($heading) => {
                cy.log(`Heading found: "${$heading.text()}" - Assertion passed.`);
            });
    });

    it('should check specific images for their broken or loaded state', () => {
        cy.log('Test: Checking individual image states (broken or loaded).');
        // Get all image elements on the page
        cy.get('img').then(($imgs) => {
            const totalImages = $imgs.length;
            cy.log(`Total images found on page: ${totalImages}`);

            // Iterate through each image and log its naturalWidth for debugging
            $imgs.each((index, img) => {
                const imageIndex = index + 1;
                cy.log(`Processing Image ${imageIndex}: src="${img.src}", naturalWidth: ${img.naturalWidth}`);

                // Assertions based on the latest observations of image states:
                // Image 1: Expected to be loaded (naturalWidth > 0)
                if (imageIndex === 1 && totalImages >= 1) {
                    expect(img.naturalWidth, `Image ${imageIndex} "${img.src}" should not be broken`).to.be.greaterThan(0);
                    cy.log(`Assertion Passed: Image ${imageIndex} is loaded (naturalWidth: ${img.naturalWidth}).`);
                }
                // Image 2: Expected to be broken (naturalWidth === 0)
                else if (imageIndex === 2 && totalImages >= 2) {
                    expect(img.naturalWidth, `Image ${imageIndex} "${img.src}" should be broken`).to.equal(0);
                    cy.log(`Assertion Passed: Image ${imageIndex} is broken (naturalWidth: ${img.naturalWidth}).`);
                }
                // Image 3: Expected to be broken (naturalWidth === 0)
                else if (imageIndex === 3 && totalImages >= 3) {
                    expect(img.naturalWidth, `Image ${imageIndex} "${img.src}" should be broken`).to.equal(0);
                    cy.log(`Assertion Passed: Image ${imageIndex} is broken (naturalWidth: ${img.naturalWidth}).`);
                }
                // Image 4: Expected to be loaded (naturalWidth > 0)
                else if (imageIndex === 4 && totalImages >= 4) {
                    expect(img.naturalWidth, `Image ${imageIndex} "${img.src}" should not be broken`).to.be.greaterThan(0);
                    cy.log(`Assertion Passed: Image ${imageIndex} is loaded (naturalWidth: ${img.naturalWidth}).`);
                }
                // Handle cases where more images might appear or for general debugging
                else {
                    cy.log(`No specific assertion for Image ${imageIndex}. NaturalWidth: ${img.naturalWidth}`);
                }
            });
            cy.log('Finished checking all images.');
        });
    });

    it('should verify the number of images on the page', () => {
        cy.log('Test: Verifying total number of images.');
        cy.get('img').then(($imgs) => {
            const actualImageCount = $imgs.length;
            cy.log(`Actual number of images found for assertion: ${actualImageCount}`);
            // This assertion expects 4 images based on previous successful runs.
            expect(actualImageCount).to.equal(4);
            cy.log(`Assertion Passed: Expected 4 images, found ${actualImageCount}.`);
        });
    });

    it('should check for the "Powered by Elemental Selenium" link', () => {
        cy.log('Test: Verifying footer link.');
        // Verify the presence and text of the footer link
        cy.get('div.large-4.columns.large-centered a')
            .should('be.visible')
            .and('have.text', 'Elemental Selenium')
            .and('have.attr', 'href', 'http://elementalselenium.com/')
            .then(($link) => {
                cy.log(`Footer link found: "${$link.text()}" with href: "${$link.attr('href')}" - Assertion passed.`);
            });
        cy.log('--- Test finished ---');
    });
});

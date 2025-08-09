describe('A/B Testing Page', () => {
  it('should display either Variation 1 or Control', () => {
    // Step 1: Visit the main page
    cy.visit('https://the-internet.herokuapp.com/')

    // Step 2: Click on "A/B Testing" link
    cy.contains('A/B Testing').click()

    // Step 3: Check which variation is loaded
    cy.get('h3').then(($el) => {
      const heading = $el.text().trim()
      cy.log('Detected heading: ' + heading)

      if (heading === 'A/B Test Variation 1') {
        cy.log('Running test for Variation 1')
        cy.contains('Also known as split testing.').should('be.visible')
      } else if (heading === 'A/B Test Control') {
        cy.log('Running test for Control version')
        cy.contains('Also known as split testing.').should('be.visible')
      } else {
        throw new Error('Unexpected variant')
      }
    })
  })
})

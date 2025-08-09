describe('Add/Remove Elements', () => {
  it('should add and remove elements correctly', () => {
    // Step 1: Visit the homepage
    cy.visit('https://the-internet.herokuapp.com/')
    cy.log('Visited homepage successfully')

    // Step 2: Navigate to the Add/Remove Elements page
    cy.get('ul > :nth-child(2) > a').click()
    cy.url().should('include', '/add_remove_elements/')
    cy.log('Navigated to Add/Remove Elements page')

    // Step 3: Click "Add Element" button
    cy.contains('Add Element').click()
    cy.log('Clicked Add Element button')

    // Step 4: Assert Delete button appears
    cy.log('Asserting that Delete button appears after adding')
    cy.contains('Delete').should('be.visible')

    // Step 5: Click "Delete" button
    cy.contains('Delete').click()
    cy.log('Clicked Delete button')

    // Step 6: Assert Delete button is removed
    cy.log('Asserting that Delete button is removed after clicking it')
    cy.contains('Delete').should('not.exist')
  })
})

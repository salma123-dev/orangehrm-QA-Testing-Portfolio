describe('OrangeHRM - Admin User Management', () => {

  let users

  before(() => {
    cy.fixture('users').then((data) => {
      users = data
    })
  })

  beforeEach(() => {
    cy.visit('/')

    cy.login(
      users.validUser.username,
      users.validUser.password
    )

    cy.url().should('include', '/dashboard/index')

    cy.contains('Dashboard')
      .should('be.visible')
  })

  it('TC-020 - Search by existing username', () => {

    // Navigate to Admin
    cy.contains('Admin')
      .should('be.visible')
      .click()

    // Enter username
    cy.contains('.oxd-input-group', 'Username')
      .find('input')
      .type('Admin')

    // Search
    cy.get('button[type="submit"]')
      .contains('Search')
      .click()

    // Verify search result
    cy.get('.oxd-table-card')
      .should('be.visible')
      .and('contain', 'Admin')
  })
  it('TC-021 - Search by nonexisting username', () => {

    // Navigate to Admin
    cy.contains('Admin')
      .should('be.visible')
      .click()

    // Enter username
    cy.contains('.oxd-input-group', 'Username')
      .find('input')
      .type('salma11111')

    // Search
    cy.get('button[type="submit"]')
      .contains('Search')
      .click()

    cy.contains('No Records Found')
    .should('be.visible')
  })
  it('TC-022 - Search by User Role', () => {

  // Aller dans Admin
  cy.contains('Admin')
    .should('be.visible')
    .click()

  // Ouvrir le dropdown User Role
  cy.contains('.oxd-input-group', 'User Role')
    .find('.oxd-select-text')
    .click()

  // Sélectionner Admin
  cy.get('.oxd-select-dropdown')
    .contains('Admin')
    .click()

  // Cliquer sur Search
  cy.get('button[type="submit"]')
    .contains('Search')
    .click()

  // Vérifier qu'il y a des résultats
  cy.get('.oxd-table-card')
    .should('have.length.greaterThan', 0)

})
it('TC-023 - Search by Status', () => {

  // Aller dans Admin
  cy.contains('Admin')
    .should('be.visible')
    .click()

  // Ouvrir le dropdown Status
  cy.contains('.oxd-input-group', 'Status')
    .find('.oxd-select-text')
    .click()

  // Sélectionner Enabled
  cy.get('.oxd-select-dropdown')
    .contains('Enabled')
    .click()

  // Lancer la recherche
  cy.get('button[type="submit"]')
    .contains('Search')
    .click()

  // Vérifier qu'au moins un résultat est retourné
  cy.get('.oxd-table-card')
    .should('have.length.greaterThan', 0)
})



})
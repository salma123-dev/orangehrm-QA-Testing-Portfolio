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

  it('TC-027 - Create user with valid data', () => {

  const username = `AutoUser${Date.now()}`
  const password = 'Test@12345'

  cy.contains('Admin').click()

  cy.contains('button', 'Add')
    .should('be.visible')
    .click()

  // User Role
  cy.contains('.oxd-input-group', 'User Role')
    .find('.oxd-select-text')
    .click()

  cy.get('.oxd-select-dropdown')
    .contains('ESS')
    .click()

  // Employee Name
  cy.contains('.oxd-input-group', 'Employee Name')
    .find('input')
    .type('manda')

  cy.get('.oxd-autocomplete-option')
    .should('be.visible')
    .first()
    .click()

  // Status
  cy.contains('.oxd-input-group', 'Status')
    .find('.oxd-select-text')
    .click()

  cy.get('.oxd-select-dropdown')
    .contains('Enabled')
    .click()

  // Username
  cy.contains('.oxd-input-group', 'Username')
    .find('input')
    .type(username)

  // Password
  cy.contains('.oxd-input-group', 'Password')
    .find('input')
    .type(password)

  // Confirm Password
  cy.contains('.oxd-input-group', 'Confirm Password')
    .find('input')
    .type(password)

  // Intercepter la création
  cy.intercept('POST', '**/api/v2/admin/users')
    .as('createUser')

  // Save
  cy.get('button[type="submit"]')
    .should('be.enabled')
    .click()

  // Vérifier que la création a réussi côté API
  cy.wait('@createUser')
    .its('response.statusCode')
    .should('be.oneOf', [200, 201])

  // Aller explicitement à System Users
  cy.visit('/web/index.php/admin/viewSystemUsers')

  cy.contains('System Users')
    .should('be.visible')

  // Rechercher l'utilisateur créé
  cy.contains('.oxd-input-group', 'Username')
    .find('input')
    .type(username)

  cy.get('button[type="submit"]')
    .contains('Search')
    .click()

  // Vérifier que l'utilisateur créé existe
  cy.get('.oxd-table-card')
    .should('have.length', 1)
    .and('contain', username)
})
})
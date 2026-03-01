describe('OrangeHRM - Logout', () => {

    let users
  
    before(() => {
    cy.fixture('users').then((data) => {
      users = data
    })
  })
  beforeEach(() => {
    cy.visit('/')
    cy.login(users.validUser.username, users.validUser.password)

    cy.url().should('include', '/dashboard/index')

    cy.contains('Dashboard').should('be.visible')
  })

  it('TC-014 - Verify Logout option is available', () => {

  cy.get('.oxd-userdropdown-tab')
    .should('be.visible')
    .click()

  cy.contains('Logout')
    .should('be.visible')
})
  it('TC-015 - Logout successfully', () => {
    cy.get('.oxd-userdropdown-tab')
      .should('be.visible')
      .click()
    cy.contains('Logout')
        .should('be.visible')
        .click()
    cy.url().should('include', '/auth/login')

    cy.contains('Login')
      .should('be.visible')
  
  })
it('TC-016 - Verify session termination after logout', () => {

  // Logout
  cy.get('.oxd-userdropdown-tab')
    .should('be.visible')
    .click()

  cy.contains('Logout')
    .click()

  // Vérifier le retour au Login
  cy.url()
    .should('include', '/auth/login')

  // Essayer d'accéder directement au Dashboard
  cy.visit('/web/index.php/dashboard/index')

  // L'utilisateur doit être redirigé vers Login
  cy.url()
    .should('include', '/auth/login')

  cy.get('[name="username"]')
    .should('be.visible')
})  
it('TC-017 - Use browser Back after logout', () => {

  // Logout
  cy.get('.oxd-userdropdown-tab')
    .should('be.visible')
    .click()

  cy.contains('Logout')
    .should('be.visible')
    .click()

  // Vérifier le logout
  cy.url()
    .should('include', '/auth/login')

  // Simuler le bouton Back du navigateur
  cy.go('back')

  // L'utilisateur ne doit pas retrouver une session active
  cy.url()
    .should('include', '/auth/login')

  cy.get('[name="username"]')
    .should('be.visible')
})


})

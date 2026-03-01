describe('OrangeHRM - Login', () => {

    let users
  
    before(() => {
    cy.fixture('users').then((data) => {
      users = data
    })
  })
  beforeEach(() => {
    cy.visit('/')
  })

  it('TC-001 - Verify required elements on the Login page ', () => {

    cy.get('[name="username"]').should('be.visible')
    cy.get('[name="password"]').should('be.visible')
    cy.get('button[type="submit"]').should('be.visible')
    cy.contains('Forgot your password?').should('be.visible')
  })
  it('TC-002 - Login with valid credentials', () => {

    cy.login(users.validUser.username, users.validUser.password)

    cy.url().should('include', '/dashboard/index')

    cy.contains('Dashboard').should('be.visible')
  })
  it('TC-003 - Login with invalid username', () => {

    cy.login(users.invalidUsername.username, users.invalidUsername.password)
    cy.contains('Invalid credentials')
      .should('be.visible')
  })
  it('TC-004 - Login with invalid password', () => {

    cy.login(users.invalidPassword.username, users.invalidPassword.password )
    cy.contains('Invalid credentials')
      .should('be.visible')
  })
  it('TC-005 - Login with empty username', () => {

    cy.login(users.emptyUsername.username, users.emptyUsername.password)
    cy.contains('Required')
      .should('be.visible')

  })
  it('TC-006 - Login with empty password', () => {

  
    cy.login(users.emptyPassword.username, users.emptyPassword.password)
    cy.contains('Required')
      .should('be.visible') 
  })
  it('TC-007 - Login with both fields empty', () => {

    cy.visit('https://opensource-demo.orangehrmlive.com/')
    
    cy.get('button[type="submit"]').click()
    cy.get('.oxd-input-field-error-message')
      .should('have.length', 2)
      .and('contain', 'Required')
    })


})

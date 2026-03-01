describe('OrangeHRM - Forgot Password', () => {

    
  beforeEach(() => {
    cy.visit('/')
  })
    it('TC-009 - Verify Forgot Password link is visible ', () => {
        cy.get('.orangehrm-login-forgot > .oxd-text').should('be.visible')
    })
    it('TC-010 - Open Reset Password page ', () => {
        cy.contains('Forgot your password?').click()
        cy.url().should('include', '/requestPasswordResetCode')

        cy.contains('Reset Password').should('be.visible')
    })
    it('TC-011 - Submit password reset with valid username', () => {

  cy.contains('Forgot your password?').click()

  cy.get('[name="username"]').type('salma')

  cy.get('button[type="submit"]').click()

  cy.contains('Reset Password link sent successfully')
    .should('be.visible')
})



        
it('TC-012 - Submit password reset with empty username', () => {

  cy.contains('Forgot your password?').click()

  cy.url().should('include', '/requestPasswordResetCode')

  cy.get('[name="username"]').should('have.value', '')

  cy.get('button[type="submit"]').click()
  cy.contains('Required')
    .should('be.visible')

})
 
it('TC-013 - Cancel password reset', () => {
    cy.contains('Forgot your password?').click()
    cy.url().should('include', '/requestPasswordResetCode')

    cy.get('button[type="button"]').click()
    cy.url().should('include', '/auth/login')
})


})

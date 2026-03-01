Cypress.Commands.add('login', (username, password) => {
  if (username) cy.get('[name="username"]').should('be.visible').type(username)
  if (password) cy.get('[name="password"]').should('be.visible').type(password)
  cy.get('button[type="submit"]').should('be.enabled').click()
})

Cypress.Commands.add('loginAsAdmin', () => {
  cy.fixture('users').then(({ validUser }) => {
    cy.session([validUser.username, validUser.password], () => {
      cy.visit('/web/index.php/auth/login')
      cy.login(validUser.username, validUser.password)
      cy.url().should('include', '/dashboard/index')
    }, { cacheAcrossSpecs: true })
  })
})

Cypress.Commands.add('visitAuthenticated', (path) => {
  cy.loginAsAdmin()
  cy.visit(path)
  cy.get('.oxd-layout').should('be.visible')
})

Cypress.Commands.add('fieldByLabel', (label) => {
  return cy.contains('.oxd-input-group', label).find('input')
})

Cypress.Commands.add('selectByLabel', (label, option) => {
  cy.contains('.oxd-input-group', label).find('.oxd-select-text').click()
  cy.get('.oxd-select-dropdown').contains('.oxd-select-option', option).click()
})

Cypress.Commands.add('submitForm', () => {
  cy.get('button[type="submit"]:visible').first().should('be.enabled').click()
})

Cypress.Commands.add('createEmployee', ({ firstName, lastName, employeeId }) => {
  cy.visit('/web/index.php/pim/addEmployee')
  cy.get('[name="firstName"]').type(firstName)
  cy.get('[name="lastName"]').type(lastName)
  cy.contains('.oxd-input-group', 'Employee Id').find('input').clear().type(employeeId)
  cy.intercept('POST', '**/api/v2/pim/employees').as('createEmployee')
  cy.submitForm()

  return cy.wait('@createEmployee').then(({ response }) => {
    expect(response.statusCode).to.be.oneOf([200, 201])
    return response.body.data.empNumber
  })
})

Cypress.Commands.add('deleteEmployee', (employeeNumber) => {
  if (!employeeNumber) return
  cy.request({
    method: 'DELETE',
    url: '/web/index.php/api/v2/pim/employees',
    body: { ids: [employeeNumber] },
    failOnStatusCode: false,
  })
})

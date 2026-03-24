describe('Sprint 2 - Employee Record Management', () => {
  let employeeNumber
  let employeeId

  beforeEach(() => {
    employeeId = `${Date.now()}`.slice(-7)
    cy.visitAuthenticated('/web/index.php/pim/viewEmployeeList')
    cy.createEmployee({ firstName: 'Nadia', lastName: 'Ben Salah', employeeId })
      .then((id) => { employeeNumber = id })
  })

  afterEach(() => {
    cy.deleteEmployee(employeeNumber)
    employeeNumber = undefined
  })

  it('TC-009 - Opens the correct employee profile and tabs', () => {
    cy.contains('h6', 'Nadia Ben Salah').should('be.visible')
    ;['Personal Details', 'Contact Details', 'Emergency Contacts', 'Job', 'Qualifications']
      .forEach((tab) => cy.contains('.orangehrm-tabs-item', tab).should('be.visible'))
  })

  it('TC-010 - Updates personal details', () => {
    cy.get('[name="middleName"]')
      .invoke('val', 'QA')
      .trigger('input')
    cy.intercept('PUT', `**/api/v2/pim/employees/${employeeNumber}/personal-details`).as('updateEmployee')
    cy.submitForm()
    cy.wait('@updateEmployee').its('response.statusCode').should('eq', 200)
    cy.contains('Successfully Updated').should('be.visible')
  })

  it('TC-011 - Validates required personal details', () => {
    cy.get('[name="firstName"]')
      .invoke('val', '')
      .trigger('input')
    cy.submitForm()
    cy.contains('.oxd-input-field-error-message', 'Required').should('be.visible')
  })

  it('TC-012 - Opens employee job details', () => {
    cy.contains('.orangehrm-tabs-item', 'Job').click()
    cy.url().should('include', `/pim/viewJobDetails/empNumber/${employeeNumber}`)
    cy.contains('h6', 'Job Details').should('be.visible')
    cy.contains('.oxd-input-group', 'Job Title').should('be.visible')
    cy.contains('.oxd-input-group', 'Sub Unit').should('be.visible')
  })

  it('TC-013 - Deletes the employee from the list', () => {
    cy.visit('/web/index.php/pim/viewEmployeeList')
    cy.fieldByLabel('Employee Id').type(employeeId)
    cy.submitForm()
    cy.get('.oxd-table-card').should('have.length', 1).find('.bi-trash').click()
    cy.contains('.orangehrm-modal-footer', 'Yes, Delete').find('button').last().click()
    cy.contains('Successfully Deleted').should('be.visible')
    employeeNumber = undefined
  })
})

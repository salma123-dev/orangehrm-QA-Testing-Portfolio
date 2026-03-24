describe('Sprint 2 - Add Employee', () => {
  let employeeNumber

  beforeEach(() => {
    cy.visitAuthenticated('/web/index.php/pim/addEmployee')
  })

  afterEach(() => {
    cy.deleteEmployee(employeeNumber)
    employeeNumber = undefined
  })

  it('TC-005 - Displays required employee fields', () => {
    cy.get('[name="firstName"]').should('be.visible')
    cy.get('[name="lastName"]').should('be.visible')
    cy.contains('.oxd-input-group', 'Employee Id').find('input').should('be.visible')
  })

  it('TC-006 - Rejects missing required names', () => {
    cy.submitForm()
    cy.get('.oxd-input-field-error-message')
      .should('have.length', 2)
      .each(($error) => expect($error.text()).to.eq('Required'))
  })

  it('TC-007 - Creates an employee with valid data', () => {
    const employeeId = `${Date.now()}`.slice(-7)

    cy.createEmployee({ firstName: 'Amine', lastName: 'Test', employeeId })
      .then((id) => {
        employeeNumber = id
        cy.url().should('include', `/pim/viewPersonalDetails/empNumber/${id}`)
        cy.contains('h6', 'Amine Test').should('be.visible')
        cy.contains('.oxd-input-group', 'Employee Id').find('input').should('have.value', employeeId)
      })
  })

  it('TC-008 - Rejects a duplicate employee ID', () => {
    const employeeId = `${Date.now()}`.slice(-7)

    cy.createEmployee({ firstName: 'Existing', lastName: 'Employee', employeeId })
      .then((id) => {
        employeeNumber = id
        cy.visit('/web/index.php/pim/addEmployee')
        cy.get('[name="firstName"]').type('Duplicate')
        cy.get('[name="lastName"]').type('Employee')
        cy.contains('.oxd-input-group', 'Employee Id').find('input').clear().type(employeeId)
        cy.submitForm()
        cy.contains('Employee Id already exists').should('be.visible')
      })
  })
})

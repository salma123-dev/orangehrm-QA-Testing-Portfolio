describe('Sprint 2 - Search Employees', () => {
  let employeeNumber

  beforeEach(() => {
    cy.visitAuthenticated('/web/index.php/pim/viewEmployeeList')
  })

  afterEach(() => {
    cy.deleteEmployee(employeeNumber)
    employeeNumber = undefined
  })

  it('TC-001 - Opens the Employee List', () => {
    cy.contains('h5', 'Employee Information').should('be.visible')
    cy.get('.oxd-table-header').should('be.visible')
    cy.contains('button', 'Add').should('be.visible')
  })

  it('TC-002 - Searches by an existing employee ID', () => {
    const employeeId = `${Date.now()}`.slice(-7)

    cy.createEmployee({ firstName: 'Nadia', lastName: 'Ben Salah', employeeId })
      .then((id) => {
        employeeNumber = id
        cy.visit('/web/index.php/pim/viewEmployeeList')
        cy.fieldByLabel('Employee Id').type(employeeId)
        cy.submitForm()
        cy.get('.oxd-table-card').should('have.length.at.least', 1)
        cy.get('.oxd-table-card').first().should('contain', employeeId)
      })
  })

  it('TC-003 - Handles a search without matching employees', () => {
    cy.fieldByLabel('Employee Id').type('9999999999')
    cy.submitForm()
    cy.contains('No Records Found').should('be.visible')
  })

  it('TC-004 - Resets employee filters', () => {
    cy.fieldByLabel('Employee Id').type('12345')
    cy.contains('button', 'Reset').click()
    cy.fieldByLabel('Employee Id').should('have.value', '')
  })
})

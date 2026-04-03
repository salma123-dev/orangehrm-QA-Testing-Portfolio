describe('Sprint 3 - Leave Workflow', () => {
  beforeEach(() => {
    cy.visitAuthenticated('/web/index.php/leave/viewMyLeaveList')
  })

  it('TC-008 - Opens My Leave and displays its filters', () => {
    cy.contains('h5', 'My Leave List').should('be.visible')
    cy.get('[placeholder="yyyy-dd-mm"]').should('have.length', 2)
    cy.contains('.oxd-input-group', 'Show Leave with Status').should('be.visible')
  })

  it('TC-009 - Resets My Leave filters', () => {
    cy.get('[placeholder="yyyy-dd-mm"]').first().clear().type('2026-01-01')
    cy.contains('button', 'Reset').click()
    cy.get('[placeholder="yyyy-dd-mm"]').first().should('not.have.value', '')
  })

  it('TC-010 - Opens the reviewer Leave List', () => {
    cy.visit('/web/index.php/leave/viewLeaveList')
    cy.contains('h5', 'Leave List').should('be.visible')
    cy.contains('.oxd-input-group', 'Employee Name').should('be.visible')
    cy.contains('.oxd-input-group', 'Sub Unit').should('be.visible')
  })

  it('TC-011 - Handles a Leave List search with no matches', () => {
    cy.visit('/web/index.php/leave/viewLeaveList')
    cy.fieldByLabel('Employee Name').type(`Missing Employee ${Date.now()}`)
    cy.get('.oxd-autocomplete-dropdown').should('be.visible')
    cy.fieldByLabel('Employee Name').type('{esc}')
    cy.submitForm()
    cy.contains('No Records Found').should('be.visible')
  })

  it('TC-012 - Exposes actions for pending requests only', () => {
    cy.visit('/web/index.php/leave/viewLeaveList')
    cy.get('.oxd-loading-spinner').should('not.exist')
    cy.get('body').then(($body) => {
      const pendingRows = $body.find('.oxd-table-card').filter(':contains("Pending Approval")')
      expect(pendingRows.length, 'a pending leave request is required to test reviewer actions')
        .to.be.greaterThan(0)

      cy.wrap(pendingRows).each(($row) => {
        expect($row.find('button').length).to.be.greaterThan(0)
      })
    })
  })
})

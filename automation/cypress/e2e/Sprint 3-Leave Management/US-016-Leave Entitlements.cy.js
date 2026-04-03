describe('Sprint 3 - Leave Entitlements', () => {
  beforeEach(() => {
    cy.visitAuthenticated('/web/index.php/leave/viewMyLeaveEntitlements')
    cy.get('.oxd-loading-spinner').should('not.exist')
  })

  it('TC-001 - Opens My Leave Entitlements', () => {
    cy.contains('h5', 'My Leave Entitlements').should('be.visible')
    cy.contains('.oxd-input-group', 'Leave Type').should('be.visible')
    cy.contains('.oxd-input-group', 'Leave Period').should('be.visible')
  })

  it('TC-002 - Displays entitlement records or an empty state', () => {
    cy.get('.orangehrm-container').should('be.visible')
    cy.get('.oxd-table-body').should('exist')
  })

  it('TC-003 - Filters entitlements by leave type', () => {
    cy.contains('.oxd-input-group', 'Leave Type').find('.oxd-select-text').click()
    cy.get('.oxd-select-option').then(($options) => {
      expect($options.length, 'a leave type is required to test this filter').to.be.greaterThan(1)
      cy.wrap($options.eq(1)).click()
    })
    cy.contains('.oxd-input-group', 'Leave Type').find('.oxd-select-text')
      .invoke('text')
      .then((leaveType) => {
        cy.submitForm()
        cy.get('.orangehrm-container').should('be.visible').then(($container) => {
          if ($container.find('.oxd-table-card').length) {
            cy.get('.oxd-table-card').each(($row) => {
              expect($row.text()).to.include(leaveType.trim())
            })
          } else {
            cy.contains('No Records Found').should('be.visible')
          }
        })
      })
  })
})

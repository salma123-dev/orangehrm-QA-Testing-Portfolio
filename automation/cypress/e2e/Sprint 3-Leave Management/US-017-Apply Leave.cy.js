const assertApplyLeaveAvailable = () => {
  return cy.get('body').then(($body) => {
    const noBalance = $body.text().includes('No Leave Types with Leave Balance')
    expect(noBalance, 'the account requires a leave balance to test Apply Leave').to.eq(false)
    expect($body.find('.oxd-select-text').length, 'the Apply Leave form is available').to.be.greaterThan(0)
  })
}

const availableLeaveTypes = () => {
  assertApplyLeaveAvailable()
  cy.get('.oxd-select-text').click()

  return cy.get('.oxd-select-option').then(($options) => {
    const options = [...$options].filter((option) => {
      const label = option.textContent.trim()
      return label && label !== '-- Select --'
    })

    expect(options, 'leave types with an available balance').not.to.be.empty
    return options
  })
}

describe('Sprint 3 - Apply Leave', () => {
  beforeEach(() => {
    cy.visitAuthenticated('/web/index.php/leave/applyLeave')
    cy.get('.oxd-loading-spinner').should('not.exist')
  })

  it('TC-004 - Opens the Apply Leave form', () => {
    assertApplyLeaveAvailable()
    cy.contains('h6', 'Apply Leave').should('be.visible')
    cy.get('.oxd-select-text').should('be.visible')
    cy.get('[placeholder="yyyy-dd-mm"]').should('have.length', 2)
  })

  it('TC-005 - Validates required leave fields', () => {
    availableLeaveTypes().then(() => {
      cy.get('body').type('{esc}')
    })
    cy.submitForm()
    cy.get('.oxd-input-field-error-message').should('have.length.at.least', 3)
  })

  it('TC-006 - Rejects an invalid date range', () => {
    availableLeaveTypes().then((options) => {
      cy.wrap(options[0]).click()
    })
    cy.get('[placeholder="yyyy-dd-mm"]').eq(0).clear().type('2026-20-08')
    cy.get('[placeholder="yyyy-dd-mm"]').eq(1).clear().type('2026-19-08')
    cy.submitForm()
    cy.get('.oxd-input-field-error-message').should('be.visible')
  })

  it('TC-007 - Shows the balance for a selected leave type', () => {
    availableLeaveTypes().then((options) => {
      cy.wrap(options[0]).click()
    })
    cy.get('.orangehrm-leave-balance-text').should(($balance) => {
      expect($balance.text()).to.match(/\d+(\.\d+)? Day\(s\)/)
    })
  })
})

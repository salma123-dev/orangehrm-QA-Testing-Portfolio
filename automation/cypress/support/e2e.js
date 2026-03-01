import './commands'

Cypress.on('uncaught:exception', (err) => {
  const knownApplicationErrors = [
    "Cannot read properties of undefined (reading 'response')",
    "Identifier 'btn' has already been declared",
  ]

  if (knownApplicationErrors.some((message) => err.message.includes(message))) {
    return false
  }
})

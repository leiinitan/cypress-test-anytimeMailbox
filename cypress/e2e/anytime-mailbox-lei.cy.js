const baseUrl = 'https://www.anytimemailbox.com/'
const loginUrl = 'https://www.anytimemailbox.com/login'

// this will prevent app-side exceptions from failing Cypress
Cypress.on('uncaught:exception', (err, runnable) => {
  return false
})

describe('Anytime Mailbox - Location Search and Login Tests', () => {

  it('TC01: Address or city search successfully returns a location', () => {
    cy.visit(baseUrl)
    cy.wait(5000)
    cy.get('#lookup').type('New York')
    cy.get('i.fa.fa-arrow-circle-right').closest('button, a').click()
    cy.wait(2000)

    cy.get('.theme-location-item')
        .should('contain.text', 'New York - Broadway')
        .and('contain.text', '42 Broadway')
  })

  it('TC02: Address or city search does NOT return a location', () => {
    cy.visit(baseUrl)
    cy.wait(3000)
    cy.get('#lookup').type('invalidCityTestLei')
    cy.get('i.fa.fa-arrow-circle-right').closest('button, a').click()
    cy.wait(2000)

    cy.get('#alterr')
        .should('be.visible')
        .and('contain.text', 'We are unable to locate the place you entered. Please try again.')
  })

    it('TC03: Login fails with invalid credentials', () => {
      cy.visit(loginUrl) 
      cy.get('input[name="f_uid"]').type('invalid@example.com')
      cy.get('input[name="f_pwd"]').type('wrongpassword')
      cy.get('button.btn-login-100').click()

    //As of today, there are no automation framework that can automate reCAPTCHA as far as I know. If Anytime Mailbox have other environments where we can remove reCAPTCHA then we can test this properly.  
      cy.get('.mtek-form-error')
        .should('be.visible')
        .and('contain.text', 'Please verify you are human')
    })
})

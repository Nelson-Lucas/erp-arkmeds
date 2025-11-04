/// <reference types="cypress" />

describe('CompanyForm - Cadastro de empresa', () => {
  beforeEach(() => {
    cy.intercept('POST', 'https://api.arkmeds.com/cnpj', {
      statusCode: 200,
      body: {
        razaosocial: 'Teste LTDA.',
        nomeFantasia: 'Teste Mock',
        logradouro: 'Rua Teste',
        numero: '3000',
        complemento: 'Sala 1',
        municipio: 'Fortaleza',
        uf: 'CE'
      }
    }).as('mockCNPJ')

    cy.visit('http://localhost:5173/new')

  })

  it('preenche o formulário e cadastra com sucesso', () => {
    cy.get('input').first().type('12345678000195') 
    cy.contains('Buscar CNPJ').click()
    cy.wait('@mockCNPJ')

    cy.get('input').eq(1).should('have.value', 'Teste LTDA.') 
    cy.get('input').eq(2).should('have.value', 'Teste Mock') 
    cy.get('input').eq(3).type('12345-678') 
    cy.get('input').eq(4).should('have.value', 'CE') 
    cy.get('input').eq(5).should('have.value', 'Fortaleza') 
    cy.get('input').eq(6).should('have.value', 'Rua Teste') 
    cy.get('input').eq(7).should('have.value', '3000') 
    cy.get('input').eq(8).should('have.value', 'Sala 1') 

    cy.contains('Cadastrar').click()
    cy.url().should('eq', 'http://localhost:5173/new')

  })
})

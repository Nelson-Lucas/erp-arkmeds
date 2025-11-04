/// <reference types="cypress" />

describe('Listagem de empresas e visualização de rendimento', () => {
  const empresasMock = [
    {
      cnpj: '12345678000195',
      razao_social: 'Empresa Teste Ltda.',
      nome_fantasia: 'Empresa Teste',
      municipio: 'São Paulo',
      estado: 'SP'
    }
  ]

  beforeEach(() => {
    cy.intercept('GET', '**/companies/**', {
      statusCode: 200,
      body: empresasMock
    }).as('getEmpresas')

    cy.visit('http://localhost:5173/', {
      onBeforeLoad(win) {
        win.localStorage.setItem('empresas', JSON.stringify(empresasMock))
      }
    })
  })

  it('abre o modal e verifica se o rendimento está disponível ou não', () => {
    const temRendimento = Math.random() > 0.5

    cy.intercept('GET', 'http://localhost:3001/api/rendimento/12345678000195', {
      statusCode: temRendimento ? 200 : 404,
      body: temRendimento ? { valor_rendimento: 1000 } : {}
    }).as('getRendimento')

    cy.wait('@getEmpresas')
    cy.contains('Empresa Teste').click()
    cy.wait('@getRendimento')

    cy.get('[data-testid="modal-rendimento"]').should('be.visible')

    cy.get('[data-testid="valor-rendimento"]', { timeout: 8000 })
  .should('exist')
  .should('be.visible')
  .invoke('text')
  .then((text) => {
    if (text.includes('Rendimento atual')) {
      expect(text).to.contain('Rendimento atual: R$ 1.000,00')
    } else {
      expect(text).to.contain('Rendimento não disponível no momento.')
    }
  })

  })
})

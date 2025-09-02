describe(' Pagina inicial', () => {
    it('deve exibir o teste o titulo corretamente', () => {
        cy.visit('http://localhost:3000/')
        cy.contains('Teste Cypress').should('be.visible')
    })
})
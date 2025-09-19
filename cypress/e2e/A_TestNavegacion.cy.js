
///browsing test///


describe('Buenas Practicas evaluacion cypress', () => {
    
    beforeEach(() => {
        cy.visit ('https://www.automationexercise.com/login')
          
    });

    it('Direciona para a pagina de Login', () => {
        cy.contains('.nav a', 'Login').click()

        cy.url().should('be.equal', 'https://www.automationexercise.com/login')
        
    });

    it('Verificação da  href', () => {
        cy.contains('.nav a','Login').should('have.attr','href','/login').and('not.have.attr','target')
    });
}); 
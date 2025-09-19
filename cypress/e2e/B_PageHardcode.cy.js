//Utilizacion Harcode//


import { ELEMENTS as el } from '../support/Pages/Registro/elementos'

describe('Pruebas de la Página Principal (hardcodeado)', () => {
    beforeEach(() => {
        cy.visit('https://www.automationexercise.com/')
    })

    it('Navega al Login desde la página principal', () => {
        cy.get(el.botonLoginRegistro).click()
        cy.url().should('include', '/login')
    })

    it('Navega a Productos desde la página principal', () => {
        cy.get(el.botonProductos).click()
        cy.url().should('include', '/products')
    })

    
    it('Verifica que el botón de logout existe (si el usuario está logueado)', () => {
        cy.get(el.botonLogout).should('exist')
    })
})

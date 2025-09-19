const el = require('./elementos').ELEMENTS
 
class Principal {
 
    clickLoginRegistro() {
        cy.get(el.botonLoginRegistro).click()

    }
      comprobarExisteBotonLogout() {
        cy.get(el.botonLogout).should('exist')
        cy.get(el.botonLogout).should('contain', 'Logout')
    }
        clickBotonProductos() {
        cy.get(el.botonProductos).click()
    }
}

 
export default new Principal()

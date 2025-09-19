const el = require('./elementos').ELEMENTS

class Productos {

   accederCategoriaMenJeans() {
        cy.get(el.categoriaMen).click()
        cy.get(el.categoriaJeans).click()
        cy.get(el.listaItems).should('contain', 'Men - Jeans Products')
        
   }

   agregarPrimerProductoListaYCheckout() {
        cy.get(el.listaItems).find('div.col-sm-4').first().contains('Add to cart').click()
        cy.get(el.mensajeAddedItem).should('contain', 'Your product has been added to cart.')
        cy.get(el.enlaceIrACart).click()
        cy.get(el.botonCheckout).should('contain', 'Proceed To Checkout')
        cy.get(el.botonCheckout).click()
   }



}

export default new Productos() 
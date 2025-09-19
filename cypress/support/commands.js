// import { ELEMENTS as elProductos } from './Pages/Productos/elementos'

Cypress.on('uncaught:exception', (err, runnable) => {
  // Ignora todos los errores uncaught de la app
  return false;
});
 
Cypress.Commands.add('agregarMenJeansAlCarritoYCheckout', () => {
   cy.get('a[href="#Men"]').click();
   cy.get('#Men > .panel-body > ul > :nth-child(2) > a').click();
   cy.get('.features_items').should('contain', 'Men - Jeans Products');
   cy.get('.features_items').find('div.col-sm-4').first().contains('Add to cart').click()
   cy.get('.modal-body').should('contain', 'Your product has been added to cart.');
   cy.get('.modal-body a[href="/view_cart"]', { force: true }).click();
   cy.get('a.btn.btn-default.check_out').should('contain', 'Proceed To Checkout').click();
});
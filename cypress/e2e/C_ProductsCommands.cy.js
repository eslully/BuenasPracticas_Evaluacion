//Utilizacion de Command//

describe('Pruebas de Productos usando command', () => {
  beforeEach(() => {
    cy.visit('https://www.automationexercise.com');
 })
  it('Agrega un Men Jeans al carrito y hace checkout', () => {
	
    //Principal.clickLoginRegistro()
   // LoginRegistro.RellenarCamposLogin()
    //Principal.comprobarExisteBotonLogout()
    cy.agregarMenJeansAlCarritoYCheckout();
  });

  
});

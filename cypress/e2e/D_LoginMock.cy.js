//Utilizacion de Mock//

import { ELEMENTS as el } from '../support/Pages/Login/elementos'

describe('Pruebas de Login', () => {
    beforeEach(() => {
        cy.visit('https://www.automationexercise.com')
    })

    it('Login exitoso (mock)', () => {
        cy.contains('a', 'Signup / Login').click()

        cy.intercept('POST', '/api/login', {
            statusCode: 200,
            body: {
                user: {
                    name: 'Usuario Valido',
                    email: 'usuario@valido.com'
                },
                token: 'fake-jwt-token'
            }
        }).as('loginRequest')

        cy.get(el.campoLoginEmail).type('eslully@gmail.com')
        cy.get(el.campoLoginPassword).type('12345')
        cy.get(el.botonLogin).click()      
        
    })
})

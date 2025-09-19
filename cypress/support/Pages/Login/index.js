import { faker } from '@faker-js/faker'



const el = require('./elementos').ELEMENTS
 
class LoginRegistro {
 
    RellenarFormularioRegistroUsuario() {
        cy.get(el.campoName).type(faker.person.fullName())
        cy.get(el.campoMail).type(faker.internet.email())
        cy.get(el.botonSignup).click()
    }
    RellenarFormularioRegistroUsuarioExistente() {
        cy.fixture('credenciales').then((credenciales) => {
            cy.get(el.campoName).type(credenciales.usuario)
            cy.get(el.campoMail).type(credenciales.email)
            cy.get(el.botonSignup).click()
        })
    }

    
    ComprobarMensajeEmailExistente() {
        cy.get(el.mensajeEmailYaExistente).should('contain','Email Address already exist!')
    }   
    RellenarCamposLogin() { 
        cy.fixture('credenciales').then((credenciales) => {
            cy.get(el.campoLoginEmail).type(credenciales.email)
            cy.get(el.campoLoginPassword).type(credenciales.password)
            cy.get(el.botonLogin).click()
        })
    }
    RellenarCamposLoginUsuarioInexistente() {
        cy.fixture('credenciales').then((credenciales) => {
            cy.get(el.campoLoginEmail).type(credenciales.email+'noexiste')
            cy.get(el.campoLoginPassword).type(credenciales.password)
            cy.get(el.botonLogin).click()
        })
    }
    ComprobarMensajeEmailNoExistente() {
        cy.get(el.mensajeEmailNoExistente).should('contain','Your email or password is incorrect!')
    }
}

export default new LoginRegistro()
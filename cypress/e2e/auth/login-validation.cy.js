/// <reference types="cypress" />

// Spec aislado: valida el mensaje de error del formulario de login.
// Se separa de login.cy.js para que cada archivo haga pocas cargas de página
// (el entorno de red corta tras varias cargas seguidas de la misma URL).
describe("Feature: Autenticación — validación de formulario", () => {
  it("muestra un error cuando faltan credenciales", () => {
    cy.visit("/");
    cy.get("[data-test='login-button']").click();
    cy.get("[data-test='error']")
      .should("be.visible")
      .and("contain.text", "Username is required");
  });
});

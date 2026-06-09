/// <reference types="cypress" />

describe("Feature: Autenticación", () => {
  beforeEach(() => {
    cy.fixture("users").as("users");
  });

  it("permite el login con un usuario estándar válido", function () {
    cy.login(this.users.standard.username, this.users.standard.password);
    // Tras login exitoso, debe verse el inventario de productos.
    cy.url().should("include", "/inventory.html");
    cy.get(".title").should("have.text", "Products");
  });

  it("muestra un error con un usuario bloqueado", function () {
    cy.login(this.users.locked.username, this.users.locked.password);
    cy.get("[data-test='error']")
      .should("be.visible")
      .and("contain.text", "locked out");
  });

  it("muestra un error cuando faltan credenciales", () => {
    cy.visit("/");
    cy.get("[data-test='login-button']").click();
    cy.get("[data-test='error']")
      .should("be.visible")
      .and("contain.text", "Username is required");
  });
});

/// <reference types="cypress" />

// Operaciones de carrito (añadir / eliminar), separadas del flujo de checkout
// para limitar las cargas de página por archivo.
describe("Feature: Carrito — añadir y eliminar", () => {
  beforeEach(function () {
    cy.fixture("users").then((users) => {
      cy.login(users.standard.username, users.standard.password);
    });
  });

  it("añade un producto al carrito y refleja el contador", () => {
    cy.addProductToCart("sauce-labs-backpack");
    cy.get(".shopping_cart_badge").should("have.text", "1");
  });

  it("elimina un producto del carrito", () => {
    cy.addProductToCart("sauce-labs-backpack");
    cy.get(".shopping_cart_link").click();
    cy.get("[data-test='remove-sauce-labs-backpack']").click();
    cy.get(".cart_item").should("not.exist");
  });
});

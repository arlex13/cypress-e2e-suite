/// <reference types="cypress" />

// Spec aislado: navegación al detalle de un producto.
// Se separa de inventory.cy.js para limitar las cargas de página por archivo.
describe("Feature: Inventario — detalle de producto", () => {
  beforeEach(function () {
    cy.fixture("users").then((users) => {
      cy.login(users.standard.username, users.standard.password);
    });
  });

  it("navega al detalle de un producto al hacer click en su nombre", () => {
    cy.get(".inventory_item_name").first().click();
    cy.get(".inventory_details_name").should("be.visible");
    cy.get("[data-test='back-to-products']").should("exist");
  });
});

/// <reference types="cypress" />

describe("Feature: Inventario de productos", () => {
  beforeEach(function () {
    cy.fixture("users").then((users) => {
      cy.login(users.standard.username, users.standard.password);
    });
  });

  it("muestra los 6 productos del catálogo", () => {
    cy.get(".inventory_item").should("have.length", 6);
  });

  it("ordena los productos por precio de menor a mayor", () => {
    cy.get("[data-test='product-sort-container']").select("lohi");
    cy.get(".inventory_item_price").then(($prices) => {
      const precios = [...$prices].map((el) =>
        parseFloat(el.innerText.replace("$", ""))
      );
      const ordenado = [...precios].sort((a, b) => a - b);
      expect(precios).to.deep.equal(ordenado);
    });
  });

  it("navega al detalle de un producto al hacer click en su nombre", () => {
    cy.get(".inventory_item_name").first().click();
    cy.get(".inventory_details_name").should("be.visible");
    cy.get("[data-test='back-to-products']").should("exist");
  });
});

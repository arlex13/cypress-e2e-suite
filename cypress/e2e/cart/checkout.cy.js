/// <reference types="cypress" />

describe("Feature: Carrito y checkout", () => {
  beforeEach(function () {
    cy.fixture("users").then((users) => {
      cy.login(users.standard.username, users.standard.password);
    });
  });

  it("añade un producto al carrito y refleja el contador", () => {
    cy.addProductToCart("sauce-labs-backpack");
    cy.get(".shopping_cart_badge").should("have.text", "1");
  });

  it("completa el flujo de compra de principio a fin", () => {
    cy.addProductToCart("sauce-labs-backpack");
    cy.get(".shopping_cart_link").click();
    cy.url().should("include", "/cart.html");

    cy.get("[data-test='checkout']").click();
    cy.get("[data-test='firstName']").type("Arlex");
    cy.get("[data-test='lastName']").type("Caal");
    cy.get("[data-test='postalCode']").type("16001");
    cy.get("[data-test='continue']").click();

    cy.get("[data-test='finish']").click();
    cy.get(".complete-header")
      .should("be.visible")
      .and("contain.text", "Thank you for your order");
  });

  it("elimina un producto del carrito", () => {
    cy.addProductToCart("sauce-labs-backpack");
    cy.get(".shopping_cart_link").click();
    cy.get("[data-test='remove-sauce-labs-backpack']").click();
    cy.get(".cart_item").should("not.exist");
  });
});

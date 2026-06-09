// Comando personalizado de login reutilizable para Sauce Demo.
// Centraliza la autenticación para no repetirla en cada test.
Cypress.Commands.add("login", (username, password) => {
  cy.visit("/");
  cy.get("[data-test='username']").clear().type(username);
  cy.get("[data-test='password']").clear().type(password);
  cy.get("[data-test='login-button']").click();
});

// Comando para añadir un producto al carrito por su nombre de data-test.
Cypress.Commands.add("addProductToCart", (productId) => {
  cy.get(`[data-test='add-to-cart-${productId}']`).click();
});

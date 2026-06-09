/// <reference types="cypress" />

// Tests de API contra la API pública de notas de ExpandTesting.
// Cubre el ciclo: health-check, registro de error controlado y validaciones.
describe("Feature: API de Notas (ExpandTesting)", () => {
  const apiUrl = Cypress.env("apiUrl");

  it("responde al health-check con estado 200", () => {
    cy.request(`${apiUrl}/health-check`).then((res) => {
      expect(res.status).to.eq(200);
      expect(res.body).to.have.property("success", true);
    });
  });

  it("rechaza el registro con email inválido (400)", () => {
    cy.request({
      method: "POST",
      url: `${apiUrl}/users/register`,
      failOnStatusCode: false,
      body: {
        name: "Test User",
        email: "correo-invalido",
        password: "Password123",
      },
    }).then((res) => {
      expect(res.status).to.eq(400);
      expect(res.body).to.have.property("success", false);
    });
  });

  it("rechaza el login con credenciales faltantes (401 o 400)", () => {
    cy.request({
      method: "POST",
      url: `${apiUrl}/users/login`,
      failOnStatusCode: false,
      body: {},
    }).then((res) => {
      expect(res.status).to.be.oneOf([400, 401]);
      expect(res.body).to.have.property("success", false);
    });
  });

  it("valida la estructura de la respuesta de error", () => {
    cy.request({
      method: "POST",
      url: `${apiUrl}/users/register`,
      failOnStatusCode: false,
      body: { name: "" },
    }).then((res) => {
      expect(res.body).to.have.all.keys("success", "status", "message");
    });
  });
});

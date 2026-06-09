const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://www.saucedemo.com",
    specPattern: "cypress/e2e/**/*.cy.js",
    supportFile: "cypress/support/e2e.js",
    video: true,
    screenshotOnRunFailure: true,
    // Sauce Demo (app pública) a veces tarda en disparar su evento `load`
    // por latencia de red; ampliamos timeouts y reintentamos una vez en CI.
    defaultCommandTimeout: 15000,
    pageLoadTimeout: 120000,
    retries: { runMode: 1, openMode: 0 },
    viewportWidth: 1280,
    viewportHeight: 720,
    env: {
      apiUrl: "https://practice.expandtesting.com/notes/api",
    },
  },
});

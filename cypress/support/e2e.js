// Punto de entrada de soporte para tests E2E.
// Importa comandos personalizados reutilizables.
import "./commands";

// Evita que errores no controlados de la app bajo prueba
// hagan fallar los tests (Sauce Demo a veces emite ruido).
Cypress.on("uncaught:exception", () => false);

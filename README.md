# cypress-e2e-suite

Suite de automatización de pruebas con **Cypress**, que cubre escenarios **End-to-End (E2E)**
y **pruebas de API REST**, organizada por feature. Las pruebas E2E corren contra
[Sauce Demo](https://www.saucedemo.com) y las de API contra la
[API pública de ExpandTesting](https://practice.expandtesting.com/notes/api).

> Estos tests se ejecutan automáticamente en CI/CD mediante
> [jenkins-devsecops-pipeline](https://github.com/arlex13/jenkins-devsecops-pipeline).

## Demo

![Demo de ejecución de Cypress](docs/demo.gif)

## Diagramas

### Organización de la suite por feature

```mermaid
flowchart TD
    SUITE["cypress-e2e-suite"]
    SUITE --> E2E["Tests E2E<br/>(Sauce Demo)"]
    SUITE --> API["Tests API<br/>(ExpandTesting)"]
    E2E --> AUTH["auth/<br/>login · validación"]
    E2E --> INV["inventory/<br/>listado · orden · detalle"]
    E2E --> CART["cart/<br/>añadir · checkout · eliminar"]
    API --> NOTES["notes-api/<br/>health · registro · login"]
```

### Flujo de un test E2E

```mermaid
flowchart LR
    TEST["Test spec"] --> CMD["cy.login()<br/>comando custom"]
    CMD --> APP["Sauce Demo<br/>(app pública)"]
    APP --> ASSERT{"Aserción"}
    ASSERT -->|cumple| PASS["✓ Pasa"]
    ASSERT -->|no cumple| FAIL["✗ Falla"]
```

## Stack

![Cypress](https://img.shields.io/badge/Cypress-17202C?style=flat&logo=cypress&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=node.js&logoColor=white)

## Estructura

```
cypress/
├── e2e/
│   ├── auth/login.cy.js          # Login: válido, bloqueado, sin credenciales
│   ├── inventory/inventory.cy.js # Catálogo: listado, orden, detalle
│   ├── cart/checkout.cy.js       # Carrito y flujo de compra completo
│   └── api/notes-api.cy.js       # Tests de API REST
├── support/
│   ├── commands.js               # Comandos personalizados (login, addToCart)
│   └── e2e.js
└── fixtures/users.json           # Datos de prueba
```

## Cobertura de pruebas

| Feature | Casos | Tipo |
|---|---|---|
| Autenticación | Login válido, usuario bloqueado, campos vacíos | E2E |
| Inventario | Listado de productos, ordenamiento, detalle | E2E |
| Carrito y checkout | Añadir, comprar (flujo completo), eliminar | E2E |
| API de Notas | Health-check, validaciones, estructura de error | API |

## Cómo ejecutar

```bash
npm install

# Modo interactivo (abre la UI de Cypress)
npm run cy:open

# Todos los tests en consola
npm run cy:run

# Solo E2E
npm run cy:e2e

# Solo API
npm run cy:api
```

## Apps bajo prueba

- **E2E:** [saucedemo.com](https://www.saucedemo.com) — e-commerce de demo (Swag Labs).
- **API:** [practice.expandtesting.com](https://practice.expandtesting.com/notes/api) — API REST pública de notas.

## Licencia

MIT © 2026 Wilson Alexander Caal Pacay

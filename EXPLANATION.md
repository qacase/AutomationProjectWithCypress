# Cypress E2E Automation Suite for Online Shop

## Introduction
This repository contains automated regression tests for  
[`qa-challenge.codesubmit.io`](https://qa-challenge.codesubmit.io).  
The suite validates the core e-commerce workflows: login, catalog browsing, shopping cart, checkout, and navigation across the app.

## Tooling & Approach
- **Cypress** (v14) for E2E browser automation  
- **TypeScript** for type safety  
- **Page Object Pattern** under `/cypress/pages` for maintainable selectors  
- **Fixtures** under `/cypress/fixtures/users.json` to drive persona-based tests

## Configuration & Secrets
- For this demo site, credentials are hardcoded in `users.json`.  
- :warning: On production teams, sensitive data should be injected at runtime via environment variables or CI/CD secrets, never stored in fixtures or source control. 

## Directory Guide
- `cypress/e2e/` → scenario files grouped by functionality  
  - `login.cy.ts` → sign-in and persona validation  
  - `inventory.cy.ts` → product listing, filters, sorting, detail pages  
  - `cart.cy.ts` → add/remove items, persistence, empty state  
  - `checkout.cy.ts` → happy flow + form validation failures  
  - `navigation.cy.ts` → cross-page journeys and consistency checks  
- `cypress/fixtures/` → static user credentials (demo only)  
- `cypress/pages/` → page abstractions (LoginPage, InventoryPage, CartPage, CheckoutPage)  
- `cypress/support/` → shared hooks, command extensions  
- `cypress.config.ts` → framework configuration  
- `tsconfig.json` → TypeScript compiler options   

## How to Execute
```bash
# install all dependencies
npm install

# open Cypress test runner (GUI mode)
npx cypress open

# run entire suite headless
npx cypress run

# run a targeted spec (example: inventory tests)
npx cypress run --spec "cypress/e2e/inventory.cy.ts"
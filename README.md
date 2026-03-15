# Sauce Demo Cypress TypeScript Framework

This project is a Cypress + TypeScript automation framework tailored to [Sauce Demo](https://www.saucedemo.com) with a maintainable structure for UI and request-based coverage.

## Why this structure works

- `cypress/e2e`: test suites organized by execution intent such as smoke, regression, and api.
- `cypress/pages`: page objects that keep selectors and page behavior out of test cases.
- `cypress/core`: framework-level building blocks such as config readers, shared types, utilities, API clients, and base classes.
- `cypress/support`: custom Cypress commands, hooks, and TypeScript command typing.
- `cypress/config/environments`: environment-specific runtime configuration without hardcoding values into specs.

## Enterprise-aligned design principles

- Type-safe codebase with strict TypeScript enabled.
- Environment-driven execution for QA-style targets and credential overrides.
- Centralized reusable abstractions for UI and API testing.
- Clear folder boundaries that support team scaling and parallel feature ownership.
- Retry strategy and shared logging for CI stability and easier troubleshooting.
- Ready for future integration with reporting, CI pipelines, and secret management.
- Session-based authentication support using `cy.session()` and UI login.
- User factory helpers for Sauce Demo personas such as `standard_user`.

## Project structure

```text
.
|-- cypress
|   |-- config
|   |   `-- environments
|   |-- core
|   |   |-- config
|   |   |-- constants
|   |   |-- enums
|   |   |-- factories
|   |   |-- services
|   |   |-- types
|   |   |-- ui
|   |   `-- utils
|   |-- e2e
|   |   |-- api
|   |   |-- regression
|   |   `-- smoke
|   |-- fixtures
|   |-- pages
|   `-- support
|-- cypress.config.ts
|-- package.json
`-- tsconfig.json
```

## File guide

- `cypress.config.ts`: Cypress runtime entry point. Loads environment config, sets timeouts and retries, and defines node-side tasks.
- `cypress.env.example.json`: Example local override file for credentials or target environment values.
- `cypress/config/environments/qa.json`: Default QA-style runtime values such as `baseUrl`, `apiUrl`, and Sauce Demo credentials.
- `cypress/support/e2e.ts`: Shared hooks that run before each spec, such as viewport setup and environment logging.
- `cypress/support/commands.ts`: Custom Cypress commands like `cy.loginBySession()` and `cy.getByTestId()`.
- `cypress/support/types.d.ts`: TypeScript declarations for the custom Cypress commands.
- `cypress/core/config/env.ts`: Helper that reads `Cypress.env()` into a typed config object.
- `cypress/core/constants/routes.ts`: Central place for app routes like login, inventory, and cart.
- `cypress/core/auth/session-manager.ts`: Wraps `cy.session()` so authenticated sessions can be cached and reused.
- `cypress/core/services/auth.service.ts`: Handles the real UI login steps for Sauce Demo.
- `cypress/core/factories/user.factory.ts`: Builds reusable test users such as `standard_user` and `locked_out_user`.
- `cypress/core/types/user.ts`: Shared credential shape for user objects.
- `cypress/core/types/session.ts`: Shared session user type used by the login and session helpers.
- `cypress/core/ui/base-page.ts`: Base page-object helpers for navigation and common selectors.
- `cypress/core/utils/api-client.ts`: Thin wrapper around `cy.request()` that prepends the configured API base URL.
- `cypress/core/utils/logger.ts`: Shared logging helper used by commands and page objects.
- `cypress/core/utils/random.ts`: Utility for random values when you need unique test data later.
- `cypress/core/enums/http-status.ts`: Reusable HTTP status constants for API assertions.
- `cypress/pages/home.page.ts`: Page object for Sauce Demo inventory page actions and assertions.
- `cypress/e2e/smoke/home.cy.ts`: Smoke coverage for inventory load and add-to-cart behavior.
- `cypress/e2e/smoke/session-bootstrap.cy.ts`: Verifies reusable authenticated session setup.
- `cypress/e2e/regression/example-regression.cy.ts`: Regression-style UI test for product sorting.
- `cypress/e2e/api/posts.cy.ts`: Request-based health check that validates the Sauce Demo login page response.
- `cypress/fixtures/users/admin.json`: Simple credential fixture currently pointing to the standard Sauce Demo user.
- `cypress/fixtures/users/roles.json`: Reusable persona fixture for different Sauce Demo account types.
- `package.json`: Project scripts and dev dependencies.
- `tsconfig.json`: TypeScript compiler settings and path aliases used across the framework.

## Getting started

1. Install dependencies.
2. Copy `cypress.env.example.json` to `cypress.env.json` if you want local overrides.
3. Run the framework with one of the commands below.

```bash
npm install
npm run cy:open
npm run test:smoke
```

## Execution patterns

```bash
npm run cy:run
npm run test:api
npm run test:regression
npm run test:ci
npx cypress run --env environment=qa
```

## Sauce Demo usage patterns

- `UserFactory.standard()` returns the stable Sauce Demo login used by most happy-path suites.
- `cy.loginBySession(user)` performs a real UI login once, then reuses the authenticated session across specs.
- `homePage` wraps inventory interactions such as sorting and adding products to the cart.
- `cypress/fixtures/users/roles.json` stores reusable Sauce Demo personas for future negative-path coverage.

## How to adapt this to your application

1. Override credentials in `cypress.env.json` when you want to test a different Sauce Demo persona.
2. Add feature-specific page objects such as cart, checkout, and inventory item detail pages.
3. Expand the regression suite with checkout, menu/logout, and error-state scenarios.
4. Add reporting or CI integrations as your workflow grows.

## How to contribute

1. Create a branch for your change and keep the scope focused on one feature, bug fix, or test area.
2. Add or update specs under `cypress/e2e`, and place reusable UI actions in page objects or support commands instead of duplicating selectors in tests.
3. Keep environment-specific values in `cypress.env.json` or `cypress/config/environments/*.json`, not hardcoded in specs.
4. Run quality checks before opening a PR.

```bash
npm run lint
npm run format
npm run test:smoke
```

5. Update this README when you introduce a new workflow, command, or folder convention so the next contributor can follow it quickly.

## Recommended next framework upgrades

- Add contract/schema validation for critical services.
- Add database or service-level test data seeding utilities.
- Add accessibility checks for critical user journeys.
- Add feature tagging and selective execution for release governance.
- Add secret injection from CI instead of static credentials in fixtures.

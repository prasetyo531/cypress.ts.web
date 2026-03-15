import './commands';

beforeEach(() => {
  cy.logStep(`Running in ${Cypress.env('environment') || 'qa'} environment`);
  cy.viewport(
    Cypress.config('viewportWidth'),
    Cypress.config('viewportHeight')
  );
});

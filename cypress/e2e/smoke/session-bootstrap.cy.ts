import { UserFactory } from '@core/factories/user.factory';
import { Routes } from '@core/constants/routes';

describe('Session Bootstrap Suite', () => {
  it('creates a reusable authenticated browser session', () => {
    const standardUser = UserFactory.standard();

    cy.loginBySession(standardUser);
    cy.visit(Routes.inventory);
    cy.url().should('include', Routes.inventory);
    cy.get('[data-test="inventory-container"]').should('be.visible');
  });
});

import { SessionManager } from '@core/auth/session-manager';
import { authService } from '@core/services/auth.service';
import { Routes } from '@core/constants/routes';
import { SessionUser } from '@core/types/session';
import { Logger } from '@core/utils/logger';

Cypress.Commands.add('getByTestId', (testId: string) => {
  return cy.get(`[data-test="${testId}"]`);
});

Cypress.Commands.add('logStep', (message: string) => {
  Logger.step(message);
});

Cypress.Commands.add(
  'loginBySession',
  (user: SessionUser, options: Cypress.LoginBySessionOptions = {}) => {
    SessionManager.cache(
      user,
      () => {
        cy.visit(Routes.login);
        authService.loginByUi(user);
        cy.url().should('include', Routes.inventory);
        cy.get('[data-test="inventory-container"]').should('be.visible');
      },
      options
    );
  }
);

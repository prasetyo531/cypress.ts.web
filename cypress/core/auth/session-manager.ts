import { Routes } from '@core/constants/routes';
import { SessionUser } from '@core/types/session';

export class SessionManager {
  static keyFor(user: SessionUser): string {
    return `saucedemo-${user.role ?? 'user'}-${user.username}`;
  }

  static cache(
    user: SessionUser,
    bootstrap: () => void,
    options: Cypress.LoginBySessionOptions = {}
  ): void {
    cy.session(SessionManager.keyFor(user), bootstrap, {
      cacheAcrossSpecs: options.cacheAcrossSpecs ?? true,
      validate() {
        cy.visit(Routes.inventory);
        cy.url().should('include', Routes.inventory);
        cy.get('[data-test="inventory-container"]').should('be.visible');
      }
    });
  }
}

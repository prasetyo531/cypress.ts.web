import { SessionUser } from '@core/types/session';
import { Logger } from '@core/utils/logger';

export class AuthService {
  loginByUi(user: SessionUser): void {
    Logger.step(`Login as ${user.username}`);

    cy.get('[data-test="username"]')
      .should('be.visible')
      .clear()
      .type(user.username);
    cy.get('[data-test="password"]')
      .should('be.visible')
      .clear()
      .type(user.password, {
        log: false
      });
    cy.get('[data-test="login-button"]').click();
  }
}

export const authService = new AuthService();

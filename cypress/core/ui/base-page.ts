import { Logger } from '@core/utils/logger';

export abstract class BasePage {
  protected visit(pathname = ''): void {
    Logger.step(`Navigate to ${pathname || '/'}`);
    cy.visit(pathname);
  }

  protected getByTestId(
    testId: string
  ): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.get(`[data-test="${testId}"]`);
  }

  protected containsText(text: string): Cypress.Chainable {
    return cy.contains(text);
  }
}

import { SessionUser } from '@core/types/session';

declare global {
  namespace Cypress {
    interface LoginBySessionOptions {
      cacheAcrossSpecs?: boolean;
    }

    interface Chainable {
      getByTestId(testId: string): Chainable<JQuery<HTMLElement>>;
      logStep(message: string): Chainable<void>;
      loginBySession(
        user: SessionUser,
        options?: LoginBySessionOptions
      ): Chainable<void>;
    }
  }
}

export {};

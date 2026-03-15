import { UserFactory } from '@core/factories/user.factory';
import { homePage } from '@pages/home.page';

describe('Example Regression Suite', () => {
  beforeEach(() => {
    cy.loginBySession(UserFactory.standard());
    homePage.navigate();
  });

  it('sorts inventory by price low to high', () => {
    homePage.sortByPriceLowToHigh();

    cy.get('[data-test="inventory-item-price"]').then(($prices) => {
      const values = [...$prices].map((price) =>
        Number(price.textContent?.replace('$', '').trim() ?? '0')
      );

      expect(values).to.deep.equal(
        [...values].sort((left, right) => left - right)
      );
    });
  });
});

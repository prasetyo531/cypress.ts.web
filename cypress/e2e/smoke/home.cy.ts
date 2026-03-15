import { UserFactory } from '@core/factories/user.factory';
import { homePage } from '@pages/home.page';

describe('Home Smoke Suite', () => {
  beforeEach(() => {
    cy.loginBySession(UserFactory.standard());
  });

  it('loads the home page successfully', () => {
    homePage.navigate();
    homePage.assertLoaded();
  });

  it('adds a product to the cart', () => {
    homePage.navigate();
    homePage.addBackpackToCart();
    homePage.assertCartBadgeCount(1);
  });
});

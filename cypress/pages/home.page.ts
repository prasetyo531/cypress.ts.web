import { Routes } from '@core/constants/routes';
import { BasePage } from '@core/ui/base-page';

export class HomePage extends BasePage {
  navigate(): void {
    this.visit(Routes.inventory);
  }

  assertLoaded(): void {
    cy.get('[data-test="title"]').should('have.text', 'Products');
    cy.get('[data-test="inventory-container"]').should('be.visible');
  }

  sortByPriceLowToHigh(): void {
    cy.get('[data-test="product-sort-container"]').select('lohi');
  }

  addBackpackToCart(): void {
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  }

  assertCartBadgeCount(count: number): void {
    cy.get('[data-test="shopping-cart-badge"]').should(
      'have.text',
      String(count)
    );
  }
}

export const homePage = new HomePage();

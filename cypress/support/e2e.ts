// Global support file for Cypress E2E tests.
// Add custom commands or global hooks here.
export {}

declare global {
  namespace Cypress {
    interface Chainable {
      login(username: string, password: string): Chainable<void>
      addProduct(product: {
        name: string;
        category?: string;
        newCategory?: string;
        brand: string;
        price: string;
        rating: string;
        description: string;
      }): Chainable<void>;
    }
  }
}


Cypress.Commands.add('login', (username: string, password: string) => {
  cy.get('#username').type(username)
  cy.get('#password').type(password)
  cy.get('button[type="submit"]').click()
})

Cypress.Commands.add('addProduct', (product: {
  name: string;
  category?: string;
  newCategory?: string;
  brand: string;
  price: string;
  rating: string;
  description: string;
}) => {
  cy.get('[data-testid="add-product-button"]').click();
  cy.get('[data-testid="product-name-input"]').type(product.name);

  if (product.category === '__new__' && product.newCategory) {
    cy.get('[data-testid="product-category-select"]').select('__new__');
    cy.get('[data-testid="new-category-input"]').type(product.newCategory);
  } else if (product.category) {
    cy.get('[data-testid="product-category-select"]').select(product.category);
  }

  cy.get('[data-testid="product-brand-input"]').type(product.brand);
  cy.get('[data-testid="product-price-input"]').type(product.price);
  cy.get('[data-testid="product-rating-input"]').type(product.rating);
  cy.get('[data-testid="product-description-input"]').type(product.description);
  cy.get('[data-testid="add-product-submit"]').click();
});
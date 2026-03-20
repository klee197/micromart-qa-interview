describe('Micromart Critical E2E Tests', () => {
  describe('Login', () => {
    it('should login successfully with valid credentials', () => {
      cy.visit('/')
      cy.fixture('admin').then((admin) => {
        cy.login(admin.username, admin.password);
      })

      cy.get('[data-testid="add-product-button"]').should('be.visible')
    });

    it('should show an error with invalid credentials', () => {
      cy.visit('/')
      cy.get('#username').type('test');
      cy.get('#password').type('test123');
      cy.get('button[type="submit"]').click();

      cy.get('.login-error').should('be.visible').and('contain', 'Invalid username or password.');
    });
  });

  describe('Product catalog and search', () => {
    beforeEach(() => {
      cy.visit('/');
      cy.fixture('admin').then((admin) => {
        cy.login(admin.username, admin.password);
      });
    });

    it('should search by product name', () => {
      const PRODUCT_NAME = 'Milk Chocolate Bar';
      cy.get('.product-row').its('length').then((totalProductCount) => {
        cy.get('[data-testid="search-input"]').type(PRODUCT_NAME);

        cy.get('.product-row').should('have.length.lessThan', totalProductCount);
        cy.get('.product-name').each(($el) => {
          expect($el.text()).to.include(PRODUCT_NAME);
        });
      });
    });

    it('BUG, P2: should search by brand name', () => {
      const BRAND_NAME = "Hershey's";
      // EXPECTED: searching by brand name returns results
      // ACTUAL: searching by brand name returns no results
      cy.get('.product-row').its('length').then((totalProductCount) => {
        cy.get('[data-testid="search-input"]').type(BRAND_NAME);

        cy.get('.product-row').should('have.length.lessThan', totalProductCount);
        cy.get('.product-name').each(($el) => {
          expect($el.text()).to.include(BRAND_NAME);
        });
      });
    });
  });

  describe('Add product', () => {
    beforeEach(() => {
      cy.visit('/')
      cy.fixture('admin').then((admin) => {
        cy.login(admin.username, admin.password);
      });
    });

    const timeStamp = Date.now();
    const productName = `product_${timeStamp}`;
    const categoryName = `category_${timeStamp}`;

    it('should add a new product and display correct details', () => {
      cy.addProduct({
        name: productName,
        category: '__new__',
        newCategory: 'Test Category',
        brand: 'Test Brand',
        price: '4.00',
        rating: '5.00',
        description: 'Test Description',
      });
      cy.get(`[aria-label="View details for ${productName}"]`).click();
      
      cy.get('.detail-list').should('be.visible');
      cy.get('h2').should('contain', productName);
      cy.get('.detail-list')
        .should('contain', 'Test Category')
        .and('contain', 'Test Brand')
        .and('contain', '4.00')
        .and('contain', '★★★★★')
        .and('contain', 'Test Description');
    });

    it('BUG, P1: should show new category in add product dropdown after adding product', () => {
      // EXPECTED: new category appears in the category dropdown for future products.
      // ACTUAL: categories are derived from static initial data, new categories never appear.
      cy.addProduct({
        name: productName,
        category: '__new__',
        newCategory: categoryName,
        brand: 'Test Brand',
        price: '4.00',
        rating: '5.00',
        description: 'Test Description',
      });
      cy.get('[data-testid="add-product-button"]').click();

      cy.get('[data-testid="product-category-select"]').should('contain', categoryName);
    });
  });

  describe('Add product form validation', () => {
    beforeEach(() => {
      cy.visit('/')
      cy.fixture('admin').then((admin) => {
        cy.login(admin.username, admin.password);
      });
    });

    it('should show validation errors when submitting an empty form', () => {
      cy.get('[data-testid="add-product-button"]').click();
      cy.get('[data-testid="add-product-submit"]').click();

      cy.get('.field-error').should('have.length', 6);
      cy.get('.field-error').should('contain', 'Product name is required.');
      cy.get('.field-error').should('contain', 'Category is required.');
      cy.get('.field-error').should('contain', 'Brand is required.');
      cy.get('.field-error').should('contain', 'Price is required.');
      cy.get('.field-error').should('contain', 'Rating is required.');
      cy.get('.field-error').should('contain', 'Description is required.');
    })

    it('BUG, P3: should reject unreasonable price values', () => {
      // EXPECTED: price should have reasonable maximum validation
      // ACTUAL: any price value is accepted including unreasonably large numbers
      cy.get('[data-testid="add-product-button"]').click();
      cy.get('[data-testid="product-price-input"]').type('99999999999999.99');
      cy.get('[data-testid="add-product-submit"]').click();

      cy.get('.field-error').should('contain', 'Price exceeds the maximum.');
    });
  });
});
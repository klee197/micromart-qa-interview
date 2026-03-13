// This is a placeholder spec file.
// Replace this with your own tests.

describe('Micromart', () => {
  it('should load the login page', () => {
    cy.visit('/');
    cy.contains('Sign in to continue');
  });
});

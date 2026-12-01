describe('Cypress TypeScript Smoke Suite', () => {
  it('should load the kitchen sink page and navigate to querying', () => {
    cy.visit('/');
    cy.contains('type').click();
    cy.url().should('include', '/commands/actions');
    cy.get('.action-email')
      .type('qa.portfolio@test.com')
      .should('have.value', 'qa.portfolio@test.com');
  });
});

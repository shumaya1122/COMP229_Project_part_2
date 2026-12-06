// Custom Cypress commands will go here.


Cypress.Commands.add('login', () => {
  cy.intercept('POST', '**/auth/login', {
    statusCode: 200,
    body: {
      user: {
        name: 'new1',
        email: 'new1@example.com'
      },
      token: 'test-token'
    }
  }).as('loginRequest');

  cy.intercept('GET', '**/tasks', {
    statusCode: 200,
    body: {
      tasks: [
        {
          _id: '1',
          title: 'Complete assignment',
          description: 'Finish React project',
          status: 'pending',
          priority: 'high',
          category: 'college',
          dueDate: null
        },
        {
          _id: '2',
          title: 'Read documentation',
          description: 'Study testing tools',
          status: 'completed',
          priority: 'medium',
          category: 'personal',
          dueDate: null
        }
      ]
    }
  }).as('getTasks');

  cy.visit('/');

  cy.contains('button', /^Log in$/).click();

  cy.get('input[type="email"]')
    .type('new1@example.com');

  cy.get('input[type="password"]')
    .type('12345678');

  cy.contains('button', /Log in/).click();

  cy.wait('@loginRequest');
  cy.wait('@getTasks');

  cy.contains('My task dashboard').should('be.visible');
});

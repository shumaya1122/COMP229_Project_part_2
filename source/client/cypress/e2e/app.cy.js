
describe('TaskMate - Landing Page', () => {

  beforeEach(() => {
    cy.visit('/');
  });

  it('should load the landing page', () => {
    cy.contains('Less juggling.').should('be.visible');
    cy.contains('button', 'Get started').should('be.visible');
  });

  it('should navigate to registration', () => {
    cy.contains('button', 'Get started').click();

    cy.contains('h1', 'Create your account')
      .should('be.visible');
  });

  it('should navigate to login', () => {
    cy.contains('button', /^Log in$/).click();

    cy.contains('h1', 'Good to see you again')
      .should('be.visible');
  });

  it('should validate registration fields', () => {
    cy.contains('button', 'Get started').click();

    cy.get('input[placeholder="Your name"]').should('have.attr', 'required');

    cy.get('input[placeholder="you@example.com"]').should('have.attr', 'required');

    cy.get('input[placeholder="At least 8 characters"]')
      .should('have.attr', 'minlength', '8');
  });

});

describe('TaskMate - Authentication', () => {

  it('should display an error for incorrect login', () => {
    cy.intercept('POST', '**/auth/login', {
      statusCode: 401,
      body: { message: 'Invalid credentials' }
    }).as('failedLogin');

    cy.visit('/');

    cy.contains('button', /^Log in$/).click();

    cy.get('input[type="email"]')
      .type('wrong@example.com');

    cy.get('input[type="password"]')
      .type('wrongpassword');

    cy.contains('button', /Log in/).click();

    cy.wait('@failedLogin');

    cy.contains('Invalid credentials').should('be.visible');
  });

  it('should login successfully', () => {
    cy.login();

    cy.contains('My task dashboard').should('be.visible');

    cy.contains('Hello, Test').should('be.visible');
  });

});

describe('TaskMate - Dashboard', () => {

  beforeEach(() => {
    cy.login();
  });

  it('should display tasks', () => {
    cy.contains('Complete assignment').should('be.visible');

    cy.contains('Read documentation').should('be.visible');
  });

  it('should search for a task', () => {
    cy.get('input[placeholder="Search tasks…"]')
      .type('documentation');

    cy.contains('Read documentation').should('be.visible');

    cy.contains('Complete assignment').should('not.exist');
  });

  it('should filter tasks by status', () => {
    cy.contains('button', 'Completed').click();

    cy.contains('Read documentation').should('be.visible');

    cy.contains('Complete assignment').should('not.exist');
  });

  it('should filter tasks by category', () => {
    cy.contains('button', 'College').click();

    cy.contains('Complete assignment').should('be.visible');

    cy.contains('Read documentation').should('not.exist');
  });

  it('should open the new task form', () => {
    cy.contains('button', 'New task').click();

    cy.contains('h2', 'Create a new task').should('be.visible');

    cy.get('input[placeholder="e.g. Finish project report"]')
      .should('be.visible');
  });

  it('should cancel task creation', () => {
    cy.contains('button', 'New task').click();

    cy.contains('button', 'Cancel').click();

    cy.contains('Create a new task').should('not.exist');
  });

  it('should logout successfully', () => {
    cy.get('button[aria-label="Log out"]').click();

    cy.contains('Less juggling.').should('be.visible');
  });

});

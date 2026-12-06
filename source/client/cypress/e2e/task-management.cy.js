
describe('TaskMate - Task Management', () => {

  let tasks;

  beforeEach(() => {
    tasks = [
      {
        _id: '1',
        title: 'Complete assignment',
        description: 'Finish React project',
        status: 'pending',
        priority: 'high',
        category: 'college',
        dueDate: null
      }
    ];

    cy.intercept('GET', '**/tasks', (req) => {
      req.reply({ statusCode: 200, body: { tasks } });
    }).as('getTasks');

    cy.login();
  });

  it('should create a new task', () => {
    cy.intercept('POST', '**/tasks', (req) => {
      tasks.push({
        ...req.body,
        _id: '2'
      });

      req.reply({
        statusCode: 201,
        body: { task: tasks[1] }
      });
    }).as('createTask');

    cy.contains('button', 'New task').click();

    cy.get('input[placeholder="e.g. Finish project report"]')
      .type('Prepare for examination');

    cy.contains('button', 'Create task').click();

    cy.wait('@createTask');

    cy.contains('Prepare for examination').should('be.visible');
  });

  it('should mark a task as completed', () => {
    cy.intercept('PUT', '**/tasks/1', (req) => {
      tasks[0] = {
        ...tasks[0],
        ...req.body
      };

      req.reply({
        statusCode: 200,
        body: { task: tasks[0] }
      });
    }).as('completeTask');

    cy.get('[aria-label="Toggle completion for Complete assignment"]')
      .click();

    cy.wait('@completeTask');

    cy.contains('Complete assignment')
      .parent()
      .should('exist');

    cy.contains('.status-tag', 'Completed')
      .should('be.visible');
  });

  it('should delete a task', () => {
    cy.on('window:confirm', () => true);

    cy.intercept('DELETE', '**/tasks/1', (req) => {
      tasks = tasks.filter(task => task._id !== '1');

      req.reply({
        statusCode: 200,
        body: { message: 'Task deleted successfully' }
      });
    }).as('deleteTask');

    cy.get('[aria-label="Delete Complete assignment"]').click();

    cy.wait('@deleteTask');

    cy.contains('Complete assignment').should('not.exist');
  });

});

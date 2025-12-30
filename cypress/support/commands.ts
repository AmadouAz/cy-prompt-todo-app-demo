/// <reference types="cypress" />

// Custom commands for the todo app
declare global {
  namespace Cypress {
    interface Chainable {
      /**
       * Custom command to add a todo item
       * @example cy.addTodo('Nouvelle tâche')
       */
      addTodo(text: string): Chainable<void>;

      /**
       * Custom command to clear all todos from localStorage
       * @example cy.clearTodos()
       */
      clearTodos(): Chainable<void>;
    }
  }
}

Cypress.Commands.add('addTodo', (text: string) => {
  cy.get('input[placeholder="Nouvelle tâche"]').type(text);
  cy.contains('button', 'Ajouter').click();
});

Cypress.Commands.add('clearTodos', () => {
  cy.window().then((win) => {
    win.localStorage.removeItem('todos');
  });
});

export {};


describe('Application de gestion des tâches - AI Generated', () => {
  beforeEach(() => {
    cy.clearTodos();
  });

  it('Simple: Load the app and verify the title', () => {
    cy.prompt([
      'visit http://localhost:3000',
      'verify the "Liste de Tâches" heading is visible',
      'verify the counter shows "0 tâche(s) au total • 0 terminée(s)"',
    ]);
  });

  it('Simple: Add a single task', () => {
    cy.prompt([
      'visit http://localhost:3000',
      'type "Buy groceries" in the task input',
      'click the "Ajouter" button',
      'verify "Buy groceries" appears in the list',
      'verify the status "En cours" is visible',
    ]);
  });

  it('Simple: Mark a task as completed', () => {
    cy.prompt([
      'visit http://localhost:3000',
      'type "Complete homework" in the task input',
      'click the "Ajouter" button',
      'check the checkbox for "Complete homework"',
      'verify the status "Terminée" appears',
      'verify the counter shows "1 tâche(s) au total • 1 terminée(s)"',
    ]);
  });

  it('Simple: Delete a task', () => {
    cy.prompt([
      'visit http://localhost:3000',
      'type "Task to delete" in the task input',
      'click the "Ajouter" button',
      'verify "Task to delete" is visible',
      'click the delete button for "Task to delete"',
      'verify "Task to delete" no longer appears',
    ]);
  });

  it('Simple: Search for tasks', () => {
    cy.prompt([
      'visit http://localhost:3000',
      'type "Buy milk" in the task input',
      'click the "Ajouter" button',
      'type "Read book" in the task input',
      'click the "Ajouter" button',
      'type "Buy" in the search field',
      'verify "Buy milk" is visible',
      'verify "Read book" is not visible',
    ]);
  });

  it('Étant donné: Je veux créer une nouvelle tâche en français', () => {
    cy.prompt([
      'visite http://localhost:3000',
      'vérifie que le titre "Liste de Tâches" est visible',
      'tape "Acheter du pain" dans le champ de saisie',
      'Ajoute la tache',
      'vérifie que "Acheter du pain" apparaît dans la liste',
      'vérifie que le statut "En cours" est affiché',
      'vérifie que le compteur affiche "1 tâche(s) au total • 0 terminée(s)"',
    ]);
  });

  it('Scenario: Complete task workflow', () => {
    cy.prompt([
      'visit http://localhost:3000',
      'verify the "Liste de Tâches" heading is visible',
      'verify the counter shows "0 tâche(s) au total • 0 terminée(s)"',
      'type "Acheter du pain" in the task input',
      'click the "Ajouter" button',
      'verify "Acheter du pain" appears in the list',
      'verify the counter shows "1 tâche(s) au total • 0 terminée(s)"',
      'type "Faire les courses" in the task input',
      'click the "Ajouter" button',
      'verify "Faire les courses" appears in the list',
      'verify the counter shows "2 tâche(s) au total • 0 terminée(s)"',
      'check the checkbox for "Acheter du pain"',
      'verify "Terminée" status appears',
      'verify the counter shows "2 tâche(s) au total • 1 terminée(s)"',
      'verify the "Effacer les tâches terminées" button is visible',
      'click the "Effacer les tâches terminées" button',
      'verify "Acheter du pain" no longer appears',
      'verify "Faire les courses" is still visible',
      'verify the counter shows "1 tâche(s) au total • 0 terminée(s)"',
    ]);
  });
});

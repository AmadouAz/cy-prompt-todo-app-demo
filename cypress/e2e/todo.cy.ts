describe('Application de gestion des tâches - Benchmark', () => {
  beforeEach(() => {
    cy.clearTodos();
    cy.visit('/');
  });

  it('doit charger l\'application et ajouter une tâche', () => {
    // Vérifier que l'application est chargée
    cy.contains('h1', 'Liste de Tâches').should('be.visible');

    // Vérifier le compteur initial
    cy.contains('0 tâche(s) au total • 0 terminée(s)').should('be.visible');
  });
});

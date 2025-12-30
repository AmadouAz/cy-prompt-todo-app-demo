describe('Application de gestion des tâches', () => {
  beforeEach(() => {
    cy.clearTodos();
    cy.visit('/');
  });

  it('doit afficher le titre de l\'application', () => {
    cy.contains('h1', 'Liste de Tâches').should('be.visible');
  });

  it('doit ajouter une nouvelle tâche', () => {
    const taskText = 'Acheter du lait';

    cy.get('input[label="Nouvelle tâche"]').type(taskText);
    cy.contains('button', 'Ajouter').click();

    cy.contains(taskText).should('be.visible');
    cy.contains('En cours').should('be.visible');
  });

  it('doit marquer une tâche comme terminée', () => {
    const taskText = 'Faire les courses';

    cy.addTodo(taskText);

    cy.contains(taskText)
      .parent()
      .parent()
      .find('input[type="checkbox"]')
      .click();

    cy.contains('Terminée').should('be.visible');
    cy.contains(taskText).should('have.css', 'text-decoration').and('include', 'line-through');
  });

  it('doit supprimer une tâche', () => {
    const taskText = 'Tâche à supprimer';

    cy.addTodo(taskText);
    cy.contains(taskText).should('be.visible');

    cy.contains(taskText)
      .parent()
      .parent()
      .find('button')
      .last()
      .click();

    cy.contains(taskText).should('not.exist');
  });

  it('doit modifier une tâche', () => {
    const originalText = 'Tâche originale';
    const updatedText = 'Tâche modifiée';

    cy.addTodo(originalText);

    cy.contains(originalText)
      .parent()
      .parent()
      .find('button')
      .first()
      .click();

    cy.get('input[type="text"]').last().clear().type(updatedText);
    cy.contains('button', 'Enregistrer').click();

    cy.contains(updatedText).should('be.visible');
    cy.contains(originalText).should('not.exist');
  });

  it('doit rechercher des tâches', () => {
    cy.addTodo('Acheter du pain');
    cy.addTodo('Acheter du lait');
    cy.addTodo('Lire un livre');

    cy.get('input[placeholder="Rechercher une tâche..."]').type('Acheter');

    cy.contains('Acheter du pain').should('be.visible');
    cy.contains('Acheter du lait').should('be.visible');
    cy.contains('Lire un livre').should('not.exist');
  });

  it('doit trier les tâches par statut', () => {
    cy.addTodo('Tâche 1');
    cy.addTodo('Tâche 2');
    cy.addTodo('Tâche 3');

    // Marquer la tâche 2 comme terminée
    cy.contains('Tâche 2')
      .parent()
      .parent()
      .find('input[type="checkbox"]')
      .click();

    // Trier par statut
    cy.get('div').contains('Trier par').click();
    cy.contains('Statut').click();

    // Les tâches en cours doivent apparaître en premier
    cy.get('li').first().should('contain', 'En cours');
  });

  it('doit effacer toutes les tâches terminées', () => {
    cy.addTodo('Tâche 1');
    cy.addTodo('Tâche 2');
    cy.addTodo('Tâche 3');

    // Marquer 2 tâches comme terminées
    cy.contains('Tâche 1')
      .parent()
      .parent()
      .find('input[type="checkbox"]')
      .click();

    cy.contains('Tâche 2')
      .parent()
      .parent()
      .find('input[type="checkbox"]')
      .click();

    cy.contains('button', 'Effacer les tâches terminées').click();

    cy.contains('Tâche 1').should('not.exist');
    cy.contains('Tâche 2').should('not.exist');
    cy.contains('Tâche 3').should('be.visible');
  });

  it('doit persister les tâches dans localStorage', () => {
    const taskText = 'Tâche persistante';

    cy.addTodo(taskText);
    cy.reload();

    cy.contains(taskText).should('be.visible');
  });

  it('doit afficher le compteur de tâches', () => {
    cy.contains('0 tâche(s) au total • 0 terminée(s)').should('be.visible');

    cy.addTodo('Tâche 1');
    cy.contains('1 tâche(s) au total • 0 terminée(s)').should('be.visible');

    cy.addTodo('Tâche 2');
    cy.contains('2 tâche(s) au total • 0 terminée(s)').should('be.visible');

    cy.contains('Tâche 1')
      .parent()
      .parent()
      .find('input[type="checkbox"]')
      .click();

    cy.contains('2 tâche(s) au total • 1 terminée(s)').should('be.visible');
  });
});

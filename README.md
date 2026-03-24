# OrangeHRM QA — Sprints 1 & 2

![OrangeHRM login page](docs/images/orangehrm-login.png)

Tests fonctionnels et end-to-end des parcours d’authentification, de gestion des utilisateurs et de gestion des employés sur [OrangeHRM Open Source](https://opensource-demo.orangehrmlive.com/).

Ce dépôt rassemble le travail des deux premiers sprints : préparation des cas de test, exécution manuelle et automatisation des scénarios de non-régression avec Cypress.

Le code est organisé pour éviter les répétitions : la connexion est centralisée dans une commande Cypress, les identifiants sont stockés dans une fixture et la session administrateur est réutilisée avec `cy.session()`. Les sélecteurs privilégient les attributs stables et le contexte des champs plutôt que la structure visuelle complète de la page. Les temporisations fixes sont évitées au profit d’assertions sur l’état attendu.

## Périmètre

| Fonctionnalité | Contrôles principaux |
| --- | --- |
| Connexion | Identifiants valides, invalides et champs obligatoires |
| Mot de passe oublié | Accès au formulaire, soumission, annulation et validations |
| Déconnexion | Fin de session et protection des pages après retour arrière |
| Utilisateurs | Recherche par nom, rôle et statut |
| Création d’un utilisateur | Création avec des données valides |
| Employés | Recherche par identifiant et réinitialisation des filtres |
| Dossier employé | Création, consultation, modification et suppression |
| Données employé | Validation des champs obligatoires et des identifiants uniques |

La suite contient **34 tests Cypress** répartis dans huit fichiers de spécification.

## Livrables

Chaque sprint contient les User Stories, les cas de test et le rapport d’exécution :

- [`Sprint 1 — Authentication & User Management`](manual/Sprint%201-Authentication%20&%20User%20Management/)
- [`Sprint 2 — PIM & Employee Management`](manual/Sprint%202-PIM%20&%20Employee%20Management/)

Les scénarios automatisés suivent la même organisation :

- [`Sprint 1 — Authentication & User Management`](automation/cypress/e2e/Sprint%201-Authentication%20&%20User%20Management/)
- [`Sprint 2 — PIM & Employee Management`](automation/cypress/e2e/Sprint%202-PIM%20&%20Employee%20Management/)

## Stack

- Cypress 15
- JavaScript
- Node.js et npm
- Google Chrome

## Structure

```text
.
├── manual/
│   ├── Sprint 1-Authentication & User Management/
│   └── Sprint 2-PIM & Employee Management/
├── automation/
│   ├── cypress/e2e/
│   │   ├── Sprint 1-Authentication & User Management/
│   │   └── Sprint 2-PIM & Employee Management/
│   ├── cypress/fixtures/
│   ├── cypress/support/
│   ├── cypress.config.js
│   └── package.json
└── docs/images/
```

## Note sur l’environnement

Les tests ciblent la démonstration publique d’OrangeHRM. Les données et la disponibilité de cet environnement sont gérées par OrangeHRM et peuvent évoluer indépendamment du projet.

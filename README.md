# OrangeHRM QA — Sprint 1

![OrangeHRM login page](docs/images/orangehrm-login.png)

Tests fonctionnels et end-to-end du parcours d’authentification et de la gestion des utilisateurs sur [OrangeHRM Open Source](https://opensource-demo.orangehrmlive.com/).

Ce dépôt rassemble le travail du premier sprint : préparation des cas de test, exécution manuelle et automatisation des scénarios de non-régression avec Cypress.

Le code est organisé pour éviter les répétitions : la connexion est centralisée dans une commande Cypress, les identifiants sont stockés dans une fixture et la session administrateur est réutilisée avec `cy.session()`. Les sélecteurs privilégient les attributs stables et le contexte des champs plutôt que la structure visuelle complète de la page. Les temporisations fixes sont évitées au profit d’assertions sur l’état attendu.

## Périmètre

| Fonctionnalité | Contrôles principaux |
| --- | --- |
| Connexion | Identifiants valides, invalides et champs obligatoires |
| Mot de passe oublié | Accès au formulaire, soumission, annulation et validations |
| Déconnexion | Fin de session et protection des pages après retour arrière |
| Utilisateurs | Recherche par nom, rôle et statut |
| Création d’un utilisateur | Création avec des données valides |

La suite contient **21 tests Cypress** répartis dans cinq fichiers de spécification.

## Livrables

Les documents de test manuel sont disponibles dans [`manual/Sprint 1-Authentication & User Management`](manual/Sprint%201-Authentication%20&%20User%20Management/) :

- User Stories
- Cas de test
- Rapport d’exécution

Les scénarios automatisés se trouvent dans [`automation/cypress/e2e/Sprint 1-Authentication & User Management`](automation/cypress/e2e/Sprint%201-Authentication%20&%20User%20Management/).

## Stack

- Cypress 15
- JavaScript
- Node.js et npm
- Google Chrome

## Structure

```text
.
├── manual/
│   └── Sprint 1-Authentication & User Management/
├── automation/
│   ├── cypress/e2e/
│   │   └── Sprint 1-Authentication & User Management/
│   ├── cypress/fixtures/
│   ├── cypress/support/
│   ├── cypress.config.js
│   └── package.json
└── docs/images/
```

## Note sur l’environnement

Les tests ciblent la démonstration publique d’OrangeHRM. Les données et la disponibilité de cet environnement sont gérées par OrangeHRM et peuvent évoluer indépendamment du projet.

---
name: qa-testing
description: Définir, structurer et vérifier la stratégie complète de tests (unitaires, intégration, end-to-end) et la Continuous Integration (CI / Quality Gates) sur les projets web Next.js et Symfony. Utiliser systématiquement lors de la conception, de l'implémentation ou de la revue qualité d'une fonctionnalité ou d'une Pull Request.
---

# Stratégie QA, Tests et Continuous Integration (CI)

Ce skill impose la couverture de tests et la conformité CI sur l'ensemble des livrables web du dépôt.

## 1. Pyramide de tests obligatoire

Toute fonctionnalité ou livraison applicative doit couvrir quatre niveaux complémentaires :

### A. Tests unitaires
- **Périmètre :** fonctions pures, validateurs d'entrées, règles métier et services isolés.
- **Isolation :** aucune dépendance au DOM, aux composants d'affichage, au réseau externe ni à une base de données réelle (utiliser des doublures / mocks explicites pour les ports externes).
- **Convention :** un fichier de test miroir par module métier critique, nommage descriptif des cas nominaux et des cas limites (entrées invalides, valeurs nulles, erreurs attendues).

### B. Tests d'intégration
- **Périmètre :** interactions réelles entre les services métier, les routes API / contrôleurs HTTP et la couche d'accès aux données (Prisma / PostgreSQL ou Doctrine / PostgreSQL).
- **Données :** base de test isolée, réinitialisée ou exécutée en transaction annulée entre les scénarios ; vérification des contraintes d'intégrité, des codes de retour HTTP et de la validation des entrées.
- **Sécurité :** vérifier l'absence de fuite technique dans les messages d'erreur en environnement de production et le contrôle des permissions sur les routes sensibles.

### C. Tests end-to-end (E2E)
- **Périmètre :** parcours utilisateurs critiques de bout en bout dans un navigateur réel (navigation principale, soumission de formulaires, parcours d'authentification ou de création/consultation métier, états d'erreur visibles).
- **Exécution locale :** documenter systématiquement dans le projet la commande exacte permettant de lancer la suite E2E en local (ex. Playwright) et les prérequis d'environnement (`.env.local` non versionné).

### D. Continuous Integration (CI / Quality Gates)
- **Pipeline GitHub Actions :** vérifier que `.github/workflows/quality-gate.yml` (ou équivalent) exécute automatiquement sur chaque Pull Request :
  1. Le contrôle statique et le linting (ESLint pour Next.js ; PHPStan / PHP-CS-Fixer pour PHP/Symfony).
  2. La vérification de build complet (`npm run build` ou build Symfony).
  3. L'audit de sécurité et la détection de secrets (zéro secret en dur, audit des dépendances).
  4. L'exécution automatisée des suites de tests disponibles (unitaires, intégration et E2E lorsque configurés).

## 2. Règles strictes d'architecture et de sécurité liées à la testabilité

- **Séparation des responsabilités :** aucune requête base de données (Prisma ou Doctrine) directement dans un contrôleur HTTP ou un composant d'affichage ; isoler la logique dans des services dédiés pour la rendre testable unitairement.
- **Zéro secret en dur :** aucune clé API, jeton ou mot de passe dans les fichiers de test, fixtures ou workflows CI ; utiliser exclusivement des variables d'environnement ou des valeurs factices explicites en test.
- **Livrables complets :** produire chaque fichier de test ou de configuration CI en entier, sans troncature ni commentaire du type « reste du code inchangé ».

## 3. Format de rapport QA attendu

Lors d'un audit ou d'une génération de plan QA, structurer la sortie selon les quatre rubriques suivantes :
1. **Couverture unitaire :** modules testés, cas nominaux et cas limites couverts.
2. **Couverture d'intégration :** routes, services et interactions base de données vérifiés.
3. **Scénarios end-to-end (E2E) :** parcours utilisateurs critiques et commande d'exécution locale.
4. **Conformité CI / Quality Gates :** état du pipeline GitHub Actions, commandes vérifiées et éventuels points bloquants avant merge.

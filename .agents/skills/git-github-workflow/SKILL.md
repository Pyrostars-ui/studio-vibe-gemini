---
name: git-github-workflow
description: Utiliser lors de la création de branches, d'Issues GitHub, de Pull Requests, de fusions vers develop ou main, ou de gestion de versions/releases pour appliquer strictement le workflow Git et GitHub du projet.
---

# Workflow Git et GitHub

<objectif>
Maintenir un historique Git propre, traçable par Issues/PR et protégé contre toute fusion ou publication non validée.
</objectif>

<conventions>
- **Commits** : Conventional Commits (`type(portée): description`, ex. `feat(auth): ajouter la connexion`, `fix(panier): corriger le calcul`).
- **Branches** : nommage typé en `kebab-case` incluant le numéro d'issue si applicable (`feat/12-gestion-panier`, `fix/...`, `hotfix/...`, `refactor/...`, `docs/...`, `chore/...`).
- **Versions** : Semantic Versioning (`vMAJEUR.MINEUR.CORRECTIF`) pour les tags et Releases GitHub.
</conventions>

<procedure>
1. **Cadrage par Issue GitHub**
   - Créer une Issue GitHub avant d'ouvrir la Pull Request correspondante (sauf micro-tâche purement technique/automatisée comme une mise à jour mineure de dépendance).

2. **Cycle de vie des branches**
   - Arborescence : `main` → `develop` → branche de travail (`feat/...`, `fix/...`, etc.).
   - Toujours ouvrir les branches de travail depuis `develop`.
   - Ne jamais commiter directement sur `main` (en dehors du commit initial de création du projet).

3. **Pull Request et fusion**
   - Lier systématiquement l'Issue à la Pull Request (ex. `Closes #<numéro>`).
   - Fusionner vers `develop` uniquement lorsque le résultat fonctionnel est validé et que 100 % des contrôles du skill `quality-security-gate` sont au vert.
   - Interdiction de merger `develop` dans `main` tant que tous les tests (unitaires, intégration), contrôles sécurité/OWASP et linters ne sont pas au vert.

4. **Validation avant publication**
   - Demander obligatoirement une validation explicite de l'utilisateur avant tout `git push`, toute publication ou tout déploiement.
</procedure>

<sortie_attendue>
Indiquer clairement la branche active, le numéro d'Issue/PR lié, et demander la validation explicite de l'utilisateur avant tout `git push` ou fusion vers `main`.
</sortie_attendue>

---
name: init-web-project
description: Utiliser lors de la création ou l'initialisation d'un nouveau projet web Symfony (PHP) ou Next.js (JavaScript) en l'absence de dossier .git ou de dépôt distant, afin de configurer la stack, les linters, les tests, la sécurité et l'infrastructure Git/GitHub.
---

# Initialisation d'un projet web (Symfony ou Next.js)

<objectif>
Mettre en place immédiatement une infrastructure technique, qualité, sécurité et Git/GitHub conforme aux conventions du projet avant tout développement fonctionnel.
</objectif>

<preconditions>
- Vérifier avec les outils que le dossier `.git` et le dépôt distant n'existent pas encore.
- Identifier la stack cible : **Stack A (PHP / Symfony)** ou **Stack B (JavaScript / Next.js)**.
- Ne jamais lire, créer avec des secrets en dur, ni versionner `.env.local` ou tout fichier contenant des clés/identifiants.
</preconditions>

<procedure>
Exécuter les étapes suivantes dans l'ordre exact :

1. **Installer et configurer l'outillage obligatoire de la stack**
   - **Si Stack A (PHP / Symfony)** :
     - Socle : PHP, Composer, FrankenPHP, Symfony, Twig, Bootstrap.
     - Installer et configurer : Intelephense, PHP-CS-Fixer, PHPStan, PHPUnit.
     - Vérifier que les linters, l'analyse statique, PHPUnit et `composer audit` s'exécutent au vert.
   - **Si Stack B (JavaScript / Next.js)** :
     - Socle : Next.js App Router (`src/app`), React en JavaScript pur (`.js`/`.jsx`), Prisma ORM (PostgreSQL par défaut), `.module.css`, Bootstrap.
     - Installer et configurer : ESLint avec `eslint-config-next` / `eslint-config-next/core-web-vitals` (règles Next.js, React et React Hooks) et la suite de tests (unitaires, intégration, régression).
     - Vérifier qu'ESLint, les tests et `npm audit` s'exécutent au vert.

2. **Sécuriser le `.gitignore` avant toute indexation**
   - Vérifier la présence d'un `.gitignore` strict excluant obligatoirement : `.env.local`, `.env.*.local`, `.envrc`, clés privées, certificats, dépendances (`vendor/`, `node_modules/`), artefacts de build et répertoires de logs.

3. **Initialiser le dépôt local et les modèles GitHub**
   - Exécuter `git init -b main`.
   - Placer `AGENTS.md` à la racine du dépôt.
   - Créer les modèles `.github/ISSUE_TEMPLATE/` et `.github/pull_request_template.md`.

4. **Créer le commit initial et le dépôt distant**
   - Vérifier le diff complet pour garantir l'absence de tout secret.
   - Créer le commit initial sur `main` : `chore(init): initialiser la structure du projet`.
   - Créer le dépôt GitHub distant (via `gh repo create` ou l'outil GitHub disponible) et pousser `main`.

5. **Préparer la branche de travail `develop`**
   - Créer la branche `develop` depuis `main` (`git checkout -b develop`).
   - Pousser `develop` sur `origin` et rester positionné sur `develop` comme branche de travail par défaut.
</procedure>

<sortie_attendue>
Rapporter de manière factuelle :
- La stack configurée et la liste des outils installés avec leur statut réel (au vert).
- L'URL du dépôt GitHub créé et la confirmation que `main` et `develop` sont synchronisées.
- Tout élément manquant ou bloquant avec sa sortie réelle d'erreur.
</sortie_attendue>

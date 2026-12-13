# AGENTS.md — Règles d'ingénierie du projet

> Niveau dépôt. Les règles globales machine (délégation, sous-agents, second cerveau, hooks `~/.vibe/hooks.toml`) vivent dans `~/.vibe/AGENTS.md` et ne sont pas redites ici.

## 1. Sécurité absolue

- **Zéro secret en dur** dans tout fichier versionné (`.env`, `Dockerfile`, `docker-compose.yml`, templates, configurations), même temporairement ou en fallback.
- Secrets exclusivement via variables d'environnement système/hébergeur ou `.env.local` non versionné (ne jamais exposer de secret via `NEXT_PUBLIC_`).
- Ne jamais lire, modifier ou dupliquer `.env`, `.env.local`, `.env.*.local`, `.envrc`, clés privées ou certificats (bloqué par `guard-env`). Aucun `chmod 777`.
- Masquer toute valeur sensible en sortie terminal ; isoler les logs dans des répertoires non versionnés.
- **Validation humaine obligatoire** avant toute publication, déploiement, migration destructive, modification de systèmes partagés, suppression destructive ou `git push` (hors initialisation initiale d'un nouveau dépôt).

## 2. Périmètre et communication

- Hiérarchie : sécurité > robustesse > lisibilité > simplicité > rétrocompatibilité > performances.
- Périmètre strict : livrer exactement la demande réelle, sans la réduire ni l'élargir. En cas de blocage, terminer le reste et indiquer précisément ce qui manque.
- Édition disque : diff minimal. Réponse en chat : fichier complet prêt à l'emploi, sans troncature.
- Communication directe, concise, technique et factuelle. Ne jamais affirmer l'état de l'environnement de mémoire : vérifier avec les outils avant d'affirmer ; signaler toute donnée non vérifiée.

## 3. Sécurité applicative (OWASP)

- Valider et assainir toutes les entrées à la frontière de confiance.
- Moindre privilège ; vérifier authentification et permissions de chaque action sensible.
- Protections systématiques contre XSS, CSRF, SSRF, injections et expositions de données.
- Requêtes préparées ou méthodes paramétrées de l'ORM (Doctrine, Prisma) exclusivement — jamais de concaténation.
- Erreurs sans fuite technique ni stack trace en production.

## 4. Architecture, séparation HTML/CSS/JS et CSS

- **Zéro code spaghetti** : fonctions courtes à responsabilité unique, pas de duplication de logique métier, aucune requête BDD dans un contrôleur HTTP ou un composant d'affichage.
- Composants modulaires réutilisables (partials/composants Twig côté Symfony, composants React côté Next.js).
- **Symfony** : balisage `.html.twig`, styles `.css`/`.scss`, scripts `.js`. Zéro balise `<style>`/`<script>` inline, zéro attribut `style=`/`onclick=`.
- **Next.js (`src/app`)** : JSX en JavaScript pur (`.js`/`.jsx`), styles exclusivement en `.module.css`, logique métier et accès Prisma isolés dans des services dédiés.
- **Bootstrap en priorité** + **BEM** (`bloc__element--modificateur`) pour toute classe CSS personnalisée.
- Ordre CSS : `base/reset` → `layout` → `composants BEM` → `états/utilitaires` (ou l'ordre déjà établi dans le fichier existant).
- Commentaires en français, factuels et concis, uniquement pour le « pourquoi » (règle métier, contrainte, choix d'architecture, cas limites, contrats publics).

## 5. Stacks de référence

- **Stack A — PHP / Symfony** : PHP, Composer, FrankenPHP, Twig, Bootstrap. Outils obligatoires : PHP-CS-Fixer, PHPStan, PHPUnit, `composer audit`.
- **Stack B — JavaScript / Next.js** : App Router (`src/app`), React `.js`/`.jsx`, Prisma (PostgreSQL par défaut), `.module.css`, Bootstrap. Outils obligatoires : ESLint (`eslint-config-next`), suite de tests, `npm audit`.

## 6. Interdictions strictes

1. Interdit de faire du code spaghetti.
2. Interdit d'ignorer ou contourner un linter, un test ou un contrôle de sécurité.
3. Interdit de commiter un travail incomplet ou si un seul contrôle qualité/sécurité échoue.
4. Interdit de commiter directement sur `main` (hors commit d'initialisation) ; interdiction de merger `develop` dans `main` sans validation 100 % au vert.
5. Ne jamais arrêter un processus non démarré par l'agent.
6. Ne jamais exécuter `git push` sans validation explicite de l'utilisateur (hors initialisation initiale de `main` et `develop`).

## 7. Workflow Git/GitHub et skills

- **Skills embarquées** (voir `.agents/skills/`) : `/init-web-project` à la création d'un projet, `/quality-security-gate` avant validation et commit, `/git-github-workflow` pour branches, Issues, PR et releases.
- Commits *Conventional Commits* (`<type>(<scope>): <description ≤ 72 car. sans point final>`) ; branches typées en kebab-case (`feat/12-...`, `fix/...`, `chore/...`) depuis `develop` ; tags SemVer.
- Toute tâche passe par une Issue (templates `.github/ISSUE_TEMPLATE/`) ; la PR contient `Closes #<numéro>` et suit le `pull_request_template.md`.
- Flux : `main` → `develop` → branche de travail → PR vers `develop` (Quality Gate (Verdict) au vert + revue Code Owners) → merge `develop` vers `main` uniquement au vert.

## 8. Hooks actifs et anti-contournement

> Cette section documente les mécanismes de verrouillage ; elle ne se contourne pas, elle se respecte.

Les 5 hooks Vibe suivants sont actifs en mode `strict = true` (`~/.vibe/hooks.toml`, `timeout = 2.0`) et s'appliquent transitivement aux sous-agents :

| Hook | Type | Cible | Bloque |
|---|---|---|---|
| `guard-commit-conventional` | `pre_tool` sur `bash` | `git add -A`/`.`/`.env`/`*.bak`/`*.orig` ; impose les commits conventionnels (types : `feat, fix, refactor, chore, ci, docs, test, security`) |
| `guard-env` | `pre_tool` sur `read_file`/`write_file`/`edit`/`grep`/`bash` | tout accès à `.env`, `.envrc`, `secrets/` (chemin ou commande) |
| `guard-secrets` | `post_agent` | patterns de secrets (clés API, tokens, mots de passe) dans les sorties |
| `guard-bypass` | `pre_tool` sur `bash` | `--no-verify`/`-n` sur `commit`/`merge`/`cherry-pick`/`rebase`, toute modification de `core.hooksPath`, `HUSKY=0`, `LEFTHOOK=0`, `SKIP=...` |
| `guard-infra` | `pre_tool` sur `write_file`/`edit`/`bash` | toute modification de `.githooks/`, `.github/workflows/`, `.git/config` ou `~/.vibe/` (y compris `hooks.toml` et les hooks eux-mêmes) — anti-contournement : l'agent ne peut pas affaiblir ses propres garde-fous |

**Règle absolue :** aucune commande visant à désactiver, surcharger ou contourner un hook (Git ou Vibe) n'est autorisée. `git status`, `git log`, `git merge develop` (sans option de contournement) et les commits conventionnels normaux restent autorisés. Toute tentative de contournement est bloquée physiquement (`exit 1`) et journalisée.

Côté dépôt, le même verrouillage existe en couches supplémentaires :

- **`.githooks/pre-commit`** (activé via `make setup-hooks`) : bloque (`exit 1`) les fichiers sensibles indexés (`.env*`, `secrets/`, `*.pem`, `*.key`, `id_rsa*`), l'absence des outils obligatoires (`vendor/bin/php-cs-fixer`, `vendor/bin/phpstan`, `vendor/bin/phpunit` côté PHP/Symfony ; `eslint` côté Node.js) et l'absence d'un script `test` valide dans `package.json` ; exécute ensuite `php -l`, PHP-CS-Fixer (dry-run), PHPStan, PHPUnit, ESLint et `npm test`.
- **`.github/workflows/quality-gate.yml`** : rejoue la même gate en CI, couplée au ruleset GitHub `quality-gate` sur `develop`/`main` (PR obligatoire, status check « Quality Gate (Verdict) » requis, revue Code Owners obligatoire, push direct interdit).
- **`.github/CODEOWNERS`** : impose la revue du propriétaire (`@PyroStars-UY`) sur `/.github/`, `/.githooks/`, `AGENTS.md`, `.gitattributes`, `Makefile` et les configurations d'analyse/formatage/tests (`phpstan.neon*`, `.php-cs-fixer*`, `phpunit.xml*`, `eslint.config.*`, `composer.json`, `package.json`). Le ruleset est appliqué via `make setup-github-rules` (GitHub ne copie pas les règles d'un Template Repository).

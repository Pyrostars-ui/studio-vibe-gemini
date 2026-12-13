# Section E — Anti-contournement (extrait canonique pour AGENTS.md projet)

> À placer dans tout `AGENTS.md` de dépôt, en section « Hooks actifs et anti-contournement ».
> Cette section documente les mécanismes de verrouillage ; elle ne se contourne pas, elle se respecte.

## E. Hooks actifs et interdiction de contournement

Les 5 hooks Vibe suivants sont actifs en mode `strict = true` (`~/.vibe/hooks.toml`, `timeout = 2.0`) et s'appliquent transitivement aux sous-agents :

| Hook | Type | Cible | Bloque |
|---|---|---|---|
| `guard-commit-conventional` | `pre_tool` sur `bash` | `git add -A`/`.`/`.env`/`*.bak`/`*.orig` ; impose les commits conventionnels `<type>(<scope>): <description ≤ 72 car. sans point final>` (types : `feat, fix, refactor, chore, ci, docs, test, security`) |
| `guard-env` | `pre_tool` sur `read_file`/`write_file`/`edit`/`grep`/`bash` | tout accès à `.env`, `.envrc`, `secrets/` (chemin ou commande) |
| `guard-secrets` | `post_agent` | patterns de secrets (clés API, tokens, mots de passe) dans les sorties |
| `guard-bypass` | `pre_tool` sur `bash` | `--no-verify`/`-n` sur `commit`/`merge`/`cherry-pick`/`rebase`, toute modification de `core.hooksPath`, `HUSKY=0`, `LEFTHOOK=0`, `SKIP=...` |
| `guard-infra` | `pre_tool` sur `write_file`/`edit`/`bash` | toute modification de `.githooks/`, `.github/workflows/`, `.git/config` ou `~/.vibe/` (y compris `hooks.toml` et les hooks eux-mêmes) — anti-contournement : l'agent ne peut pas affaiblir ses propres garde-fous |

**Règle absolue :** aucune commande visant à désactiver, surcharger ou contourner un hook (Git ou Vibe) n'est autorisée. `git status`, `git log`, `git merge develop` (sans option de contournement) et les commits conventionnels normaux restent autorisés. Toute tentative de contournement est bloquée physiquement (`exit 1`) et journalisée.

Côté dépôt, le même verrouillage existe en deux couches supplémentaires :

- **`.githooks/pre-commit`** (activé via `git config core.hooksPath .githooks`) : bloque (`exit 1`) les fichiers sensibles indexés (`.env*`, `secrets/`, `*.pem`, `*.key`, `id_rsa*`), l'absence des outils obligatoires (`vendor/bin/php-cs-fixer`, `vendor/bin/phpstan`, `vendor/bin/phpunit` côté PHP/Symfony ; `eslint` côté Node.js) et l'absence d'un script `test` valide dans `package.json` ; exécute ensuite `php -l`, PHP-CS-Fixer (dry-run), PHPStan, PHPUnit, ESLint et `npm test`.
- **`.github/workflows/quality-gate.yml`** : rejoue la même gate en CI (exit 1 si outil manquant ou script test absent), couplée au ruleset GitHub `quality-gate` sur `develop`/`main` (PR obligatoire, status check « Quality Gate (Verdict) » requis, revue Code Owners obligatoire, push direct interdit).
- **`.github/CODEOWNERS`** : impose la revue du propriétaire (`@PyroStars-UY`) sur `/.github/`, `/.githooks/`, `AGENTS.md`, `.gitattributes`, `Makefile` et les configurations d'analyse/formatage/tests (`phpstan.neon*`, `.php-cs-fixer*`, `phpunit.xml*`, `eslint.config.*`, `composer.json`, `package.json`). Le ruleset est appliqué automatiquement via `make setup-github-rules` (GitHub ne copie pas les règles d'un Template Repository).

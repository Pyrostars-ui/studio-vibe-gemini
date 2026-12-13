# Template de projet — socle de verrouillage

Template Repository GitHub prêt à l'emploi pour les stacks **PHP/Symfony (FrankenPHP)** et **JS/Next.js (App Router)**, avec PostgreSQL par défaut.

Aucune règle ne repose sur la bonne volonté : chaque standard est imposé par un mécanisme bloquant (`exit 1`) à 4 niveaux — hooks Vibe (`~/.vibe/hooks.toml`, 5 hooks stricts), pre-commit local (`.githooks/pre-commit`), CI (`.github/workflows/quality-gate.yml`) et ruleset GitHub (`quality-gate` sur `main`/`develop`), plus `.github/CODEOWNERS` pour la revue obligatoire des fichiers de verrouillage.

## Après chaque « Use this template » — 3 commandes obligatoires

```bash
# 1. Active le hook pre-commit local (à la racine du nouveau dépôt)
make setup-hooks

# 2. Crée et pousse la branche de travail develop
git switch -c develop
git push -u origin develop

# 3. Applique le ruleset GitHub (GitHub ne copie pas les règles d'un template) :
#    Quality Gate (Verdict) requis + revue Code Owners sur main et develop
make setup-github-rules
```

> `make setup-github-rules` nécessite la CLI `gh` authentifiée (`gh auth login`) avec les droits admin sur le nouveau dépôt.

## Contenu du socle

```text
├── AGENTS.md                          # règles du projet (section anti-contournement incluse)
├── .gitattributes                     # eol=lf sur .githooks/* et *.sh (anti-CRLF Windows/WSL2)
├── .gitignore                         # strict : .env*, secrets/, vendor/, node_modules/, .next/, var/, logs
├── .githooks/pre-commit               # gate locale (propreté index, sensibles, outils, linters, tests)
├── .github/
│   ├── CODEOWNERS                     # revue propriétaire obligatoire sur le socle
│   ├── ruleset-quality-gate.json      # ruleset appliqué par `make setup-github-rules`
│   ├── pull_request_template.md       # checklist PR (Closes #, zéro secret, linters/tests au vert)
│   ├── ISSUE_TEMPLATE/                # config.yml + bug_report.yml + feature_request.yml
│   └── workflows/quality-gate.yml     # CI 5 jobs + Quality Gate (Verdict)
└── Makefile                           # setup-hooks / setup-github-rules / setup
```

## Côté poste de travail (une fois par machine)

`~/.vibe/hooks.toml` + `~/.vibe/hooks/*.py` : 5 hooks `strict = true` — `guard-commit-conventional`, `guard-env`, `guard-secrets`, `guard-bypass`, `guard-infra` (bloque toute modification de `.githooks/`, `.github/workflows/`, `.git/config`, `~/.vibe/`).

## Workflow

1. Issue obligatoire (templates fournis) → branche `feat/...`, `fix/...`, etc. depuis `develop`.
2. Commits *Conventional Commits* ; pre-commit local bloque en amont.
3. PR vers `develop` : checklist + `Quality Gate (Verdict)` au vert + revue Code Owners.
4. Merge `develop` → `main` uniquement quand tout est au vert.

.PHONY: setup-hooks setup-github-rules setup

setup-hooks:
	git config --local core.hooksPath .githooks
	chmod +x .githooks/pre-commit

# Applique le ruleset "quality-gate" sur main et develop :
# Quality Gate (Verdict) requis + revue Code Owners obligatoire.
# GitHub ne copie PAS les règles d'un Template Repository : cette cible
# est donc à lancer manuellement après chaque "Use this template".
setup-github-rules:
	@REPO=$$(gh repo view --json nameWithOwner -q .nameWithOwner); \
	ID=$$(gh api "repos/$$REPO/rulesets" --jq '[.[] | select(.name=="quality-gate") | .id][0]' 2>/dev/null); \
	if [ -n "$$ID" ]; then \
		echo "Mise à jour du ruleset quality-gate (id=$$ID) sur $$REPO"; \
		gh api -X PUT "repos/$$REPO/rulesets/$$ID" --input .github/ruleset-quality-gate.json; \
	else \
		echo "Création du ruleset quality-gate sur $$REPO"; \
		gh api -X POST "repos/$$REPO/rulesets" --input .github/ruleset-quality-gate.json; \
	fi

setup: setup-hooks setup-github-rules

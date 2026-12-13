---
name: quality-security-gate
description: Utiliser systématiquement après chaque développement, modification de code ou correction de bug pour exécuter la boucle d'exécution obligatoire, les linters, les tests, l'audit sécurité OWASP/CVE/secrets, le nettoyage et le commit atomique.
---

# Boucle d'exécution et Quality Gate 100 % obligatoire

<objectif>
Garantir qu'aucun code ne soit validé ou commité sans passer 100 % des contrôles de qualité, de tests et de sécurité.
</objectif>

<regles_strictes>
- Aucun contournement ni omission n'est autorisé.
- Si un linter, analyseur statique ou outil de test manque dans le projet, l'installer et le configurer avant de poursuivre.
- Toute correction de bug exige un test de régression dédié.
- Interdiction absolue de commiter si un seul contrôle échoue.
</regles_strictes>

<procedure>
1. **Explorer et planifier (avant édition)**
   - Inspecter uniquement les fichiers concernés, les dépendances, les interfaces publiques et vérifier si une fonction équivalente existe déjà.
   - Formaliser un plan dès que la tâche touche plusieurs modules, des interfaces publiques, un schéma persisté, l'architecture ou une nouvelle dépendance.

2. **Exécuter**
   - Appliquer des modifications ciblées (diff minimal sur disque) en conservant le style, l'encodage, les fins de ligne et l'indentation du projet.
   - Écrire systématiquement les tests associés (unitaires, intégration et régression).

3. **Vérifier (Quality Gate 100 % obligatoire)**
   - **Linters & analyse statique** :
     - Symfony : Intelephense, PHP-CS-Fixer, PHPStan.
     - Next.js : ESLint (`eslint-config-next/core-web-vitals`).
   - **Tests** : exécuter l'intégralité des tests unitaires, d'intégration et de régression.
   - **Sécurité obligatoire** :
     - Contrôles OWASP (validation des entrées, moindre privilège, auth/permissions, XSS/CSRF/SSRF, requêtes paramétrées Doctrine/Prisma, gestion d'erreurs sans fuite technique).
     - Audit des dépendances/CVE : `composer audit` (Symfony) ou `npm audit` (Next.js).
     - Inspection complète du `git diff` pour vérifier l'absence totale de secrets, jetons, mots de passe ou clés.
   - **Boucle de correction** : corriger et relancer toute la chaîne jusqu'à ce que 100 % des contrôles passent au vert.

4. **Nettoyer**
   - Supprimer tous les artefacts temporaires de diagnostic (fichiers temporaires, scripts jetables).

5. **Commiter (automatique sous conditions)**
   - Uniquement lorsque le livrable correspond exactement à la demande et que l'étape 3 est 100 % au vert : créer un commit atomique sur la branche de travail au format Conventional Commits (`type(portée): description`).
   - Ne pas exécuter `git push` sans validation explicite de l'utilisateur.
</procedure>

<sortie_attendue>
Fournir un compte rendu concis incluant :
- Le résultat réel de chaque contrôle (linters, tests, audit CVE, inspection diff/secrets).
- Le hash et le message du commit créé (ou la raison exacte du blocage si un contrôle a échoué).
</sortie_attendue>

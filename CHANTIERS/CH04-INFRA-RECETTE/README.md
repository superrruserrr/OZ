# CH04-INFRA-RECETTE

**Session pilote** : _à créer par le superviseur (vague 2)_
**Superviseur** : `local_9a1216bd-f22b-4064-a080-9747947cab7e` (règles : `CHANTIERS/SUPERVISION.md`)

## Rôle et périmètre

CI et dépendances (Dependabot), hébergement de test et de production 0.8c/d (Scaleway Paris, Terraform), surveillance 0.9, recette et tests de charge 1.17, mise en production 1.18 (`release → main`).

## Dossiers et fichiers du chantier

- `infra/` (Terraform, docker), `.github/workflows/`, `docs/ci.md`, `docs/runbooks/`, `trivy*.yaml`

## Sessions historiques (ne plus relancer, y chercher le contexte)

- `local_99610562-44da-4422-a22f-13c23a9a1d1f` Discussion latérale (installation des skills, CI et fondations, nuit du 10-11 novembre)

## État (2026-12-20, audit du superviseur)

- PR Dependabot ouvertes : **106** (6 jobs verts, prête), **105** (npm, 57 mises à jour, 3 jobs rouges), **101** (docker, 4 jobs rouges). PR 100 fermée.
- 0.8c/d et 0.9 : ⬜ ; dépendent de la fin de 1.19 (CH01, CH03).

## File de tâches

1. Fusionner la PR 106 en squash (6 jobs verts).
2. Diagnostiquer 105 et 101 (`/diagnose`) : découper ou corriger, sans montée de version majeure risquée avant la recette.
3. `/plan-phase 0.8c` (hébergement de test) : coûts mensuels chiffrés → « En attente du fondateur ».

## En attente du fondateur

- Accord sur le coût mensuel de l'hébergement de test et de production (Scaleway).
- Tout merge vers `main` / `release/*` et le déploiement en production.

## Journal

- 2026-12-20 : chantier créé par le superviseur.

# CH04-INFRA-RECETTE

**Session pilote** : session « CH04-INFRA-RECETTE » lancée par le superviseur le 2026-12-21 (identifiant dans `list_sessions`)
**Superviseur** : `local_9a1216bd-f22b-4064-a080-9747947cab7e` (règles : `CHANTIERS/SUPERVISION.md`)

## Rôle et périmètre

CI et dépendances (Dependabot), hébergement de test et de production 0.8c/d (Scaleway Paris, Terraform), surveillance 0.9, recette et tests de charge 1.17, mise en production 1.18 (`release → main`).

## Dossiers et fichiers du chantier

- `infra/` (Terraform, docker), `.github/workflows/`, `docs/ci.md`, `docs/runbooks/`, `trivy*.yaml`

## Sessions historiques (ne plus relancer, y chercher le contexte)

- `local_99610562-44da-4422-a22f-13c23a9a1d1f` Discussion latérale (installation des skills, CI et fondations, nuit du 10-11 novembre)

## État (2026-12-21, reprise du pilote)

- Job CI `security` réparé : vite 8.3.5 → 8.3.8 (GHSA-p4f5-76q4-ffq7, critique), PR #108 fusionnée en squash après 6 jobs verts.
- PR 106 (github-actions) : fusionnée le 2026-12-21.
- PR 101 (docker) : diagnostiquée (base périmée, commit Dependabot refusé par commitlint, `DEPENDENCIES.md` non mis à jour) ; remplacée par la PR #110, fusionnée en squash (mêmes images + DEPENDENCIES.md).
- PR 105 (npm, 57 montées) : 3 majeures (Storybook 11 casse toutes les stories, jsdom 31, @hookform/resolvers 7) ; `dependabot.yml` limite désormais le groupe aux mineures/correctifs (PR #110), chaque majeure aura sa PR.
- Plan 0.8c rédigé (`phase0.8c_plan.md`, ignoré par git ; copie dans les notes du superviseur) : 6 tâches, coût de la recette ~84 €/mois HT (Redis managé) ou ~49 €/mois (Redis en conteneur).
- 0.8c/d et 0.9 : ⬜ ; attendent la fusion de 1.19 et l'accord sur le coût.
- Constat local : 6 tests unitaires (web profile-form, espace-pages, error ; api player-photo.controller) échouent sur ce poste, aussi sur `develop` ; verts en CI.

## File de tâches

1. Avec le oui du fondateur, fermer #101 et #105 (Dependabot recréera des PR conformes).
2. Traiter une par une les majeures npm que Dependabot ouvrira (Storybook 11 en dernier, lot dédié).
3. À l'accord du fondateur et après 1.19 : `/execute-phase 0.8c` (0.8ca Terraform → 0.8cb Coolify → 0.8cc DNS et email).
4. `/plan-phase 0.8d` puis 0.9.

## En attente du fondateur

- **Coût mensuel de la recette** : ~84 €/mois HT avec Redis managé (`RED1-MICRO` ~35 €), ou ~49 €/mois avec Redis en conteneur Coolify (TD-009 laissait le choix) ; + domaine ~10-15 €/an. Détail dans le plan 0.8c.
- **Nom de domaine** de la recette et de la production (aucun dans le dépôt).
- **Fermer les PR Dependabot #101 et #105** (remplacées par #110 et le nouveau découpage).
- Accord sur le coût de la production (à chiffrer en 0.8d, tailles §10.3).
- Tout merge vers `main` / `release/*` et le déploiement en production.

## Journal

- 2026-12-20 : chantier créé par le superviseur.
- 2026-12-21 : reprise du pilote — #108 (vite) fusionnée, `security` relancé sur #107 (branche mise à jour), #101 remplacée par #110, #105 diagnostiquée, plan 0.8c chiffré.

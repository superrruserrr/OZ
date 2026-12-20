# CH01-ESPACE-JOUEUR

**Session pilote** : `local_7372cead-7666-42a4-9a4c-1c5f71810dbe` (worktree `festive-bhabha-6aa7ed`)
**Superviseur** : `local_9a1216bd-f22b-4064-a080-9747947cab7e` (règles : `CHANTIERS/SUPERVISION.md`)

## Rôle et périmètre

Lot 1.19c (espace joueur v3 : recherche, profil modifiable, photos, démo locale), écrans de 1.13c (profil public) et 1.14 (recherche), tableau de bord joueur. Revue responsive et design de tout le site demandée par le fondateur le 2026-12-17.

## Dossiers et fichiers du chantier

- `apps/web/src/app/(espace)/`, composants joueur de `apps/web` et `packages/ui`
- `docs/demo-locale.md`, `scripts/` de démo, `docs/ui/`
- Plans : `phase1.19c*_plan.md` (s'ils existent), `implementation_plan.md` §1.4

## Sessions historiques (ne plus relancer, y chercher le contexte)

- `local_2ca262f8-e6a7-411a-a307-d53bdc4164db` Dashboard complet, chargement sportif, stats style PES (1.5e, dashboard v2 ; a lancé 1.7d)
- `local_72a10a97-f0cc-4126-adf3-f28506cff20c` Périmètre de mise en ligne (a orchestré 1.19c ; devient pilote CH03)

## État (2026-12-20, audit du superviseur)

- PR 91 à 99 fusionnées (recherche, profil, photos, démo, fiche en onglets). `develop` = `4d0cabb`.
- Dernière demande du fondateur restée **sans réponse** : « des PR ont échoué, le responsive ne me convient pas, revois tout le design et propose des améliorations ».
- Les PR échouées sont Dependabot (101, 105) : transférées à CH04.

## File de tâches

1. Audit responsive de toutes les pages livrées (1280, 768, 375, 320 px) avec `read_page` et captures réduites ; liste des défauts par page.
2. Propositions d'amélioration du design (courtes, chiffrées en lots) → section « En attente du fondateur ».
3. Corriger les défauts responsive objectifs (débordements, tailles tactiles, grilles cassées) : un lot `1.19ci`, PR vers `develop`.
4. Finir 1.19c dans `docs/AVANCEMENT.md` (passer la ligne v3 à ✅ quand tout est fusionné).

## En attente du fondateur

- Choix parmi les propositions de refonte design (à préparer en tâche 2).

## Journal

- 2026-12-20 : chantier créé par le superviseur.

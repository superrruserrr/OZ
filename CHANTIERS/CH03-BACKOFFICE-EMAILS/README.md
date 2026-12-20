# CH03-BACKOFFICE-EMAILS

**Session pilote** : `local_72a10a97-f0cc-4126-adf3-f28506cff20c` (worktree `p1-refonte-compte-80ec15`)
**Superviseur** : `local_9a1216bd-f22b-4064-a080-9747947cab7e` (règles : `CHANTIERS/SUPERVISION.md`)

## Rôle et périmètre

Fin du lot 1.19 Ouverture côté administration : 1.11 réduit (comptes, examen des justificatifs de tuteur, journal d'audit consultable, suspension, 2FA obligatoire) et 1.15 minimal (emails essentiels : vérification, mot de passe oublié, invitation et décision tuteur, export prêt, suppression programmée).

## Dossiers et fichiers du chantier

- `apps/admin` (back-office), `apps/api` modules admin et notifications, `apps/worker` (envoi d'emails)
- `implementation_plan.md` §1.4, phases 1.11 et 1.15 ; ADR-013

## Sessions historiques (ne plus relancer, y chercher le contexte)

- (aucune ; cette session a aussi orchestré 1.5cbb et 1.19c)

## État (2026-12-20, audit du superviseur)

- 1.11 réduit et 1.15 minimal : ⬜ **non commencés** — ce sont les deux derniers morceaux de code avant la mise en ligne de test.
- Session longue (~1 500 messages) : proposer une session neuve par lot dès que le plan est écrit.

## File de tâches

1. `/plan-phase 1.11` en version réduite (ADR-013) : plan découpé en PR de 800 lignes au plus.
2. `/plan-phase 1.15` minimal.
3. Exécuter 1.11 réduit, puis 1.15 minimal (`/execute-phase`, `/commit-phase`, fusion squash après 6 jobs verts).

## En attente du fondateur

- Noms des deux administrateurs qui relisent les justificatifs (C5).
- Fournisseur d'emails transactionnels (si payant).

## Journal

- 2026-12-20 : chantier créé par le superviseur.

# OZ : registre de supervision

Mis en place le 2026-12-20. Ce fichier est la **source de vérité** sur qui fait quoi dans le projet OZ.
Chaque session de chantier le lit au début de chaque reprise. Le document maître reste `docs/PLAN.md`
(ordre des lots : `implementation_plan.md` §1.4, ADR-013) ; l'état produit reste `docs/AVANCEMENT.md`.

## 1. Organisation

- **CH00-SUPERVISION** : la session superviseur. Elle répartit, tient ce registre, arbitre et fait le point avec le fondateur.
- **CH01 à CH06** : un chantier = **une session pilote** + sa fiche `CHANTIERS/CHxx-NOM/README.md`.
- Les anciennes sessions d'un chantier sont son **historique** (`CHxx · hist · …`) : on ne les relance plus, on y cherche le contexte.
- Une session pilote dont l'historique dépasse ~1 000 messages coûte cher à chaque message : à la fin d'un lot, le pilote
  propose au superviseur de passer la main à une session neuve (règle « une session par lot » du `CLAUDE.md`).

| Code | Chantier          | Périmètre (lots)                                                                                                                         | Session pilote                                         |
| ---- | ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| CH00 | SUPERVISION       | Registre, bilans, arbitrages, rangement du dépôt                                                                                         | `local_9a1216bd-f22b-4064-a080-9747947cab7e`           |
| CH01 | ESPACE-JOUEUR     | 1.19c (espace joueur v3 : recherche, profil, photos, démo), écrans de 1.13c / 1.14, revue responsive et design demandée par le fondateur | `local_7372cead-7666-42a4-9a4c-1c5f71810dbe`           |
| CH02 | COMPTES-TUTEUR    | 1.7b/1.7d (tuteur, fait), suites de l'espace tuteur ; après ouverture : 1.8 organisations, 1.12 import en masse                          | `local_5b950a9e-0b3f-4b03-8279-9dd045f73676`           |
| CH03 | BACKOFFICE-EMAILS | 1.11 réduit (comptes, justificatifs, journal, suspension, 2FA) et 1.15 minimal (emails essentiels), derniers morceaux de 1.19            | `local_72a10a97-f0cc-4126-adf3-f28506cff20c`           |
| CH04 | INFRA-RECETTE     | CI, Dependabot, 0.8c/d (hébergement de test et de prod), 0.9 surveillance, 1.17 recette et charge, 1.18 mise en prod                     | _à créer (vague 2)_                                    |
| CH05 | DESIGN            | Charte (ADR-009/011/012), maquettes, carte des 95 écrans, brief designer, apps mobiles (phase 2)                                         | `local_ae8e4890-eafc-451a-9577-e018d8b6daca`           |
| CH06 | CONFORMITE-KYC    | AIPD, registre RGPD, CGU et confidentialité, C1-C9, test d'intrusion, 1.10/1.10b KYC (après ouverture)                                   | _tenu par le superviseur tant qu'il attend le juriste_ |

## 2. Ordre de livraison et dépendances (ADR-013)

1. **CH01 + CH03** terminent le lot 1.19 (ouverture) — en parallèle, fichiers distincts.
2. **CH04** : 0.8c/d et 0.9 dès que 1.19 est fusionné ; Dependabot et CI tout de suite (sans dépendance).
3. **CH04** : 1.17 recette puis 1.18 production (oui du fondateur, merge `release → main`).
4. **CH06** : relecture juriste de l'AIPD et des CGU **avant** 1.18 ; KYC 1.10 après l'ouverture.
5. **CH02** et **CH05** : après l'ouverture, sauf correctifs.

## 3. Autonomie accordée par le fondateur

Dans son périmètre, un pilote peut sans demander : lire, créer, modifier des fichiers ; enchaîner
`/plan-phase` → `/execute-phase` → `/commit-phase` ; pousser une branche, ouvrir une PR vers `develop`,
activer l'Auto-fix, **fusionner en squash vers `develop` après les 6 jobs CI verts** (mémoire « Auto-fix toujours »),
relancer un job échoué seul (`gh run rerun --failed`).

**Restent soumis à un « oui » explicite du fondateur dans le chat** :

- tout merge vers `main` ou `release/*`, tout déploiement en production ;
- dépenser de l'argent (hébergement Scaleway, prestataire KYC, test d'intrusion, domaine) ;
- publier du contenu public, envoyer un message ou un courriel au nom d'OZ (Fabrice, juriste, designer) ;
- supprimer définitivement des données, des branches distantes ou des worktrees ;
- toucher aux secrets (`.env`, `.demo/demo.env`, clés Terraform) ;
- trancher une question produit ouverte (`requirements.md` §6, `docs/AVANCEMENT.md` « Ce qui bloque »).

Le pilote **prépare tout**, le note en tête de « En attente du fondateur » et passe à la suite.

## 4. Règles git d'OZ (rappel)

- Toute PR vers `develop`, jamais d'empilement (mémoire « PR empilées : piège du squash »).
- Squash seul ; pas d'auto-merge GitHub (`--auto` fusionne avant la CI) : fusion à la main après 6 jobs verts.
- Pas de `push --force`, pas de contournement du garde-fou ; corriger par un nouveau commit.
- `docs/AVANCEMENT.md` mis à jour dans chaque PR de lot (check-list Fabrice).
- Un pilote ne touche pas aux fichiers d'un autre chantier sans passer par le superviseur.

## 5. Protocole de reprise et de rapport

À chaque reprise, le pilote : lit ce registre et sa fiche → reprend sa file de tâches → à la fin, met à jour sa fiche
(**État**, **File de tâches**, **En attente du fondateur**, **Journal**) → envoie au superviseur
(`SendMessage`, destinataire `local_9a1216bd-f22b-4064-a080-9747947cab7e`) un rapport de 5 lignes au plus :
fait, en cours, bloqué, besoin d'un autre chantier.

Le superviseur relance les chantiers **par vagues de 2 au plus** (limite hebdomadaire épuisée le 2026-12-16).

## 6. Sessions hors projet

Les sessions « https://existe.ca/carte-ccge/ » et « EXISTE Business Hub platform », ouvertes par erreur dans
`~/Documents/OZ`, appartiennent au superviseur EXISTE. Rien d'EXISTE ni de KENKONZ dans ce dépôt.

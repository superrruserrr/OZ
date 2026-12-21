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

1. ~~Audit responsive (1280, 768, 375, 320 px)~~ fait le 2026-12-21 : pages publiques, authentification, espace joueur, annuaire, fiche.
2. ~~Propositions de design~~ prêtes ci-dessous (« En attente du fondateur »).
3. Lot `1.19ci` : PR 109 (contact stylé, onglets courts, annuaire à 320 px, fiche empilée au téléphone, titre du terrain) — fusionner après 6 jobs verts.
4. ~~`docs/AVANCEMENT.md`~~ : ligne 1.19c passée à ✅ dans la PR 109.
5. Après le lot : passer la main à une session neuve (celle-ci est longue).

## En attente du fondateur

Propositions de refonte, à choisir (aucune n'est codée). Taille indicative en lots d'une PR ≤ 800 lignes.

| #   | Proposition                                                                                                                         | Pourquoi                                                                                                              | Taille          |
| --- | ----------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- | --------------- |
| P1  | En-tête téléphone : sélecteur Français/English déplacé dans le menu de l'avatar ; loupe de recherche à la place                     | L'en-tête de 375 px est occupé à moitié par la langue ; la recherche (décision 1) n'est visible qu'à partir de 768 px | 1 lot           |
| P2  | Accueil de l'espace : carte « profil » en tête, compacte (photo, nom, pourcentage, un bouton), le reste en deux colonnes dès 768 px | Au téléphone, 8 cartes pleine largeur à la suite (≈ 3 écrans de 812 px) ; 3 d'entre elles sont « Bientôt »            | 1 lot           |
| P3  | Masquer au téléphone les cartes « Bientôt » (activités, statistiques, vidéos) derrière une seule ligne « À venir »                  | Elles n'apportent rien aujourd'hui et repoussent l'essentiel                                                          | ½ lot (avec P2) |
| P4  | Onglets de la fiche joueur : fondu sur le bord droit et flèche quand la liste dépasse                                               | « Mesures » est coupé à 375 px sans indice qu'on peut faire défiler                                                   | ½ lot           |
| P5  | Galerie « Mes photos » : actions dans un menu « ⋯ » par photo (Photo de profil, Retirer)                                            | Les deux boutons côte à côte passent sur deux lignes à 375 px                                                         | ½ lot           |
| P6  | Annuaire au téléphone : filtres repliés dans un bouton « Filtres (n) », résultats tout de suite visibles                            | Le formulaire prend le premier écran entier                                                                           | 1 lot           |
| P7  | Typographie : une échelle unique (titres 28/22/18, texte 16, légendes 13) appliquée aux pages de l'espace, de l'annuaire et du site | Titres de même niveau de tailles différentes d'une page à l'autre (à mesurer page par page avant le lot)              | 1 lot           |
| P8  | Contrastes : vérifier les textes « muted » et « label » sur les cartes (`surface-1/2`) au seuil AA, ajuster les jetons              | Légendes grises peu lisibles sur fond sombre à l'œil ; non mesuré à ce jour                                           | ½ lot           |

Ordre conseillé : P1 + P4 (gain immédiat, petit), puis P2 + P3, puis P6, P7, P8.

## Journal

- 2026-12-20 : chantier créé par le superviseur.
- 2026-12-21 : audit responsive par Playwright (débordement, cibles < 24 px, texte coupé) aux 4 largeurs ; 5 défauts objectifs corrigés en PR 109 (lot 1.19ci) ; 8 propositions de design en attente du fondateur. PR Dependabot transférées à CH04.

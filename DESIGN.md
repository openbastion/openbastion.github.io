# DESIGN.md — site de documentation OpenBastion

Le site suit la charte du produit, « OpenBastion Infrastructure » (ADR-0073, ADR-0075, ADR-0194 du dépôt principal ; tokens canoniques dans `web/packages/design-tokens/foundation.css`). Il n'invente pas de seconde identité : une valeur absente ici se prend dans la charte, pas dans la palette par défaut de VitePress.

Mise en œuvre : `docs/.vitepress/theme/custom.css` déclare les tokens `--ob-*` (clair dans `:root`, sombre dans `.dark`, la classe que VitePress pose) et les affecte aux variables `--vp-*` du thème par défaut. Une page ou un composant n'utilise que ces variables, jamais une couleur littérale.

## Couleurs

Contrastes calculés selon WCAG 2.1 sur le fond de la même ligne ; le seuil est 4,5:1 pour le texte.

| Rôle | Token | Clair | Sombre | Contraste (clair / sombre) |
|---|---|---|---|---|
| Fond | `--ob-bg` | `#FFFFFF` | `#0B1726` | — |
| Fond secondaire (barre latérale, blocs) | `--ob-bg-canvas` | `#F4F7FB` | `#0B1E33` | — |
| Surface surélevée (cartes) | `--ob-bg-raised` | `#FFFFFF` | `#101F32` | — |
| Texte | `--ob-text` | `#0B1F3B` | `#EAF2FC` | 16,5 / 16,0 |
| Texte secondaire | `--ob-text-muted` | `#52627A` | `#9EB0C7` | 6,2 / 8,2 |
| Texte discret | `--ob-text-subtle` | `#66768C` | `#7F93AD` | 4,6 / 5,7 |
| Bordure | `--ob-border` | `#E2E8F0` | `#26405E` | — |
| Bordure appuyée | `--ob-border-strong` | `#CBD5E1` | `#2C4A6B` | — |
| Accent : liens, bouton principal | `--ob-accent` | `#0B5ED7` | `#00D1FF` | 5,8 / 9,9 |
| Accent survolé | `--ob-accent-hover` | `#0A4FBF` | `#3CD9FF` | 7,3 / — |
| Texte sur l'accent | `--ob-on-accent` | `#FFFFFF` | `#0B1F3B` | 5,8 / 9,1 |
| Contrôle secondaire (bouton alternatif) | `--ob-control` | `#EAF0F7` | `#1B2F49` | texte 14,4 / 12,0 |
| Succès | `--ob-success` | `#047857` | `#34D399` | 5,5 / 9,4 |
| Avertissement | `--ob-warning` | `#B45309` | `#FBBF24` | 5,0 / 10,8 |
| Danger | `--ob-danger` | `#B42318` | `#F87171` | 6,6 / 6,5 |

Règles :

- Un seul accent par thème : bleu en clair, cyan en sombre. En sombre, le texte posé sur l'accent est navy, jamais blanc (ADR-0194).
- Le cyan n'apparaît pas en clair (contraste insuffisant sur blanc) ; le bleu n'apparaît pas en sombre.
- Les fonds d'avertissement (`--ob-*-soft`) servent aux blocs `tip`, `warning`, `danger` ; le texte y garde la couleur pleine (4,8:1 au minimum).

## Typographie

- **Inter** (variable, servie en local par VitePress) pour tout le texte ; **IBM Plex Mono** (Regular 400, SemiBold 600, `docs/.vitepress/theme/fonts/`, SIL OFL 1.1) pour le code et les commandes. Aucune police chargée depuis un service tiers.
- Échelle : celle de VitePress (corps 16 px, interligne 1,75 ; titres 32 / 24 / 20 px), inchangée pour garder la lisibilité des pages longues. Le héros de l'accueil garde sa taille par défaut (56 px sur grand écran).
- Graisses : 400 pour le texte, 500 pour les libellés, 600 pour les titres et les éléments actifs, 700 pour le nom du héros.

## Espacement, rayons, ombres

- Espacement : la grille de 8 px de VitePress (8, 16, 24, 32, 48, 64). La galerie et les listes de fichiers utilisent 8 et 16 px.
- Rayons : `6px` (contrôles), `8px` (blocs de code), `12px` (cartes, figures), `999px` (boutons, pastilles). Pas d'autre valeur.
- Ombres : `--ob-shadow-sm` (repos), `--ob-shadow-md` (survol d'une carte), `--ob-shadow-overlay` (menus) ; versions sombres plus opaques.

## Composants

| Composant | Repos | Survol | Focus / actif |
|---|---|---|---|
| Bouton principal | fond accent, texte sur l'accent, pastille | `--ob-accent-hover` | `--ob-accent-active` ; anneau de focus VitePress |
| Bouton alternatif | fond `--ob-control`, texte `--ob-text` | `--ob-control-hover` | idem |
| Lien | `--ob-accent`, souligné dans le texte | `--ob-accent-hover` | anneau de focus |
| Carte (fonctionnalité) | surface surélevée, bordure, rayon 12 px, icône sur `--ob-accent-soft` | bordure teintée d'accent, `--ob-shadow-md`, montée de 3 px | — |
| Figure (galerie) | fond secondaire, bordure, rayon 12 px, légende en texte secondaire | comme la carte | — |
| Pastille de fichier | bordure, texte, rayon 999 px | bordure et texte en accent | anneau de focus |
| Navigation | logo (symbole clair ou sombre) + titre, liens en texte | accent | — |

## Logo

Le symbole est celui du produit (`web/packages/ui/src/shell/AppBrandMark.tsx`) : bouclier et coche au trait (grille 24, trait 1,9, extrémités rondes) sur une tuile d'accent (rayon 1/6 du côté, icône à 50 %). Fichiers dans `docs/public/brand/` :

| Fichier | Usage |
|---|---|
| `openbastion-symbol.svg` / `-dark.svg` | Symbole seul : tuile bleue, ou cyan à trait navy sur fond sombre |
| `openbastion-symbol-small.svg` | Sous 48 px (favicon) : icône à 78 %, trait 2,5 |
| `openbastion-lockup*.svg`, `openbastion-stacked*.svg` | Logotype horizontal et empilé, « OpenBastion » en Inter 650 converti en tracés ; `-dark` sur fond sombre, `-white` sur fond d'accent |
| `openbastion-mark.svg` / `-white.svg` | Trait seul, une couleur, pour les fonds déjà colorés |

Règles : zone de protection égale à la moitié de la tuile autour du symbole ; pas de déformation, d'ombre portée hors de l'illustration animée, ni de recoloration hors des variantes ci-dessus. Les icônes d'application (`docs/public/icon-*.png`, `apple-touch-icon.png`, `maskable-512.png`) ont un fond bleu bord à bord, le système appliquant son propre masque.

## Mouvement

- Une courbe : `--ob-ease` (`cubic-bezier(0.22, 1, 0.36, 1)`), trois durées : 160 ms (couleur, bordure), 320 ms (survol des cartes), 720 ms (entrées).
- Page d'accueil : le héros monte ligne par ligne (décalage de 80 ms) ; l'illustration (`HeroMark.vue`) dessine le bouclier puis la coche, puis montre le flux opérateur → bastion → cible et des ondes d'audit en boucle lente ; cartes, titres, tableaux et figures apparaissent au défilement là où le navigateur gère `animation-timeline: view()`, et sont simplement affichés ailleurs.
- Le mouvement accompagne, il ne porte jamais d'information : sans lui, la page dit la même chose.
- `prefers-reduced-motion: reduce` coupe toutes les animations et transitions de transformation ; l'illustration s'affiche dans son état final.

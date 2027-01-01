# Système de design

Portfolio de Moussa Kathieuness Corréa, développeur full stack, mobile et IA.

- Aperçu interactif : ouvrir `design-preview.html` dans un navigateur.
- Valeurs : `design-tokens.json`. Le site les lit dans `src/app/globals.css` et `tailwind.config.ts`.
- `npm test` échoue si ces fichiers ne disent plus la même chose.

## L'idée

**La carte.** Un bon développeur explore un problème avant de construire. La sphère de l'accueil est donc parcourue de courbes de niveau, comme un relief. Trois satellites tournent autour, un par métier : web, mobile, IA. Sur grand écran, la sphère est à côté du titre ; sur tablette, elle passe derrière, assombrie et en partie hors de l'écran ; sur téléphone, elle devient un horizon : une planète qui se lève derrière les boutons, et le titre reste sur un ciel dégagé.

Tout le reste se tait pour laisser parler cette image et les textes.

## Couleurs

Bleu nuit et cyan : les deux couleurs du logo.

| Rôle | Clair | Sombre | Où |
|---|---|---|---|
| Fond (`background`) | `#F6F8FB` | `#050810` | Page |
| Panneau (`surface`) | `#FFFFFF` | `#0C1220` | Cartes, bandeaux |
| Titre (`slate-900`) | `#0F172A` | `#F1F5F9` | Titres |
| Texte (`slate-600`) | `#475569` | `#AEBBCE` | Paragraphes |
| Détail (`slate-500`) | `#58677E` | `#94A3B8` | Dates, technologies |
| Accent (`accent`) | `#0E7490` | `#67E8F9` | Liens, noms de section, fin de titre |
| Action (`cta`) | `#22D3EE` | `#22D3EE` | Bouton principal, texte `#04131A` |

Trois règles :

1. **Une seule action cyan plein par écran.** Les autres boutons sont en contour.
2. **Le violet `#8B5CF6` sert à la profondeur** : sphère, passages entre les pièces. Jamais sur un bouton ni un texte.
3. **Pas de gris Tailwind d'origine en dur.** Les classes `slate-*` s'inversent seules en sombre. Un bloc toujours sombre porte la classe `on-dark`.

Contraste minimal : 4,5:1 pour le texte, 3:1 pour les grands titres.

## Typographie

Une seule police, **Archivo**, hébergée avec le site (`src/fonts/`, licence OFL). Elle est variable en graisse et en largeur : c'est la largeur qui distingue les titres, pas une deuxième police.

| Usage | Classe | Réglage |
|---|---|---|
| Titre de page | `font-display` + `clamp()` | 36 à 72 px, gras, largeur 114 |
| Titre de section | `section-title` | 28 à 48 px, gras, largeur 114 |
| Nom de section | `eyebrow` | 14 à 16 px, demi-gras, accent, sans capitales |
| Texte | `section-lead` | 16 à 18 px |

Un titre tient en une phrase, avec un point. Son dernier membre peut passer en couleur (`accent`).

## Espace et formes

- Largeur maximale 1280 px, marges de 16 à 48 px (`container-page`).
- Sections : 64, 80 puis 112 px de haut et de bas (`section`).
- Rayons : 12 px pour ce qu'on touche, 16 px pour les panneaux, rond pour les pastilles.
- **Pas de traits.** Ni filet au-dessus d'un bloc, ni séparateur entre deux sections, ni ligne dans le fond. On groupe avec une carte (`panel`), une teinte (`bg-accent/10`) ou de l'espace.
- Entre deux cartes : 16 px, 20 px sur grand écran.
- Zone à toucher : 44 px au moins ; boutons de 48 px.
- `short:` vise les ordinateurs à écran bas (moins de 820 px de haut). Chaque pièce de l'accueil doit y tenir, sinon la visite repasse en défilement simple.

## Mouvement

| Variable | Valeur | Usage |
|---|---|---|
| `--ease-site` | `cubic-bezier(0.16, 1, 0.3, 1)` | Toutes les entrées |
| `--dur-fast` | 180 ms | Survol |
| `--dur-base` | 360 ms | Changement d'état |
| `--dur-slow` | 760 ms | Entrée d'un titre |
| `--stagger` | 45 ms | Décalage entre deux mots |

Quatre mouvements, chacun avec une raison :

1. **Les mots se lèvent** (`KineticText`) : on lit le titre dans l'ordre.
2. **Les satellites tournent lentement autour de la sphère** (`HeroScene`) : on comprend qu'il y a trois métiers. Le titre, lui, reste fixe.
3. **Les démos** (`WebDemo`, `MobileDemo`, `AgentDemo`) montrent le métier au lieu de le décrire : un clic qui traverse l'API, un paiement, une question confiée à un agent.
4. **La visite de l'accueil** (`HomeTour`) enchaîne les pièces au rythme du défilement.

À respecter :

- Avec « réduire les animations », tout est visible tout de suite, sans mouvement.
- Une animation hors de l'écran s'arrête.
- On anime `transform` et `opacity`, jamais une taille ni une position.

## Composants

| Composant | Rôle |
|---|---|
| `PageHero` | Haut de page intérieure : nom, titre, texte, contenu libre |
| `KineticText` | Titre animé, lu normalement par un lecteur d'écran |
| `ExpertiseCards` | Les trois métiers et leurs démos |
| `FeaturedProjectCard` | Un projet en grand, avec ses pages qui défilent |
| `StepCards` | Étapes numérotées : méthode, suite d'un message |
| `ExperienceCard` | Une expérience ; le poste actuel est teinté |
| `ToolGroups` | Les outils, rangés par rôle |
| `CtaBanner` | Dernière invitation avant le pied de page |
| `.panel`, `.panel-hover` | Panneau posé sur le fond animé |
| `.btn-primary`, `.btn-ghost`, `.btn-ghost-light`, `.btn-whatsapp` | Boutons |

## Ton

- On parle à la première personne, au visiteur : « Je construis… », « Votre projet commence par un message. »
- Une phrase, une idée. Un verbe concret plutôt qu'un adjectif.
- **Rien d'inventé.** Pas de chiffre, de client ni de résultat qui ne puisse être montré. Un réseau social n'apparaît que si son lien mène à un vrai profil (`realProfileUrl`).

## À éviter

- Dégradés sur les textes et les boutons, cartes en verre flouté, halos partout.
- Petites capitales espacées au-dessus de chaque titre.
- Une icône dans un carré coloré à la place d'une vraie démonstration.
- Des compteurs quand il n'y a qu'un élément à compter.

## Références regardées

[rauno.me](https://rauno.me) et [joshwcomeau.com](https://www.joshwcomeau.com) : une idée forte, une phrase, peu de décoration. Rien n'en a été copié.

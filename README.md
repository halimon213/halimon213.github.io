# Portfolio v2 — « sidebar »

Deuxième version du portfolio, inspirée du site du professeur
(https://sedric.buildfy.io/) : **carte profil fixe à gauche**, **rail d'icônes
flottant à droite**, typographie très bold, labels verticaux et
**arrière-plan dynamique animé**.

La version 1 reste intacte dans `../portfolio/` — les deux sites coexistent.

## Lancer

```bash
cd portfolio-v2
python3 -m http.server 8901
# puis http://127.0.0.1:8901
```

## Différences avec la v1

| | v1 (`portfolio/`) | v2 (`portfolio-v2/`) |
|---|---|---|
| Navigation | barre horizontale + tiroir | rail d'icônes vertical + menu plein écran |
| Identité | hero classique | carte profil persistante |
| Fond | plat | canvas de particules + blobs animés |
| Projets | grille statique | grille + filtres Tout / Pro / Cours |
| Compétences | badges texte | jauges en points |
| Thème par défaut | clair (suit le système) | sombre |

## Arrière-plan dynamique

Trois couches superposées, toutes désactivées si `prefers-reduced-motion` :

1. **Canvas de particules** (`#bgCanvas`) — constellation qui dérive lentement ;
   les points se relient quand ils sont proches et fuient doucement le curseur.
   Densité adaptée à la taille de l'écran (26 à 96 particules), `devicePixelRatio`
   plafonné à 2 pour préserver les performances.
2. **Trois blobs flous** (`.blob--1/2/3`) en bleu, cyan et orange, animés par
   `@keyframes` sur 26 à 38 secondes.
3. **Grain** (`.bg-grain`) en SVG inline, opacité 3,5 %, pour éviter les dégradés
   trop lisses.

Les couleurs du canvas changent avec le thème (lues à chaque frame dans
`palette()`), donc l'effet reste cohérent en clair comme en sombre.

## Palette

| Rôle | Clair | Sombre |
|---|---|---|
| Bleu principal | `#2563EB` | `#3B82F6` |
| Cyan secondaire | `#06B6D4` | `#22D3EE` |
| Accent boutons | `#F97316` | `#FB923C` |
| Texte | `#1E293B` | `#E8EEF9` |
| Fond | `#F8FAFC` | `#070C16` |

## Fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | structure + textes `data-i18n` |
| `style.css` | thèmes, layout sidebar, animations du fond |
| `main.js` | canvas, i18n, thème, rail, filtres, formulaire |
| `assets/` | photo, logo, 3 CV en PDF |

## Modifier

- **Textes** : attribut `data-i18n="clé"` dans le HTML **et** les deux
  dictionnaires `I18N.fr` / `I18N.en` de `main.js`. Les deux doivent être
  modifiés, sinon la bascule de langue écrase votre changement.
- **Ajouter une section** : dupliquez un `<section id="...">`, ajoutez une entrée
  dans le `.rail` (icône SVG + `data-section`) et dans `.menu-nav`.
- **Niveau de compétence** : `data-level="4"` (acquis), `"2"` (en cours),
  `"1"` (notions) sur le `.meter`.
- **Intensité du fond** : `opacity` de `#bgCanvas` et des `.blob` en haut de
  `style.css`. Pour supprimer l'effet, mettez `#bgCanvas { display:none }`.
- **Couleurs** : blocs `:root` et `[data-theme="dark"]`.

## Formulaire de contact

Le formulaire envoie les messages par **Web3Forms** — aucun serveur à gérer.

- La clé d'accès est dans `index.html`, champ caché `name="access_key"`
  (valeur `276bde46-5e88-4106-92ed-33e8baa14175`).
- **Changer l'adresse de réception** : connectez-vous sur
  [web3forms.com](https://web3forms.com) avec le courriel associé à cette clé,
  ou créez une nouvelle clé et remplacez la valeur dans `index.html`.
- Le champ `subject` est traduit automatiquement selon la langue active.
- `botcheck` est un piège à robots invisible : ne le supprimez pas.
- En cas d'échec réseau, un lien « écrire directement » apparaît sous le bouton.
- Offre gratuite : 250 envois par mois.

## Accessibilité

- Lien d'évitement, `aria-expanded` sur les boutons de menu, `aria-selected`
  sur les filtres, libellés `aria-label` sur toutes les icônes du rail.
- Contrastes vérifiés dans les deux thèmes.
- `prefers-reduced-motion` : plus aucune animation ni particule.
- Navigation clavier complète, `Échap` ferme le menu.

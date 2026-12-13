# Haiko — Règles d'accessibilité visuelle (v1)

Sprint 1, tâche 3 · REQ-012, REQ-013, REQ-014 · 12 décembre 2026
**Statut : proposition, à valider par l'équipe.** Maquettes associées : `haiko-maquettes-accessibilite.html`.

## 1. Référentiel

**WCAG 2.2, niveau AA**, appliqué à l'application mobile, complété par la règle Android des cibles tactiles de **48 × 48 dp**.

## 2. Contraste (REQ-014)

| Élément | Seuil minimal |
|---|---|
| Texte courant | 4,5 : 1 |
| Grand texte (≥ 24 sp, ou ≥ 19 sp en gras) | 3 : 1 |
| Bordures de champs et de choix, icônes porteuses d'information | 3 : 1 |
| Décors, logo, mascotte | pas de seuil |

Une information n'est jamais donnée par la couleur seule : bonne ou mauvaise réponse et erreurs de saisie ont aussi une icône ou un libellé.

### Couleurs retenues

| Usage | Avant | Après | Ratio après |
|---|---|---|---|
| Texte principal | #1E1B3A | inchangé | 15,7 sur crème |
| Texte secondaire | #8C88A6 (3,4) | **#66627F** | 5,8 sur blanc, 5,5 sur crème |
| Action principale (texte blanc) | #6C4DF6 | inchangé | 5,2 |
| Bouton « juste » (texte blanc) | #22C55E (2,3) | **#15803D** | 5,0 |
| Bouton « à revoir » (texte blanc) | #FF6B5B (2,8) | **#C2372A** | 5,4 |
| Libellés de leçon | #0B8A7C (3,8 sur fond lagon clair) | **#0A6F64** | 5,4 |
| Libellés d'exemple | #D35A1E | **#B0470F** | 5,6 sur blanc |
| Points | #B86E00 (3,6 sur fond mangue clair) | **#8F5500** | 5,4 |
| Bordures de champs et de choix | #E4DDF2 (1,3) | **#8C88A6** | 3,4 sur blanc, 3,2 sur crème |

Les teintes vives de la charte restent utilisées pour Fibo et les décors.

## 3. Taille du texte (REQ-013)

- Unités `sp` pour le texte, `dp` pour le reste.
- Corps 16 sp, secondaire 13 sp, minimum absolu 12 sp.
- Réglage dans l'application : **100 %, 130 %, 160 %, 200 %**, accessible par le bouton « Aa » (mini-leçon, défi, correction), mémorisé sur l'appareil.
- Taille finale = réglage Android × réglage Haiko, **plafonnée à 200 %**.
- À 200 %, aucun texte n'est coupé et aucune action n'est inaccessible.

## 4. Adaptation aux écrans (REQ-012)

| Référence (portrait) | Taille en dp | Rôle |
|---|---|---|
| Petit | 360 × 640 | cas le plus contraint à tester |
| Courant | 360 × 780 | base des maquettes |
| Grand | 412 × 915 | pas d'étirement excessif |

- Le contenu défile verticalement ; le bouton principal reste visible en bas.
- Aucun défilement horizontal, aucun texte tronqué par « … » dans les questions, choix et explications.
- Boutons, champs et choix ont une hauteur **minimale**, jamais fixe.
- En grand texte : Fibo et la pastille de points décorative peuvent être masqués, les éléments côte à côte passent en colonne.

## 5. Pour le développement (React Native)

- Laisser `allowFontScaling` actif.
- Calculer le facteur Haiko en tenant compte de `PixelRatio.getFontScale()` pour respecter le plafond de 200 %.
- Placer le contenu des écrans dans un `ScrollView`, l'action principale en dehors.
- Utiliser `minHeight` à la place de `height` ; `hitSlop` ou `minHeight: 48` pour les liens.
- Centraliser les couleurs dans un fichier de thème.

## 6. Recette

1. Contraste : mesurer chaque paire texte/fond.
2. Tailles : parcourir inscription → mini-leçon → défi → correction → classement à 100 % et 200 %, sur 360 × 640 et 412 × 915.
3. Réglage Android de la police au maximum + réglage Haiko au maximum.
4. Essai sur un appareil ou émulateur Android 8.0 (API 26).

## 7. Vérifications faites et limites

- Mesure automatique sur les maquettes (navigateur) : aucun texte sous son seuil, aucun texte sous 12 px, aucune cible contrôlée (boutons, champs, choix, touches, navigation, liens marqués) sous 48 px.
- Variantes dessinées : défi en 360 × 640, défi et mini-leçon à 200 %, panneau de réglage.
- Non vérifié : appareil Android réel, lecteur d'écran (hors accessibilité visuelle), grand écran 412 × 915.
- La barre d'étapes (mini-leçon / défi) n'atteint pas 3 : 1 sur le fond crème ; l'étape est aussi donnée par l'étiquette de l'écran.

## 8. À trancher par l'équipe

1. Accepte-t-on les couleurs assombries ?
2. Les quatre paliers et le plafond de 200 % conviennent-ils ?
3. Portrait uniquement en V1 ? (WCAG demande en principe de ne pas bloquer l'orientation.)
4. Les tailles de référence correspondent-elles aux téléphones des testeurs ?

## Écarts repérés hors tâche 3

- La maquette du défi à choix multiple montre **4 choix** ; les règles des défis en prévoient **3**.
- Les décisions disent que la mini-leçon **peut être passée** ; le cahier des charges (REQ-016, VAL-001) demande qu'elle soit présentée avant chaque défi. À préciser.

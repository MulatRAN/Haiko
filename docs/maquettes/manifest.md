# Manifest des maquettes Haiko

Ce fichier est l'index de référence pour retrouver rapidement un écran dans [haiko-maquettes.html](./haiko-maquettes.html).

## Consignes pour les agents IA

- Chercher d'abord l'identifiant ou le `data-name` exact dans le HTML.
- Implémenter le comportement décrit dans le parcours avant d'inférer un comportement depuis un bouton visuel.
- Traiter les variantes clair/nuit comme le même écran fonctionnel avec un thème différent.
- Vérifier les variantes de taille `360 × 640 dp` et de texte à `200 %` lorsqu'elles sont indiquées.
- Ne pas considérer les données, noms, scores ou réponses affichés dans la maquette comme des données de production.

## Écrans de référence

| ID | `data-name` à rechercher | Rôle | Variantes | Contraintes principales |
|---|---|---|---|---|
| `brand` | `00 · Fibo — mascotte & charte` | Identité visuelle et tokens de base | `N00 · Mode nuit — couleurs` | Préserver la palette, les formes et les règles de contraste. |
| `welcome` | `01 · Bienvenue` | Entrée dans l'application | `N01 · Nuit · Bienvenue` | Action principale immédiatement identifiable. |
| `sign-in` | `02 · Connexion` | Connexion utilisateur | `N02 · Nuit · Connexion` | Prévoir les erreurs et l'accès à l'inscription / récupération. |
| `sign-up-error` | `03 · Inscription (erreur de saisie)` | Inscription avec validation invalide | `N03 · Nuit · Inscription (erreur de saisie)` | L'erreur doit être explicite et ne pas dépendre uniquement de la couleur. |
| `catalog` | `04 · Accueil — Notions (défilant)` | Catalogue des notions | `N04 · Nuit · Accueil — Notions (défilant)` | Contenu verticalement défilable ; états vide, chargement et erreur à prévoir selon le parcours. |
| `lesson-list` | `05 · Notion — liste des défis` | Liste des mini-leçons / défis d'une notion | `N05 · Nuit · Notion — liste des défis` | Respecter l'ordre éditorial et la progression affichée. |
| `lesson` | `06 · Mini-leçon` | Rappel pédagogique avant un défi | `N06 · Nuit · Mini-leçon`, `small-screen-lesson`, `large-text-lesson`, `N15 · Nuit · Leçon à 200 %` | Contenu défilable ; l'action vers le défi reste accessible. |
| `challenge-choice` | `07 · Défi — choix multiple` | Défi à trois choix | `N07 · Nuit · Défi — choix multiple`, `small-screen-choice`, `large-text-choice`, `N14 · Nuit · Défi 360×640` | La sélection ne valide pas seule ; exactement trois choix ; bouton actif après sélection. |
| `challenge-input` | `08 · Défi — réponse saisie` | Défi avec réponse numérique | `N08 · Nuit · Défi — réponse saisie` | Saisie, unité, pavé numérique, validation et erreurs doivent rester accessibles. |
| `result-correct` | `09 · Correction — bonne réponse` | Résultat positif et explication | `N09 · Nuit · Correction — bonne réponse` | L'explication est visible ; le résultat ne dépend pas uniquement du vert. |
| `result-incorrect` | `10 · Correction — réponse incorrecte` | Résultat négatif et explication | `N10 · Nuit · Correction — réponse incorrecte` | Afficher réponse donnée, bonne réponse, explication et actions de reprise. |
| `leaderboard` | `11 · Classement général` | Classement des utilisateurs | `N11 · Nuit · Classement général` | Prévoir le défilement et l'état de l'utilisateur courant. |
| `offline` | `12 · Hors connexion (REQ-015)` | État hors connexion | `N12 · Nuit · Hors connexion (REQ-015)` | Expliquer la perte réseau et proposer une action de réessai. |
| `accessibility` | `13 · Accessibilité visuelle — règles` | Planche de règles visuelles | — | Référence de conception, pas un écran produit. |
| `text-size` | `17 · Réglage de la taille du texte` | Réglage du texte | `N17 · Nuit · Réglage de la taille du texte` | Options 100 %, 130 %, 160 % et 200 % ; conserver la lisibilité et les cibles tactiles. |
| `lesson-step-1` | `18 · Leçon pas à pas 1/4` | Leçon progressive, étape 1 | `N18 · Nuit · Leçon pas à pas 1/4` | Indiquer la progression et permettre de continuer / quitter. |
| `lesson-step-2` | `19 · Leçon pas à pas 2/4` | Leçon progressive, étape 2 | `N19 · Nuit · Leçon pas à pas 2/4` | Même structure et même progression que l'étape 1. |
| `lesson-step-3` | `20 · Leçon pas à pas 3/4` | Leçon progressive, étape 3 | `N20 · Nuit · Leçon pas à pas 3/4` | Vérifier le rendu avec texte agrandi. |
| `lesson-step-4` | `21 · Leçon pas à pas 4/4` | Leçon progressive, étape 4 | `N21 · Nuit · Leçon pas à pas 4/4` | Fin de séquence et transition vers le défi. |

## Variantes générées par le HTML

Ces écrans sont clonés au chargement par le script du fichier HTML. Pour les retrouver dans un navigateur, rechercher leur `data-name` après ouverture de la page ; pour l'implémentation, les rattacher à l'écran fonctionnel indiqué ci-dessous.

| ID | `data-name` généré | Écran source | Objectif |
|---|---|---|---|
| `small-screen-choice` | `14 · Défi — petit écran 360×640` | `07 · Défi — choix multiple` | Vérifier le contenu sur petit écran. |
| `large-text-choice` | `15 · Défi — texte à 200 %` | `07 · Défi — choix multiple` | Vérifier la lisibilité avec texte agrandi. |
| `large-text-lesson` | `16 · Mini-leçon — texte à 200 %` | `06 · Mini-leçon` | Vérifier la lisibilité d'une mini-leçon agrandie. |
| `N14` | `N14 · Nuit · Défi 360×640` | `N07 · Nuit · Défi — choix multiple` | Vérifier petit écran en mode nuit. |
| `N15` | `N15 · Nuit · Leçon à 200 %` | `N20 · Nuit · Leçon pas à pas 3/4` | Vérifier texte agrandi en mode nuit. |

## Parcours fonctionnel associé

```text
welcome
  → sign-in / sign-up-error
  → catalog
  → lesson-list
  → lesson ou challenge-choice / challenge-input
  → result-correct / result-incorrect
  → défi suivant, reprise ou retour à lesson-list
```

Les états d'envoi non confirmé, de session expirée, de contenu indisponible hors ligne et de reprise sont spécifiés dans [parcours-ecrans-acceptation-v1.md](./parcours-ecrans-acceptation-v1.md). Ils ne sont pas tous représentés par un écran distinct dans la planche actuelle.

## Règles transversales

- Formats portrait de référence : `360 × 640 dp`, `360 × 780 dp`, `412 × 915 dp`.
- Thèmes : clair et nuit.
- Texte : réglages jusqu'à `200 %`.
- Cibles tactiles : minimum `48 × 48 dp`.
- Contraste du texte courant : minimum `4,5:1`.
- Un état ne doit jamais être communiqué par la couleur seule.
- Le contenu long doit défiler verticalement, sans défilement horizontal.


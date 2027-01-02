# Sprint 4 — Rapport de la tâche 7

**Tâche 7 :** Rendre les écrans du sprint accessibles et lisibles  
**Date :** 2 janvier 2027  
**Statut :** tâche clôturée avec le Sprint 4; recette TalkBack manuelle et vérification visuelle appareil reportées
**Référence du backlog :** [Plan Sprint 4 — tâche 7](../Plan_sprint_04.md)

## 1. Objet du rapport

Ce rapport décrit l’implémentation de la tâche 7, relie les exigences du backlog aux décisions du projet et consigne les commits, fichiers, validations et limites restantes.

La tâche vise :

1. appliquer les tailles Haiko 100 %, 130 %, 160 % et 200 % aux écrans du sprint;
2. conserver le contenu utilisable sur les petits écrans et à 200 %;
3. vérifier les contrastes selon les seuils du projet;
4. rendre le pavé numérique utilisable avec TalkBack;
5. conserver les contrôles tactiles à au moins 48 × 48 dp.

## 2. Références de travail

- [Plan Sprint 4 — tâche 7](../Plan_sprint_04.md)
- [Parcours d’écran et scénarios d’acceptation V1](../../../maquettes/parcours-ecrans-acceptation-v1.md)
- [Saisie et réseau V1](../../../decisions/saisie-et-reseau-v1.md)
- [Architecture Haiko V1](../../../architecture/architecture-haiko-v1.md)
- [Règles d’interface mobile Haiko](../../../../.github/instructions/mobile-ui.instructions.md)

La fiche `docs/maquettes/accessibilite-visuelle-v1.md` est désormais la référence canonique de recette. Les règles de `.github/instructions/mobile-ui.instructions.md` restent complémentaires :

- Android/API 26+;
- formats 360 × 640 dp, 360 × 780 dp et 412 × 915 dp;
- contraste 4,5:1 pour le texte courant;
- contraste 3:1 pour le grand texte et les éléments porteurs d’information;
- taille de texte maximale à 200 %;
- cibles tactiles d’au moins 48 × 48 dp;
- défilement vertical, absence de troncature et absence de défilement horizontal.

## 3. Réglage de taille du texte

Le contrôle de taille se trouve dans un nouvel écran **Paramètres**, accessible depuis le catalogue.

Le réglage propose exactement :

- 100 % — multiplicateur 1;
- 130 % — multiplicateur 1,3;
- 160 % — multiplicateur 1,6;
- 200 % — multiplicateur 2.

Le provider `TextScaleProvider` est placé au niveau global de l’application. La valeur choisie est enregistrée dans `expo-secure-store` sous la clé `haiko-text-scale` et restaurée à l’ouverture.

`ThemedText` applique le multiplicateur à la taille et à la hauteur de ligne de chaque type de texte. Les champs, placeholders, boutons et messages codés en dur qui ne passent pas par `ThemedText` utilisent aussi le multiplicateur.

Les écrans concernés sont :

- connexion;
- inscription;
- mot de passe oublié;
- nouveau mot de passe;
- catalogue;
- notion;
- mini-leçon;
- défi;
- résultat;
- Paramètres.

`allowFontScaling` reste actif; aucun réglage n’a été ajouté pour le désactiver.

## 4. Contrastes et thème

Les couleurs utilisées par les écrans sprint ont été centralisées dans `src/constants/theme.ts`.

Le thème contient désormais des couleurs dédiées à :

- le texte principal;
- le texte secondaire;
- le fond;
- le fond élémentaire;
- la sélection;
- le bouton primaire;
- le texte sur bouton primaire;
- les erreurs;
- les succès;
- les bordures;
- la bordure sélectionnée;
- le fond des champs;
- les placeholders.

Les écrans d’authentification, le pavé, les options QCM et l’écran Paramètres utilisent désormais les couleurs du thème clair ou sombre.

Contrastes calculés avec Node :

| Paire | Contraste |
|---|---:|
| texte principal / fond clair | 21,00:1 |
| texte blanc / bouton primaire | 5,17:1 |
| erreur / fond clair | 6,47:1 |
| succès / fond clair | 5,02:1 |
| bordure / fond clair | 3,11:1 |
| sélection / fond clair | 4,33:1 |
| placeholder / fond clair | 4,83:1 |
| texte secondaire / fond clair | 5,94:1 |
| texte blanc / fond sombre | 21,00:1 |
| erreur / fond sombre | 11,06:1 |
| succès / fond sombre | 14,96:1 |
| bordure / fond sombre | 6,75:1 |
| sélection / champ sombre | 6,26:1 |
| placeholder / champ sombre | 7,64:1 |
| texte secondaire / champ sombre | 7,64:1 |

Les paires de texte atteignent au moins 4,5:1. Les bordures, sélections et éléments porteurs d’information atteignent au moins 3:1.

## 5. TalkBack et pavé numérique

Chaque touche du pavé possède un label sémantique :

- « Chiffre 1 » à « Chiffre 9 »;
- « Chiffre 0 »;
- « Moins »;
- « Barre de fraction »;
- « Virgule »;
- « Effacer ».

Les touches utilisent `accessibilityRole="button"` et indiquent leur état désactivé avec `accessibilityState`.

Une annonce accessible est ajoutée pour la saisie courante :

- `Saisie : ...`;
- `Saisie : vide` lorsque le champ est vide.

Une seconde annonce indique :

- `Envoi en cours`;
- `Envoi non confirmé`.

Les erreurs utilisent `accessibilityLiveRegion="polite"`. Le résultat juste/faux utilise déjà une région live.

Les champs d’authentification disposent désormais de labels accessibles :

- adresse e-mail;
- mot de passe;
- nouveau mot de passe;
- confirmer le mot de passe.

Les commandes Afficher/Masquer le mot de passe utilisent un label accessible explicite.

## 6. Mise en page mobile

Les écrans d’authentification utilisent désormais un `ScrollView` vertical avec `flexGrow: 1`. Le contenu reste défilable à 200 % et sur les petits écrans.

Les contrôles concernés utilisent `minHeight: 48` :

- champs de saisie;
- conteneurs mot de passe;
- bouton Afficher/Masquer;
- boutons principaux;
- actions catalogue;
- cartes de notion;
- options QCM;
- touches du pavé;
- option de taille du texte.

Les hauteurs fixes n’ont pas été utilisées pour ces contrôles. Les actions principales restent dans le contenu défilable.

## 7. Commits

La tâche a été livrée en quatre commits, dans l’ordre des étapes :

1. `87d7b52` — `feat(accessibility): add text scale settings`
2. `7146ee8` — `feat(accessibility): centralize accessible colors`
3. `eb5dce8` — `feat(accessibility): add TalkBack keypad announcements`
4. `8b8a109` — `feat(accessibility): improve mobile text layouts`

Chaque commit contient le trailer :

```text
Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>
```

## 8. Validations exécutées

Validations réussies :

- `npx tsc --noEmit`;
- `npm run lint`;
- `git diff --check`;
- `git status --short` — worktree propre après les commits;
- calcul des contrastes avec Node;
- vérification des commits et trailers;
- vérification de l’appareil Android connecté.

Appareil connecté pendant la vérification :

- Android 9;
- API 28;
- modèle MRD-LX1F;
- taille physique 720 × 1560;
- Expo Go installé.

TalkBack était désactivé sur l’appareil. La vérification réelle du lecteur d’écran n’a donc pas été effectuée.

## 9. Limites et suite de recette

La recette manuelle reste à effectuer sur un appareil ou un émulateur avec TalkBack activé :

- navigation au pavé avec TalkBack;
- annonce de chaque touche;
- annonce de la saisie courante;
- validation, erreur de saisie, envoi non confirmé et résultat;
- ordre de lecture des champs, boutons et messages;
- lecture des états sélectionné/désactivé.

La vérification visuelle manuelle reste à effectuer dans la suite de recette sur :

- 360 × 640 dp;
- 360 × 780 dp;
- 412 × 915 dp;
- 100 %, 130 %, 160 % et 200 %;
- clair et sombre.

Le téléphone connecté ne correspond pas aux formats de référence et TalkBack était désactivé. La tâche est clôturée avec le Sprint 4 par décision du responsable du projet; cette validation est reportée et référencée dans la [clôture et le passage de relais](../../../decisions/sprint-04-cloture-et-passage-de-relais.md).

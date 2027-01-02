# Règles d’accessibilité visuelle — V1

**Statut :** référence consolidée du Sprint 4; implémentation livrée, recette manuelle appareil à compléter

## Formats Android

La recette portrait couvre les formats logiques suivants :

- 360 × 640 dp ;
- 360 × 780 dp ;
- 412 × 915 dp.

## Affichage

- Le texte reste utilisable à 100 %, 130 %, 160 % et 200 %.
- Le contenu reste défilable verticalement.
- Aucun défilement horizontal ni aucune troncature ne doit empêcher une action.
- Les cibles tactiles mesurent au moins 48 × 48 dp.
- Le contraste du texte courant atteint au moins 4,5:1.
- Le contraste du grand texte et des éléments porteurs d’information atteint au moins 3:1.
- Les états juste, faux, erreur, sélectionné et désactivé restent compréhensibles sans dépendre de la couleur seule.

## Thèmes

La recette vérifie les thèmes clair et sombre. Le choix manuel du thème est disponible dans Paramètres avec les options Système, Clair et Sombre; la préférence est conservée dans le stockage sécurisé.

## TalkBack

Sur le pavé numérique, TalkBack doit annoncer chaque touche, la saisie courante, l’état d’envoi, les erreurs, le résultat et les états sélectionné ou désactivé.

Le Sprint 4 a livré les libellés et états sémantiques du pavé, les annonces de saisie et d’envoi, ainsi que les régions d’annonce des erreurs et résultats. Une vérification avec TalkBack activé et sur les trois formats Android de référence reste à exécuter dans la suite de recette.

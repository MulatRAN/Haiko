# Sprint 3 — Parcours d’écran et scénarios d’acceptation V1

**Tâche :** Valider le parcours d’écran et préparer les scénarios d’acceptation  
**État :** parcours et décisions validés en équipe (confirmation du responsable, 17 décembre 2026); scénarios prêts pour la recette  
**Date :** 17 décembre 2026  
**Livrable d’origine :** [version conservée dans le dossier Sprint 3](../sprints/03-sprint/Livrables/parcours-ecrans-et-acceptation-v1.md)

## Objectif et périmètre

Ce document assemble les décisions du sprint 3 en un parcours exploitable pour concevoir puis implémenter le premier parcours pédagogique. Il couvre l’authentification, la reprise du catalogue, la sélection d’une notion et d’un défi, la mini-leçon avec option de passage, la réponse, le résultat et les erreurs réseau.

Le lot pilote comprend 3 notions, 15 mini-leçons et 75 défis. Les deux formats sont le choix multiple (3 choix) et la réponse texte. La recette d’interface couvre les formats portrait retenus dans la référence visuelle : 360 × 640 dp, 360 × 780 dp et 412 × 915 dp, avec le réglage de texte Haiko à 200 %.

## Parcours annoté, écran par écran

| Étape | Écran / état | Contenu et actions | Transition et règles |
|---|---|---|---|
| 1 | Connexion / inscription | Proposer connexion par e-mail, création de compte et connexion Google. L’inscription e-mail demande une adresse et un mot de passe d’au moins 8 caractères. Le lien « Mot de passe oublié » ouvre la réinitialisation. | Après inscription e-mail, afficher « Vérifiez votre boîte mail », avec renvoi limité dans le temps. Le catalogue reste inaccessible avant vérification. Google suit le retour d’authentification Supabase. Les erreurs permettent de réessayer. |
| 2 | Vérification e-mail / réinitialisation | Indiquer l’envoi de l’e-mail et proposer son renvoi. Pour la réinitialisation, demander l’adresse puis afficher un message neutre, que le compte existe ou non. | Le lien de réinitialisation revient dans l’application. Après succès, l’utilisateur peut se connecter avec son nouveau mot de passe. |
| 3 | Chargement de session | Restaurer la session sécurisée à l’ouverture de l’application et afficher brièvement un état de chargement. | Session valide : reprendre le parcours. Session absente, expirée ou révoquée : ouvrir la connexion. Ne pas afficher le catalogue protégé si le renouvellement échoue. |
| 4 | Catalogue des branches | Afficher les branches ayant du contenu publié et le nombre de notions publiées. Prévoir un état vide et une action de rechargement. | En cas d’erreur, conserver l’écran et la sélection; « Réessayer » relance le chargement. Le catalogue ne contient aucune réponse attendue. |
| 5 | Notions d’une branche | Afficher nom, niveau pédagogique si renseigné, progression défis terminés / défis publiés, pourcentage et état À commencer, En cours ou Terminée. | Ouvrir une notion la définit comme notion en cours. Une notion sans défi publié est indisponible et ne peut pas être lancée. |
| 6 | Détail de la notion | Afficher la progression et les mini-leçons dans l’ordre éditorial. Chaque carte indique le titre, le niveau de difficulté, la progression et le prochain défi proposé. L’utilisateur peut choisir une autre leçon ou un défi. | Après connexion, reprendre la dernière notion ouverte si elle contient toujours du contenu publié; sinon afficher les branches. Aucun contenu n’est verrouillé par la progression. |
| 7 | Mini-leçon | Afficher le rappel utile et la piste de démarche associés au défi. Proposer « Continuer » et « Passer et commencer le défi ». | La leçon est proposée avant chaque nouvelle tentative. La passer démarre le défi sans modifier la progression ni attribuer son bonus. L’utilisateur peut revenir à la leçon avant l’envoi. |
| 8a | Défi à choix multiple | Afficher l’énoncé et exactement trois choix. La sélection met en évidence l’option; elle ne l’envoie pas. | « Valider » s’active après sélection. Au démarrage de ce défi seulement, l’appareil reçoit les données nécessaires à la correction. |
| 8b | Défi à réponse texte | Afficher le champ et le pavé numérique Haiko pour les nombres et expressions à cases; utiliser le clavier Android sans autocorrection pour les deux défis en mots. Afficher l’unité à part, si nécessaire. | Les saisies invalides (champ vide, séparateur isolé ou répété, division par zéro, plus de 20 caractères) ne sont pas envoyées. « Valider » reste grisé tant que les cases obligatoires ne sont pas remplies. |
| 9 | Envoi / envoi non confirmé | Désactiver « Valider » au premier appui. Enregistrer la tentative sur l’appareil avec une clé unique avant l’envoi. En cas d’absence de confirmation, conserver la réponse et proposer « Réessayer l’envoi ». | Tout renvoi réutilise la même clé et la même tentative. Ne pas créer de progression avant confirmation du résultat. Une session expirée renvoie à la connexion en conservant la réponse en attente. |
| 10 | Résultat et explication | Afficher si la réponse est juste ou incorrecte, puis l’explication. L’état ne dépend pas uniquement de la couleur. | Le défi compte comme terminé à l’affichage du premier résultat, même si la réponse est fausse. Après erreur : « Réessayer » ou « Retour à la notion ». Après réussite : « Défi suivant » ou « Retour à la notion ». |
| 11 | Suite / reprise | Après une réussite, proposer le prochain défi non terminé de la même leçon, puis de la notion. Après un échec, ne pas démarrer automatiquement un autre défi. | Une nouvelle tentative repasse par la mini-leçon, qui peut être passée. Un défi terminé reste accessible en révision; ses nouvelles tentatives ne doublent pas la progression ni l’attribution initiale des points. |
| 12 | Accès hors ligne | Afficher le catalogue, les leçons préchargées et les résultats déjà consultés disponibles hors ligne. Montrer « Hors ligne » et la date de mise à jour du catalogue. | Un défi jamais démarré et les actions nécessitant le serveur restent indisponibles. À la déconnexion avec un envoi en attente, avertir avant l’effacement des données privées temporaires, contenus hors ligne et envois en attente. |

## Transitions principales

```text
Connexion ou inscription
  → vérification de l’adresse si nécessaire
  → dernière notion disponible, sinon catalogue des branches
  → branche → notion → mini-leçon ou passage
  → défi (QCM à 3 choix ou réponse texte)
  → envoi confirmé → résultat et explication
      → réussite : défi suivant ou retour à la notion
      → erreur : nouvelle tentative ou retour à la notion
```

Si la connexion est perdue pendant l’envoi, rester sur « Envoi non confirmé » jusqu’à la confirmation du résultat ou du refus. Conserver la réponse saisie; une reprise ne doit jamais produire une deuxième tentative.

## Scénarios d’acceptation du pilote

Les données de recette couvrent les trois notions, les quinze liens mini-leçon/défi, les deux formats de réponse et les états de progression.

| ID | Action / précondition | Résultat attendu |
|---|---|---|
| PAR-01 | Un compte vérifié sans notion en cours se connecte. | Le catalogue des branches s’affiche; aucune réponse attendue ne figure dans les données du catalogue. |
| PAR-02 | Un compte ouvre une notion, se déconnecte puis se reconnecte. | La dernière notion ouverte est reprise si elle reste disponible; sinon le catalogue s’affiche. |
| PAR-03 | Parcourir les trois notions et leurs mini-leçons du pilote. | Les 15 mini-leçons et leurs défis liés sont accessibles; aucun lien n’aboutit à une leçon absente ou à un défi d’une autre notion. |
| PAR-04 | Ouvrir des notions avec progression partielle et terminée. | Les fractions et états reflètent les défis terminés / publiés. Un résultat faux affiché compte une fois comme défi terminé. |
| PAR-05 | Dans une mini-leçon, choisir « Passer et commencer le défi ». | Le défi démarre sans bonus de leçon et sans changement de progression dû au passage. |
| PAR-06 | Sélectionner puis valider un QCM. | Trois choix sont affichés; la sélection seule n’envoie rien; après validation, résultat puis explication s’affichent. |
| PAR-07 | Saisir un point décimal lorsque la réponse de référence utilise une virgule. | La saisie est normalisée selon les règles du pilote et évaluée sans perte de la réponse. |
| PAR-08 | Essayer d’envoyer un champ vide, `1,,2`, une division par zéro ou plus de 20 caractères. | Un message compréhensible apparaît; aucune requête ni tentative n’est créée. |
| PAR-09 | Appuyer rapidement deux fois sur « Valider ». | Une seule tentative est enregistrée; aucun doublon d’envoi ou de progression. |
| PAR-10 | Envoyer une réponse, perdre la réponse serveur, puis réessayer l’envoi. | La réponse reste affichée; la même clé de tentative est réutilisée; le résultat existant est rendu sans doublon. |
| PAR-11 | Couper le réseau avant l’envoi puis le rétablir. | « Envoi non confirmé » s’affiche; la réponse est conservée; la reprise envoie la même tentative et le résultat ne s’affiche qu’une fois. |
| PAR-12 | Se déconnecter avec un envoi en attente. | Un avertissement précède la déconnexion; les données privées et l’envoi en attente sont supprimés après confirmation. |
| PAR-13 | Charger une notion en ligne puis ouvrir hors ligne une mini-leçon déjà chargée. | La leçon reste consultable et l’état hors ligne est visible. Un défi jamais démarré affiche l’état d’indisponibilité avec une action de réessai. |
| PAR-14 | Répondre faux, afficher le résultat, réessayer puis échouer encore. | La leçon est reproposée ou passée; chaque résultat s’affiche; la progression du défi n’augmente qu’une fois. |
| PAR-15 | Répondre juste et choisir « Défi suivant ». | Le prochain défi non terminé de la leçon s’ouvre, puis celui de la notion. Si tout est terminé, proposer révision et retour. |
| PAR-16 | Rejouer un défi déjà réussi. | Le résultat s’affiche sans seconde progression ni seconde attribution de points. |
| PAR-17 | Parcourir connexion, catalogue, leçon, défi et résultat sur 360 × 640, 360 × 780 et 412 × 915 dp, avec texte Haiko à 200 %. | Texte, choix, champs et actions restent accessibles sans troncature des questions ou explications, sans défilement horizontal; l’action principale est atteignable. |
| PAR-18 | Examiner les résultats justes/faux et erreurs de saisie. | L’état est compréhensible sans s’appuyer uniquement sur une couleur; les cibles tactiles respectent le minimum de 48 × 48 dp de la référence visuelle. |

## Points à confirmer à la relecture

1. **Vérification d’adresse :** le présent parcours exige la vérification avant l’accès au catalogue, conformément à la décision validée. La formulation antérieure du parcours utilisateur a été mise à jour.
2. **Profil et déconnexion :** confirmer si ces commandes figurent dans l’en-tête du catalogue ou dans un écran dédié. Ce choix ne bloque pas le parcours pédagogique décrit ici.
3. **Recette des tailles d’écran :** les formats portrait et le réglage à 200 % proviennent de la référence d’accessibilité. Confirmer qu’ils correspondent aux appareils disponibles pour la recette.
4. **Validation des décisions amont :** les livrables des tâches précédentes portent encore « proposition à valider ». Confirmer les décisions en relecture ou consigner les reports avec un responsable et une échéance.

## Définition de fini et état de validation

Le livrable fournit le parcours annoté, ses principales transitions et des scénarios couvrant les trois notions, les liens leçon/défi, les deux formats de réponse et les tailles d’écran retenues. Il est prêt à guider la conception et l’implémentation.

Les décisions fonctionnelles sont validées par l’équipe (confirmation du responsable le 17 décembre 2026). Les scénarios restent à exécuter sur l’application pendant la recette; cette approbation ne signifie pas qu’ils ont déjà passé les essais.

## Références

- [Plan du sprint 3](../sprints/03-sprint/Plan_sprint_03.md)
- [Contrat d’intégration du classeur pilote](../contenues/contrat-import-contenus-v1.md)
- [Authentification et sessions V1](../decisions/authentification-et-sessions-v1.md)
- [Catalogue et navigation pédagogique V1](../decisions/catalogue-et-navigation-v1.md)
- [Saisie et réseau V1](../decisions/saisie-et-reseau-v1.md)
- [Parcours utilisateur V1](../decisions/parcours-utilisateur-v1.md)
- [Architecture technique V1](../architecture/architecture-haiko-v1.md)
- [Règles d’accessibilité visuelle](accessibilite-visuelle-v1.md)
- [Validation du lot de contenus pilote](../revues/validation-contenus-pilote-2026-12-15.md)

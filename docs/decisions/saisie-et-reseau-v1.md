# Saisie des réponses et gestion du réseau — V1

**Statut :** décisions proposées, issues du sprint 3; validation collective à consigner  
**Source de travail :** [livrable Sprint 3 — saisie, envoi et hors réseau](../sprints/03-sprint/Livrables/saisie-reseau-hors-ligne-v1.md)  
**Périmètre pilote :** 53 QCM à trois choix et 22 défis texte, dont 20 numériques ou à cases et 2 réponses en mots.

## Décisions proposées pour la saisie

- Déterminer le mode de saisie à l’import. Le QCM comporte trois choix; sélectionner une option ne l’envoie pas.
- Pour les réponses numériques et expressions à cases, utiliser un pavé intégré avec chiffres, virgule, barre de fraction, signe moins et effacement. Les deux réponses en mots utilisent le clavier Android sans autocorrection.
- Afficher les unités hors du champ. Pour les expressions du pilote, le gabarit présente déjà les termes en x; seuls les coefficients sont saisis.
- Envoyer uniquement après action sur « Valider ». Désactiver ce bouton au premier appui. Garder la saisie si l’utilisateur quitte le défi sans l’envoyer.
- Avant envoi, refuser les champs incomplets, séparateurs isolés/répétés, division par zéro et saisies dépassant 20 caractères. Une valeur refusée ne crée pas de tentative.
- Pour les nombres, ignorer les espaces et accepter le point comme virgule décimale. Pour les expressions à cases, comparer chaque coefficient comme un nombre et accepter les variantes de signe prévues. Pour les mots, ignorer la casse. Les autres équivalences suivent [les règles de défis](regles-defis-v1.md), le contrat d’import et les formes explicitement renseignées pour chaque défi.

## Envoi, idempotence et reprise

- Créer et enregistrer sur l’appareil une clé UUID avec la tentative avant de l’envoyer.
- Réutiliser cette clé pour toute reprise du même envoi. Le serveur retourne le résultat existant au lieu de créer une nouvelle tentative.
- La progression n’avance qu’après affichage du résultat confirmé. Tant qu’un envoi est en attente, ne pas permettre une nouvelle tentative sur ce défi.
- En l’absence de réseau, après un délai de 10 secondes ou lors d’une erreur de service, garder la réponse et afficher « Envoi non confirmé » et « Réessayer l’envoi ». Une session expirée renvoie à la connexion en gardant l’envoi en attente.
- Réessayer au retour du réseau et à l’ouverture de l’application; permettre aussi une reprise manuelle. Pendant que l’app reste ouverte, appliquer les délais 2, 5, 15, 30 secondes, puis 60 secondes. Traiter les envois en attente dans l’ordre, un à la fois.
- Un refus client du serveur (autre erreur 4xx) n’est pas rejoué automatiquement; afficher qu’il n’a pas été enregistré et conserver le diagnostic technique hors de l’interface élève.

## Accès hors ligne et déconnexion

| Donnée ou action | Règle proposée |
|---|---|
| Catalogue et progression déjà chargés | Consultables hors ligne; afficher la date de mise à jour. |
| Mini-leçons de la notion ouverte | Préchargées à l’ouverture de la notion et consultables hors ligne. |
| Résultats et explications déjà affichés | Consultables hors ligne. |
| Défi jamais démarré | Indisponible hors ligne; proposer de réessayer le chargement. |
| Envoi, connexion et classement | Requièrent le réseau. |
| Déconnexion avec envoi en attente | Avertir avant confirmation; après confirmation, supprimer les données privées temporaires, contenus hors ligne et envois en attente. |

Un contenu est remplacé lorsqu’une version plus récente est publiée. Téléchargement manuel d’une notion complète, envoi app fermée et support TalkBack spécifique au pavé sont reportés (ce dernier au sprint 4). Le passage des deux défis « minimum local » en QCM et la prise en charge des négatifs, racines, parenthèses et autres puissances sont également reportés.

## Scénarios d’acceptation

Les scénarios SAI-01 à SAI-10 du [livrable de sprint](../sprints/03-sprint/Livrables/saisie-reseau-hors-ligne-v1.md) restent la base de recette, complétée par les scénarios PAR du [parcours d’écran](../maquettes/parcours-ecrans-acceptation-v1.md).

## Points à confirmer

La revue doit confirmer le périmètre exact du pavé pour les 20 défis concernés, les délais de reprise automatique, la conservation des contenus et envois en attente à la déconnexion, ainsi que les reports. Consigner les éventuels reports avec responsable et échéance.

## Historique et liens

Ce document devient la référence de travail pour la saisie et les états réseau. Le livrable de sprint est conservé comme trace. L’architecture décrit les responsabilités client/serveur; le catalogue et la progression sont définis dans [Catalogue et navigation V1](catalogue-et-navigation-v1.md).

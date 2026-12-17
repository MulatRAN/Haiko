# Haiko – Sprint 3 – Saisie, envoi et cas hors réseau (V1)

**Statut :** livrable Sprint 3 conservé comme historique; référence de travail : [Saisie et réseau V1](../../../decisions/saisie-et-reseau-v1.md). Décisions validées par l’équipe le 17/12/2026  
**Date :** 16 décembre 2026

L'élève répond aux 22 défis texte du pilote avec un pavé intégré à Haiko, adapté à chaque défi. La réponse part uniquement sur « Valider », avec une clé unique qui empêche tout doublon. En cas de coupure, la réponse est gardée et renvoyée. Les contenus déjà ouverts restent consultables hors ligne. Ce document complète `authentification-session-v1.md` et `catalogue-navigation-v1.md`.

## 1. Saisie des réponses

### S1. Inventaire du pilote

Le classeur compte 75 défis : 53 à choix multiple (3 choix A, B, C) et 22 à réponse texte.

| Famille | Défis | Exemple | Caractères nécessaires |
| --- | --- | --- | --- |
| Nombre | 18 | 38,9 · 8500 · 12/2 | 0–9, virgule, / |
| Expression en x, en cases | 2 (DE-DER-01-04, 01-05) | S′(x) = \[3\]x² + \[−10\]x + \[2\] | 0–9, − |
| Mots | 2 (DE-DER-04-04, 04-05) | minimum local | lettres, espace |

Pour les 2 expressions, x et x² sont déjà écrits : l'élève remplit seulement les coefficients. Seuls ces coefficients peuvent être négatifs (−10, −12). Les unités (%, Ar, mètres…) ne sont jamais à taper.

### S2. Claviers

| Mode | Touches | Défis |
| --- | --- | --- |
| Pavé nombre | 0–9, « , », « / », « − », ⌫ | 20 (18 nombres + 2 expressions en cases) |
| Clavier Android | lettres, espace, sans autocorrection | 2 |

- Le mode de chaque défi est fixé à l'import du classeur.
- « Valider » est hors du pavé et grisé tant que le champ est vide.
- L'unité est affichée à côté du champ.
- QCM : toucher une option ne l'envoie pas. La maquette 07 (4 choix) est à passer à 3 choix.

### S3. Normalisation

- Espaces ignorés (nombre, expression) ; point converti en virgule (38.9 = 38,9).
- Expression en cases : chaque case est comparée comme un nombre ; « - » = « − » ; une case vide garde « Valider » grisé.
- Mots : majuscules et minuscules confondues.
- Les autres équivalences (12/2, 6,0, arrondis) suivent les formes acceptées du classeur et `regles-defis-v1.md`.

### S4. Saisie invalide

- Refusée sans envoi : champ vide, virgule ou barre seule, deux virgules, division par zéro, plus de 20 caractères.
- Message sous le champ, par exemple « Écris un nombre, comme 4 ou 4,5 ».
- Aucune tentative n'est comptée.

## 2. Envoi et doubles soumissions

### E1. Envoi

- Envoi uniquement sur « Valider », jamais pendant la frappe ni en quittant l'écran.
- Quitter sans valider ne crée pas de tentative ; la saisie est gardée.
- À l'envoi, la tentative reçoit une clé unique (UUID) et est enregistrée sur le téléphone avant de partir.
- Le serveur corrige et renvoie le résultat ; le défi est terminé quand ce résultat est affiché (`catalogue-navigation-v1.md`).

### E2. Doubles soumissions

- « Valider » est désactivé dès le premier appui.
- Un renvoi réutilise toujours la même clé.
- Côté Supabase, la clé est unique : un envoi déjà reçu renvoie le résultat existant, sans nouvelle tentative, progression ni point.

## 3. Coupure et service indisponible

| Situation | Comportement |
| --- | --- |
| Pas de réseau ou délai de 10 s dépassé | « Envoi non confirmé », réponse gardée, bouton « Réessayer l'envoi » |
| Service indisponible (erreur 5xx) | Même écran : « Haiko ne répond pas pour le moment » |
| Session expirée (401) | Retour à la connexion (A4) ; la réponse reste en attente |
| Envoi refusé (autre erreur 4xx) | « Ce résultat n'a pas pu être enregistré », pas de renvoi |
| Contenu jamais chargé | Écran 12 « Oups, plus de réseau » avec « Réessayer » |

- Un indicateur « Hors ligne » reste visible tant qu'il n'y a pas de réseau.
- Aucun code d'erreur n'est montré à l'élève.

## 4. Nouvelle tentative réseau

- Renvoi automatique au retour du réseau et à l'ouverture de l'app.
- Renvoi manuel avec « Réessayer l'envoi ».
- Pendant que l'app est ouverte : nouvel essai après 2 s, 5 s, 15 s, 30 s, puis toutes les 60 s.
- Les réponses en attente partent dans l'ordre, une à la fois, et survivent à la fermeture de l'app.
- Tant que l'envoi n'est pas confirmé, pas de nouvelle tentative sur ce défi ; les autres contenus restent accessibles.

## 5. Contenus hors ligne

| Contenu | Hors ligne |
| --- | --- |
| Catalogue et progression déjà chargés | Oui, avec « Mis à jour le … » |
| Mini-leçons de la notion ouverte | Oui, préchargées à l'ouverture de la notion |
| Résultats et explications déjà affichés | Oui |
| Défi jamais démarré | Non |
| Envoi d'une réponse, connexion, classement | Non |

- Un contenu est remplacé quand le serveur en publie une version plus récente.
- Déconnexion (complète A5) : contenus hors ligne et réponses en attente sont supprimés. Si des réponses attendent, l'app prévient avant de déconnecter.

## 6. Décisions reportées

| Fonctionnalité | Décision |
| --- | --- |
| Passer les 2 défis « minimum local » en QCM | Reportée (choix de contenu) |
| Négatifs, racines, parenthèses, autres puissances | Reportée au lot suivant |
| Envoi app fermée (arrière-plan) | Reportée |
| Téléchargement d'une notion entière | Reportée |
| Accessibilité du pavé (TalkBack) | Reportée au sprint 4 |

## 7. Scénarios d'acceptation

| ID | Scénario | Résultat attendu |
| --- | --- | --- |
| SAI-01 | Saisir 38.9 sur un défi nombre | Accepté comme 38,9 |
| SAI-02 | Remplir les cases avec 3, -10 et 2 | Accepté comme 3x² − 10x + 2 |
| SAI-03 | Valider un champ vide ou « 1,,2 » | Message, aucun envoi |
| SAI-04 | Double appui sur « Valider » | Une seule tentative |
| SAI-05 | Valider sans réseau | « Envoi non confirmé », réponse gardée |
| SAI-06 | Retour du réseau | Envoi automatique, résultat affiché |
| SAI-07 | Réponse du serveur perdue puis renvoi | Ni doublon, ni progression en double |
| SAI-08 | Ouvrir hors ligne une mini-leçon déjà chargée | Mini-leçon affichée |
| SAI-09 | Ouvrir hors ligne un défi jamais démarré | Écran 12 |
| SAI-10 | Se déconnecter avec une réponse en attente | Avertissement avant déconnexion |

## 8. Prochaines étapes

Après validation :

1. Mettre à jour la maquette 07 (3 choix) et l'écran 12.
2. Ajouter au contrat d'import (tâche 1) le mode de saisie et, pour les 2 expressions, le gabarit à cases et les coefficients attendus.
3. Mettre à jour le backlog.
4. Attribuer les responsables et échéances des décisions reportées.

**Critère de clôture :** caractères et touches (S1–S2), soumission et double envoi (E1–E2), nouvelle tentative (4) et accès hors ligne (5) validés ou reportés.

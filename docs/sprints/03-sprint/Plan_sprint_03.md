# Sprint 3 — cadrage et suivi

**État :** livrables produits; validation collective et capacité/dates à confirmer  
**Préparée le :** 15 décembre 2026

## Objectif proposé

Préparer l’intégration du lot pilote dans l’application Android en fixant le contrat de données, les décisions fonctionnelles encore ouvertes et le parcours d’écran à implémenter.

## Faits du projet

- Les cinq tâches du sprint 2 sont marquées terminées. Le lot pilote validé par l’équipe comprend 3 notions, 15 mini-leçons et 75 défis.
- L’architecture V1 et le parcours utilisateur sont documentés. L’application Android doit utiliser React Native et Supabase. Le catalogue est réservé aux utilisateurs connectés. La mini-leçon précède le défi; la correction et l’explication apparaissent après l’envoi.
- Photo du backlog consultée lors du cadrage initial (15 décembre) : la production de contenu est terminée; l’affichage de la mini-leçon est « À faire »; plusieurs tâches d’authentification, de navigation et de défi n’ont pas de statut. Le suivi ci-dessous reflète l’avancement Sprint 3 communiqué le 17 décembre.
- Le cahier des charges donne, à titre indicatif, la période du **21 décembre 2026 au 3 janvier 2027** pour la conception technique et l’interface.

## Période et capacité

**Période proposée :** 21/12/2026–03/01/2027, selon le planning indicatif du cahier des charges. Les disponibilités pendant les fêtes restent à confirmer.

La capacité annoncée dans le cahier des charges est d’environ 24 heures par semaine et par membre, pour 120 heures par semaine. Le backlog du sprint 2 indique quatre développeurs et une personne responsable du projet, tandis que la note d’architecture actualisée le 9 décembre indique cinq développeurs. Il faut confirmer l’effectif et la capacité réellement disponibles avant de s’engager sur le périmètre.

## Suivi au 17 décembre 2026

D’après le responsable du projet, les tâches 1 à 4 sont terminées. Le parcours d’écran et ses scénarios sont rédigés; la relecture collective de la tâche 5 reste à consigner. Les livrables et références de travail sont reliés ci-dessous. Le plan initial n’atteste pas encore la confirmation des responsables, de la capacité ou des dates.

| Tâche | État de suivi | Référence de travail |
|---|---|---|
| 1. Contrat d’intégration du classeur pilote | Terminée selon le responsable; validation collective à consigner | [Contrat d’import V1](../../contenues/contrat-import-contenus-v1.md) |
| 2. Authentification et session | Terminée selon le responsable; validation collective à consigner | [Authentification et sessions V1](../../decisions/authentification-et-sessions-v1.md) |
| 3. Catalogue et navigation pédagogique | Terminée selon le responsable; validation collective à consigner | [Catalogue et navigation V1](../../decisions/catalogue-et-navigation-v1.md) |
| 4. Saisie, réseau et hors ligne | Terminée selon le responsable; validation collective à consigner | [Saisie et réseau V1](../../decisions/saisie-et-reseau-v1.md) |
| 5. Parcours d’écran et scénarios d’acceptation | Livrable rédigé; relecture collective encore attendue | [Référence de parcours et d’acceptation](../../maquettes/parcours-ecrans-acceptation-v1.md) |

## Périmètre du sprint (cadrage initial)

| Ordre | Tâche | Description | Taille indicative | Responsable | Dépendances | Critère de réussite |
|---|---|---|---|---|---|---|
| 1 | Définir le contrat d’intégration du classeur pilote | Examiner le classeur et définir comment chaque champ sera identifié, relié et chargé dans l’application. Préciser formats, champs obligatoires, contrôles, erreurs d’import et disponibilité des réponses attendues. | Moyenne | À attribuer | Classeur pilote validé; architecture V1 | Une spécification relie les colonnes du classeur aux données de l’application : branche, notion, niveau, identifiants, mini-leçon, défi, type de réponse, choix, correction, équivalences, unités, précision et médias. Elle décrit les contrôles d’import et préserve les identifiants de liaison. La réponse attendue n’est fournie qu’au démarrage du défi concerné. |
| 2 | Fermer les décisions d’authentification et de session | Parcourir la création de compte et la connexion, puis choisir les règles de mot de passe, de vérification et récupération, de durée de session, de déconnexion et de liaison des comptes e-mail et Google. Documenter les choix ou les reports. | Moyenne | À attribuer | Architecture et hébergement validés; exigences d’authentification | Les règles de mot de passe, vérification d’adresse, récupération, durée de session, déconnexion et liaison entre comptes e-mail et Google sont décidées ou explicitement reportées. Les décisions sont consignées dans les documents de référence. |
| 3 | Fixer le comportement du catalogue et de la navigation pédagogique | Décrire les informations et états que le catalogue présente pour chaque notion, dont la progression et la notion en cours. Définir comment l’utilisateur choisit ou reprend une notion, accède à la mini-leçon, peut la passer, puis démarre le défi suivant. Préciser le comportement après une erreur et lors des nouvelles tentatives afin que le parcours soit cohérent. | Moyenne | À attribuer | Cadrage des notions; parcours utilisateur; classeur validé | L’équipe décide des informations affichées pour chaque notion, de l’emplacement de la notion en cours, du choix du défi suivant et du comportement des retentatives. Le parcours notion → mini-leçon → défi est cohérent avec la possibilité de passer la mini-leçon. |
| 4 | Préciser la saisie et les cas de réseau ou de service indisponible | Inventorier les caractères et commandes nécessaires, puis définir l’envoi des réponses, la prévention des doubles soumissions, les retours en cas de coupure, la nouvelle tentative et l’accès hors ligne aux contenus déjà chargés. | Moyenne | À attribuer | Règles des défis et des équivalences; architecture V1 | Les caractères et touches nécessaires aux réponses texte du pilote sont définis. Les règles de soumission, de double envoi, de nouvelle tentative réseau et d’accès aux contenus déjà chargés sont décidées ou reportées explicitement. |
| 5 | Valider le parcours d’écran et préparer les scénarios d’acceptation | Assembler les décisions en un parcours annoté, écran par écran. Relever les états et transitions à prévoir, écrire les scénarios de vérification du pilote et les faire relire par l’équipe. | Petite | À attribuer | Tâches 1 à 4; maquettes existantes | Un parcours annoté couvre la connexion, le catalogue, la notion en cours, l’ouverture ou le passage de la mini-leçon, le défi, la saisie et l’affichage de l’explication. Les scénarios vérifient les 3 notions pilotes, les liens mini-leçon/défi, les deux formats de réponse et les tailles d’écran Android retenues. |

## Définition de fini du sprint

- Le contrat d’intégration et les décisions nécessaires au développement sont écrits et relus par l’équipe.
- Les choix reportés ont un responsable et une échéance de décision.
- Le parcours d’écran et les scénarios d’acceptation sont prêts à guider l’implémentation.
- Les responsabilités, la capacité et les dates du sprint sont confirmées.

## Suite envisagée

Le sprint suivant pourra mettre en œuvre le premier parcours de bout en bout : compte, choix d’une notion, mini-leçon, défi, réponse et explication, puis les points et le classement selon la capacité disponible.

## Références

- [Backlog technique](../../backlog_tech.xlsx)
- [Cahier des charges](../../cahier%20de%20charges/Cahier_des_charges_Haiko.pdf)
- [Architecture technique V1](../../architecture/architecture-haiko-v1.md)
- [Parcours utilisateur V1](../../decisions/parcours-utilisateur-v1.md)
- [Format des mini-leçons](../../decisions/format-mini-lecons-v1.md)
- [Règles des défis](../../decisions/regles-defis-v1.md)
- [Validation du lot pilote](../../revues/validation-contenus-pilote-2026-12-15.md)
- [Authentification et sessions V1](../../decisions/authentification-et-sessions-v1.md)
- [Catalogue et navigation V1](../../decisions/catalogue-et-navigation-v1.md)
- [Saisie et réseau V1](../../decisions/saisie-et-reseau-v1.md)
- [Parcours d’écran et acceptation V1](../../maquettes/parcours-ecrans-acceptation-v1.md)

# Catalogue et navigation pédagogique — V1

**Statut :** décisions validées et appliquées au Sprint 4 (confirmation du responsable du projet, 17 décembre 2026)
**Source de travail :** [livrable Sprint 3 — catalogue et navigation](../sprints/03-sprint/Livrables/catalogue-navigation-v1.md)  
**Données de référence :** [contrat d’intégration du classeur pilote](../contenus/contrat-import-contenus-v1.md) et [lot pilote validé](../revues/validation-contenus-pilote-2026-12-15.md).

## Décisions retenues

- Organiser la navigation selon **branche → notion → mini-leçon → défi**. Le catalogue est réservé aux utilisateurs connectés.
- Afficher les branches qui ont du contenu publié, puis les notions de la branche choisie. Masquer une branche sans notion publiée; une notion sans défi publié est visible comme indisponible et n’est pas lançable.
- Sur chaque notion, afficher le niveau pédagogique s’il est défini, les défis terminés / publiés, le pourcentage et l’état À commencer, En cours ou Terminée. Ne pas déduire une série scolaire d’un niveau de difficulté.
- Mémoriser pour le compte la dernière notion ouverte. À la connexion, reprendre cette notion si elle existe toujours et possède du contenu publié; sinon ouvrir le catalogue. Ouvrir une branche sans entrer dans une notion ne change pas cette valeur.
- Afficher les mini-leçons dans l’ordre éditorial et indiquer la progression et le prochain défi proposé. Les contenus demeurent librement consultables; la progression ne verrouille pas les autres notions ou défis.
- Proposer d’abord le prochain défi non terminé de la mini-leçon, puis permettre le choix d’un autre défi. Présenter sa mini-leçon avant chaque nouvelle tentative, avec une action pour la passer. Le passage ne fait avancer aucune progression et n’attribue pas le bonus de leçon.
- Considérer un défi terminé lorsque le résultat de la réponse est affiché, que la réponse soit juste ou fausse. Une tentative réseau non confirmée ne fait pas avancer la progression. Le même défi ne compte qu’une fois dans la progression.
- Après une réponse fausse, proposer « Réessayer » et « Retour à la notion »; réessayer relance le même défi en reproposant la mini-leçon, qui peut être passée. Après une réponse juste, proposer le prochain défi non terminé de la même leçon, puis de la notion, ou le retour à la notion.
- Garder les défis terminés disponibles pour révision. Les retentatives ne donnent pas de progression supplémentaire; les points suivent les règles de [points et classement](points-classement-v1.md).
- En cas d’échec de chargement, préserver le contexte courant et proposer une reprise. Pour les envois, appliquer la clé idempotente et les règles de [saisie et réseau](saisie-et-reseau-v1.md).

## Scénarios d’acceptation

Les six scénarios NAV du [livrable de sprint](../sprints/03-sprint/Livrables/catalogue-navigation-v1.md) servent de base de recette : reprise de la notion, progression, passage de la leçon, premier échec, suite après réussite et reprise réseau.

## Consolidation Sprint 4

Le lot publié rend huit notions, 40 mini-leçons et 200 défis disponibles, sans déclarer terminée la couverture des dix notions du lancement. Le catalogue ne montre que les contenus publiés; les identifiants et rattachements importés sont la source de vérité, et les deux défis de recette ne sont pas codés en dur.

Le comportement « Passer » est confirmé : il ouvre le défi sans créer de tentative, progression ou bonus de mini-leçon. Le comportement « Continuer » ouvre le prochain défi prévu. Après correction du parcours, ces deux actions ne sont plus interchangeables.

## Détails d’interface à finaliser

Les décisions de navigation sont validées. Les libellés exacts et leur correspondance avec les maquettes se figent lors de la mise en œuvre; tout report déjà convenu garde son responsable et son échéance.

## Historique et liens

Ce document est la référence validée pour le catalogue et la navigation pédagogique. Le livrable de sprint est conservé comme trace. Le parcours général de connexion aux écrans de défi figure dans [Parcours utilisateur V1](parcours-utilisateur-v1.md); les écrans et scénarios bout en bout sont dans [Parcours d’écran et acceptation V1](../maquettes/parcours-ecrans-acceptation-v1.md).

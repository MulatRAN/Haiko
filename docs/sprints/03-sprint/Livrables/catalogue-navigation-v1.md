# Catalogue et navigation pédagogique — V1

**Statut :** livrable Sprint 3 conservé comme historique; référence de travail : [Catalogue et navigation pédagogique V1](../../../decisions/catalogue-et-navigation-v1.md). Décisions validées par l’équipe le 17/12/2026  
**Périmètre :** catalogue des branches et notions, reprise de la notion en cours, progression, choix des mini-leçons et des défis, retentatives.  
**Références :** cadrage des notions, parcours utilisateur, format des mini-leçons, règles des défis et lot pilote validé.

## Principes

- Le catalogue suit la hiérarchie **branche → notion → mini-leçon → défi**. Aucun contenu n’est accessible avant connexion.
- L’utilisateur choisit une notion et un défi; l’application propose un chemin de reprise, sans imposer d’ordre ni verrouiller les autres contenus.
- La progression mesure les défis terminés, pas les seules réussites. Une réponse incorrecte consultée sur l’écran de résultat compte donc comme terminée.
- La notion en cours est un repère de reprise personnel; elle ne signifie ni que la notion est achevée ni que d’autres notions sont bloquées.

## Écrans et informations

### Catalogue des branches

Afficher les branches retenues, avec le nom et le nombre de notions publiées dans chacune. L’ouverture d’une branche affiche ses notions. Pour le lot pilote, seules les notions publiées sont visibles; une branche sans notion publiée est masquée. Si le catalogue entier ne contient aucun contenu publié, afficher un état vide explicatif et une action pour réessayer le chargement.

### Liste des notions d’une branche

Chaque carte de notion affiche :

- le nom de la notion;
- son niveau ou public pédagogique lorsqu’il est défini dans les données (par exemple « socle » ou « approfondissement Terminale »), sans déduire une série scolaire d’un niveau de difficulté;
- la progression **défis terminés / défis publiés** et son pourcentage;
- un état lisible : **À commencer** (0 défi terminé), **En cours** (au moins un défi terminé et au moins un restant), ou **Terminée** (tous les défis publiés terminés);
- pour la notion en cours, une action principale **Reprendre**. Pour les autres, l’action est **Ouvrir**.

Une notion ne contenant aucun défi publié affiche « Contenu bientôt disponible » et n’est pas ouvrable. Une erreur de chargement conserve la sélection courante et propose une nouvelle tentative; elle ne modifie ni la progression ni la notion en cours.

### Détail d’une notion

Afficher le nom de la notion, sa progression globale, puis ses mini-leçons dans l’ordre éditorial du catalogue. Chaque mini-leçon montre son titre, son niveau de difficulté et les défis terminés / total. Les états sont les mêmes que pour une notion : à commencer, en cours, terminée. Les défis ne sont pas verrouillés par l’achèvement des leçons précédentes.

La carte de mini-leçon propose **Commencer** si aucun défi de la leçon n’a été terminé, ou **Continuer** sinon. Elle indique également le prochain défi proposé. L’utilisateur peut ouvrir une autre mini-leçon ou un autre défi disponible à tout moment.

## Progression et notion en cours

- Un défi est terminé dès que l’utilisateur a soumis une réponse et que son résultat (juste ou faux) a été affiché. Passer une mini-leçon, quitter un défi sans soumettre, ou rencontrer une erreur réseau avant confirmation ne termine pas le défi.
- La progression d’une mini-leçon est `défis terminés de cette mini-leçon / défis publiés qui lui sont associés`. La progression d’une notion est `défis terminés de cette notion / défis publiés qui lui sont associés`. Les pourcentages sont arrondis à l’entier le plus proche. Un dénominateur nul donne un état indisponible, jamais 100 %.
- Un défi compte une seule fois dans la progression, même après plusieurs tentatives. Le compteur avance au premier résultat confirmé; une reprise réseau du même envoi ne crée pas de doublon.
- Lorsqu’une notion est ouverte, elle devient la **notion en cours**. Cette valeur est enregistrée pour le compte et remplace la précédente. Ouvrir ou parcourir une branche sans entrer dans une notion ne la change pas.
- Après connexion, reprendre la dernière notion ouverte si elle existe encore et contient du contenu publié; sinon afficher le catalogue des branches. Dans le détail de la notion reprise, proposer le premier défi non terminé selon l’ordre éditorial. Si tout est terminé, proposer de revoir les défis ou de choisir une autre notion.
- Si la notion mémorisée a été retirée ou ne contient plus de défi publié, ne pas bloquer l’utilisateur : afficher le catalogue et choisir comme notion en cours la prochaine notion disponible seulement lorsqu’il l’ouvre.

## Choix du défi et passage de la mini-leçon

Depuis une mini-leçon, proposer d’abord son premier défi non terminé dans l’ordre éditorial. L’utilisateur peut aussi choisir un autre défi de cette leçon dans la liste. Si tous ses défis sont terminés, les laisser accessibles pour révision et retentative, sans les présenter comme nouvel avancement.

Avant chaque nouvelle tentative, afficher la mini-leçon associée. Elle peut être passée avec l’action **Passer et commencer le défi**; le défi démarre alors immédiatement. Passer ne modifie aucune progression et n’attribue pas le bonus de mini-leçon. L’utilisateur peut revenir à la leçon depuis le défi avant d’envoyer sa réponse.

## Résultat, erreur et retentative

- Après soumission, afficher le résultat et l’explication avant de proposer la suite. Une réponse incorrecte termine cette occurrence pour la progression, mais ne marque pas le défi comme réussi.
- Après une erreur, proposer deux actions claires : **Réessayer** et **Retour à la notion**. Réessayer démarre une nouvelle tentative du même défi et repasse par sa mini-leçon, avec possibilité de la passer. Ne pas ouvrir automatiquement un autre défi après une erreur.
- Après une réponse correcte, proposer **Défi suivant** et **Retour à la notion**. « Défi suivant » ouvre le premier défi non terminé de la même mini-leçon, s’il y en a un; sinon il ouvre le premier défi non terminé de la notion, en respectant l’ordre éditorial. S’il n’en reste aucun dans la notion, proposer le retour à la notion et le choix d’une autre notion.
- Les défis terminés restent accessibles depuis la liste pour révision et nouvelle tentative. Une nouvelle tentative après réussite affiche toujours le résultat, mais n’ajoute pas de progression et ne donne pas une seconde attribution de points. Les pénalités et points suivent les règles définies dans `regles-defis-v1.md` et `points-classement-v1.md`.
- En cas d’erreur réseau pendant l’envoi, garder la réponse saisie et afficher **Envoi non confirmé** avec une action **Réessayer l’envoi**. Réutiliser la même tentative et la même clé idempotente; ne pas incrémenter la progression ni autoriser une nouvelle tentative tant que le résultat de cet envoi n’est pas connu. Si le serveur confirme que l’envoi n’a pas été reçu, permettre de le soumettre à nouveau sans perdre la réponse.

## Règles de transition résumées

| Depuis | Action | Arrivée |
|---|---|---|
| Connexion réussie | Une notion en cours existe et reste disponible | Détail de cette notion, avec reprise proposée |
| Connexion réussie | Aucune notion en cours disponible | Catalogue des branches |
| Branche | Ouvrir une notion | Détail de la notion; elle devient la notion en cours |
| Notion | Commencer/continuer une mini-leçon | Mini-leçon du prochain défi non terminé |
| Mini-leçon | Passer ou continuer | Défi associé |
| Résultat faux | Réessayer | Même défi, nouvelle tentative, mini-leçon à nouveau proposée |
| Résultat juste | Défi suivant | Prochain défi non terminé de la leçon, puis de la notion |
| Résultat | Retour à la notion | Détail de la notion et progression actualisée |

## Scénarios d’acceptation

1. Un compte sans notion mémorisée arrive au catalogue; ouvrir une notion en fait la notion en cours, et la retrouver après déconnexion/reconnexion.
2. Une branche montre ses notions publiées avec états et fractions de progression cohérents; une notion sans défi n’est pas lançable.
3. Passer la leçon lance le défi mais ne fait avancer aucune progression. Soumettre une réponse fausse puis afficher le résultat fait avancer la progression une fois.
4. Depuis un résultat faux, « Réessayer » relance le même défi et sa leçon; un nouvel échec ne double pas la progression. Une réussite ultérieure permet de poursuivre au défi suivant.
5. Depuis un résultat juste, « Défi suivant » choisit le prochain défi non terminé de la leçon, puis de la notion; une notion terminée laisse ses défis accessibles à la révision.
6. Après une erreur réseau d’envoi, la réponse reste saisie; une reprise du même envoi ne crée ni tentative ni progression supplémentaire.

## Points explicitement retenus

Le détail de notion et le parcours automatique suivent l’ordre éditorial, mais les contenus restent librement consultables. La mini-leçon est reproposée à chaque nouvelle tentative, tout en pouvant être passée. Cette règle préserve la préparation pédagogique avant un défi sans empêcher une reprise directe après erreur.

Le présent document complète `parcours-utilisateur-v1.md`. La validation par l’équipe reste à consigner; les choix de cette proposition peuvent alors être repris dans les maquettes et les critères d’acceptation du sprint.

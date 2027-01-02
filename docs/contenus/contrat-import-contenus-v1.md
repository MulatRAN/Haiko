# Contrat d’intégration du classeur de contenus pilote — V1

**Périmètre actualisé** — Huit notions publiées au Sprint 4. La publication porte sur l’instantané approuvé décrit dans le rapport de publication.

**Livrable de sprint associé :** [parcours, saisie et scénarios d’acceptation](../sprints/03-sprint/Livrables/parcours-ecrans-et-acceptation-v1.md)

**Inspection du classeur partagé :** 16 décembre 2026

**Périmètre :** import des mini-leçons et défis du lot pilote dans le catalogue Haiko

Ce contrat décrit la correspondance entre le classeur éditorial et le modèle logique de l’application. Il ne constitue ni une migration SQL ni un contrat d’API final : l’application contient actuellement le squelette Expo et les services Supabase/R2 sont une architecture cible, pas une implémentation existante.

## Sources et format d’entrée

- Ancien classeur partagé, à vérifier avant toute reprise : [Classeur_contenus_pilote](https://docs.google.com/spreadsheets/d/16nETCYpmLvjgsmA5kUd3N7zoH6-fqwXaLC1yWCJ88aA/edit?gid=1534684771#gid=1534684771).
- Version de travail conservée dans le dépôt : [Classeur_contenus_pilote.xlsx](./Classeur_contenus_pilote.xlsx).
- Onglets de données : **Mini-leçons** et **Défis**. **Guide de saisie** est une notice, pas une table de données.
- Pour chaque mise en production, exporter et figer une copie `.xlsx` approuvée. Un export CSV UTF-8 par onglet peut servir aux contrôles, mais ne doit pas être utilisé seul pour importer les deux tables.
- Repérer les en-têtes par leur nom exact, pas par leur position de colonne. Les lignes de titre et de consignes au-dessus des en-têtes ne sont pas des données. Ignorer mise en forme, filtres et commentaires comme valeurs métier.
- Lire les cellules textuelles comme des chaînes. Ne pas convertir automatiquement les réponses, choix ou nombres décimaux en nombres machine : préserver virgules, points, fractions, unités et notation mathématique. Seuls les champs de rang sont convertis en entiers.
- `Mots (auto)` est calculé dans le classeur; ne pas en faire un champ de contenu. Recalculer le contrôle de longueur à l’import.

- Ignorer une éventuelle colonne historique `Auteur`. Elle ne fait pas partie du contrat.

## Identités et liens

Le parcours de données suit **branche → notion → mini-leçon → défi**.

1. `ID leçon` est la clé stable d’une mini-leçon (`LE-PER-01`). Elle n’est pas régénérée à l’import.
2. `ID défi` est la clé stable d’un défi (`DE-PER-01-01`). Elle n’est pas régénérée à l’import.
3. `ID leçon` dans l’onglet **Défis** est une référence obligatoire vers `ID leçon` dans **Mini-leçons**. Un défi appartient à cette mini-leçon; sa notion et sa branche sont ensuite déduites de celle-ci.
4. Le classeur fournit les noms de **Branche** et **Notion**, pas leurs identifiants techniques. Résoudre ces libellés par correspondance exacte avec le référentiel canonique de l’application. Ne pas créer de branche ou notion à partir d’une chaîne inconnue et ne pas utiliser de rapprochement approximatif.
5. Vérifier la correspondance de référence suivante pour le lot pilote :

| Notion canonique | Branche canonique |
|---|---|
| Comprendre les pourcentages | Statistiques et organisation des données |
| Les augmentations et les réductions | Statistiques et organisation des données |
| Les suites arithmétiques | Suites numériques |
| Les suites géométriques | Suites numériques |
| Comprendre la dérivée | Fonctions et analyse |
| Calculer une dérivée | Fonctions et analyse |
| Étudier les variations d’une fonction | Fonctions et analyse |
| Trouver un maximum ou un minimum | Fonctions et analyse |

Une divergence entre la branche ou la notion d’un défi et celles de sa mini-leçon est une erreur, même si les deux valeurs existent séparément.

## Correspondance des colonnes — Mini-leçons

| Colonne du classeur | Type logique / destination | Obligation et contrôles |
|---|---|---|
| `ID leçon` | Chaîne; identifiant stable de la mini-leçon | Obligatoire, unique, non modifiable. Rejeter les doublons et les identifiants vides. |
| `Notion` | Référence vers une notion existante | Obligatoire; correspondance exacte au référentiel et cohérence avec `Branche`. |
| `Niveau de difficulté` | Enumération pédagogique : `Facile`, `Intermédiaire`, `Avancée` | Obligatoire; accepter uniquement ces valeurs. `Avancée` correspond au niveau Terminale. Ce niveau décrit la mini-leçon, pas automatiquement le barème du défi. |
| `N° leçon` | Entier de présentation | Obligatoire de 1 à 5 et unique dans la notion. Le rang ne se déduit jamais de l’identifiant historique. |
| `Titre` | Chaîne affichée comme titre | Obligatoire, non vide après retrait des espaces périphériques. |
| `Rappel utile` | Texte pédagogique | Obligatoire et non vide. À conserver comme texte, sans le transformer en HTML exécutable. |
| `Piste de démarche` | Texte pédagogique | Obligatoire et non vide. Avec le rappel, satisfaire la limite validée de 30 à 100 mots, hors titre et formules. |
| `Références média` | Zéro ou plusieurs références d’assets | Facultatif. Chaque référence doit correspondre exactement à un asset remis avec un manifeste; une cellule contenant plusieurs références les sépare par `|`. Pas d’URL publique ni de fichier incorporé dans la cellule. |
| `Mots (auto)` | Valeur de contrôle calculée | Ne pas importer. Recalculer la longueur du rappel et de la piste; signaler une valeur de formule absente ou incohérente sans la prendre pour une source de vérité. |
| `Statut` | État éditorial | Obligatoire. Seules les lignes `Validé` sont publiables; `À rédiger` et `En relecture` ne sont pas importées. |
| `Relecture / commentaires` | Métadonnée éditoriale | Facultatif; conservé dans le rapport de contrôle si utile, jamais exposé dans l’application. |
| `Branche` | Référence de contrôle vers une branche existante | Obligatoire; doit être la branche canonique de la notion. La relation applicative passe par la notion. |

## Correspondance des colonnes — Défis

| Colonne du classeur | Type logique / destination | Obligation et contrôles |
|---|---|---|
| `ID défi` | Chaîne; identifiant stable du défi | Obligatoire et unique; ne pas le régénérer. |
| `ID leçon` | Référence vers la mini-leçon | Obligatoire; la cible doit exister et être publiable dans le même lot. |
| `Notion` | Libellé de contrôle | Obligatoire; doit correspondre exactement à la notion de la mini-leçon liée. La relation applicative est déduite de celle-ci. |
| `N° défi` | Entier de présentation | Obligatoire; de 1 à 5, unique au sein de la mini-leçon. |
| `Type de réponse` | Enumération : `Choix multiple` ou `Texte` | Obligatoire; toute autre valeur est rejetée. |
| `Question` | Texte de l’énoncé | Obligatoire, non vide; une seule question autonome par défi. |
| `Choix A`, `Choix B`, `Choix C` | Trois chaînes de choix | Obligatoires uniquement pour `Choix multiple`; les trois doivent être non vides et distinctes. Vides pour `Texte`. |
| `Réponse attendue` | Clé de choix ou chaîne attendue | Obligatoire. Pour un QCM, exactement `A`, `B` ou `C`; pour un défi texte, la réponse de référence, conservée comme chaîne. |
| `Explication` | Texte de correction | Obligatoire et non vide; affichée après la soumission, conformément aux règles du défi. |
| `Formes acceptées (texte)` | Liste de variantes textuelles | Obligatoire pour `Texte`, vide pour QCM. Séparateur `|`; inclure la réponse attendue ou une forme que les règles communes normalisent vers elle. Vérifier qu’aucune variante acceptée n’est équivalente à une forme refusée. |
| `Formes refusées (texte)` | Exemples de réponses incorrectes | Obligatoire pour `Texte`, vide pour QCM. Séparateur `|`; chaque élément doit être un exemple de réponse, pas une consigne générale. La réponse vide est refusée par la validation et n’a pas à être encodée comme variante. Cette liste sert de cas de contrôle, pas de liste noire exhaustive. |
| `Unité` | Chaîne d’unité | Facultatif si aucune unité ne s’applique; sinon préciser l’unité attendue et vérifier qu’elle concorde avec l’énoncé et la réponse. |
| `Précision requise` | Chaîne de règle de précision | Facultatif si aucune précision particulière n’est requise; sinon exprimer sans ambiguïté l’arrondi ou la forme exacte. |
| `Statut` | État éditorial | Obligatoire; seule la valeur `Validé` peut être publiée. |
| `Relecture / commentaires` | Métadonnée éditoriale | Facultatif; exclu du contenu affiché. |
| `Branche` | Libellé de contrôle | Obligatoire; doit correspondre à la branche de la notion de la mini-leçon liée. La relation applicative passe par la notion. |
| `Références média` | Fichier facultatif | Même règle que pour les mini-leçons. |

Pour un QCM, la lettre attendue désigne l’unique choix enregistré comme correct. L’importeur peut vérifier la structure (trois choix distincts et une seule lettre attendue), mais la validité mathématique de la réponse et la qualité des distracteurs nécessitent une relecture éditoriale.

### Règles des réponses texte

Appliquer les règles validées de [regles-defis-v1.md](../decisions/regles-defis-v1.md) et [equivalences-reponses-v1.md](../decisions/equivalences-reponses-v1.md) : espaces périphériques ignorés, virgule et point décimal acceptés, fractions de même valeur et zéros décimaux finaux acceptés, unité et précision respectées. Les variantes algébriques ne sont admises que si elles sont explicitement renseignées pour le défi. Ne pas interpréter le champ « formes refusées » comme une règle exhaustive qui rendrait toute forme non listée incorrecte.

## Contrôles de cohérence et erreurs

L’import se fait d’abord en prévalidation, puis en publication atomique. Une erreur bloque l’ensemble du lot : ne pas publier seulement les lignes valides ni effacer le catalogue déjà publié. L’absence d’une ligne dans un nouvel export ne supprime pas automatiquement son contenu existant.

| Contrôle | Erreur bloquante |
|---|---|
| Onglets et en-têtes | Onglet requis absent, en-tête requis absent/dupliqué, colonne obligatoire renommée ou type de réponse inconnu. |
| Identifiants | Identifiant vide ou dupliqué; identifiant défi lié à une leçon absente; rang dupliqué dans une leçon. |
| Référentiel | Notion ou branche inconnue; branche-notion invalide; notion ou branche du défi différente de celle de sa leçon. |
| Publication | Une ligne du lot n’est pas `Validé`; mini-leçon ou défi requis incomplet. |
| Couverture du pilote | Exiger les huit notions canoniques, cinq mini-leçons par notion et cinq défis par leçon, soit 40 mini-leçons et 200 défis. |
| Mini-leçon | Niveau invalide; rappel/piste vide ou hors de la limite 30–100 mots; média non résolu; rang absent ou invalide. |
| QCM | Choix manquant ou dupliqué; clé attendue autre que A/B/C; formes de réponse texte renseignées. |
| Texte | Réponse attendue ou listes de formes manquantes; séparateur ambigu; variante acceptée incorrecte ou en conflit avec un exemple refusé; choix QCM renseigné. |
| Cohérence pédagogique | Question/réponse/explication incohérentes, unité ou précision contradictoire, ou variation de statut de publication dans un même lot. |
| Médias | Référence absente du manifeste ou asset non disponible. Le fichier média est remis séparément; le classeur ne le transporte pas. |

Chaque erreur doit être rapportée avec l’onglet, le numéro de ligne source, l’identifiant si disponible, le champ, un code stable et un message explicite. Les avertissements (par exemple commentaire présent ou formule de mots indisponible) sont séparés des erreurs et ne doivent pas être silencieusement convertis en succès. Le rapport indique les totaux lus, acceptés, rejetés et les motifs. Une publication n’est possible qu’après correction et nouvelle validation complète.

Une réimportation du même instantané ne doit pas créer de doublons. Les identifiants restent stables; une modification de contenu sous un identifiant publié nécessite une nouvelle livraison approuvée. Une suppression ou un retrait doit être explicite, jamais inféré de l’absence d’une ligne.

## Disponibilité des réponses attendues

- Le chargement général du catalogue fournit les branches, notions, mini-leçons et métadonnées des défis nécessaires à la navigation, **sans aucune réponse attendue ni liste de formes de réponse d’autres défis**.
- Après la mini-leçon (ou si l’utilisateur la passe), au démarrage d’un défi précis, l’application reçoit uniquement les données de ce défi : ses choix, sa réponse attendue et ses règles de comparaison, pour permettre la correction locale.
- La réponse attendue est donc techniquement présente sur l’appareil dès l’ouverture du défi, avant la soumission; elle n’est pas un secret. L’interface la masque jusqu’à l’envoi, puis affiche le résultat et l’explication. Ne jamais prétendre qu’elle est protégée par le simple masquage visuel.
- Pour les points, le client envoie la réponse brute, pas un booléen `correct` ni un score faisant autorité. Le serveur la revérifie pour l’attribution selon l’architecture V1.
- Les médias référencés restent privés dans R2; l’application ne stocke que les références et l’accès passe par le Worker authentifié défini dans l’architecture.

## Contrôle local

Exécuter `node scripts/check-pilot.mjs` à la racine pour vérifier les rangs, les liens entre leçons et défis, les formats de réponse et les empreintes des images dans l’export JSON. Après une modification du classeur, synchroniser ses exports avant ce contrôle. La relecture des mathématiques reste distincte.

## Publication Sprint 4

L’instantané publié le 21 décembre 2026 est conservé dans [`Livrables/instantanes/`](../sprints/04-sprint/Livrables/instantanes/20261221T164206Z-a88dabaad38e/). Son empreinte SHA-256 est `a88dabaad38ece3bff18e4915f3a281f6dc5d259a0606776a3f7693c9dc00dfb`.

La publication a produit 8 notions, 40 mini-leçons et 200 défis, puis le même import a été rejoué sans ajout, suppression ni modification. Toute nouvelle publication doit conserver la même séquence : prévalidation complète, publication atomique, rapport d’empreinte et rejeu idempotent. Le rapport de référence est [Publication du lot pilote](../sprints/04-sprint/Livrables/rapports/tache-01-publication-pilote.md).

## Avant publication

Le lot comporte 153 QCM et 47 réponses texte. Les 15 leçons et 75 défis initiaux gardent leurs identifiants. Mettre à jour leurs rattachements par identifiant, sans recréer les lignes. Les nouvelles références de média et les anciennes sont inventoriées dans [le manifeste](medias.json). Les fichiers de travail et leurs réponses restent hors du client.

La validation antérieure porte sur le lot initial. Relire les textes, les choix, les équivalences et les images avant de changer les statuts. La difficulté des points reste à préciser indépendamment du niveau de la leçon.

## Références de décision

- [Architecture Haiko V1](../architecture/architecture-haiko-v1.md)
- [Cadrage des notions du lancement](../decisions/cadrage-notions-lancement.md)
- [Règles des défis V1](../decisions/regles-defis-v1.md)
- [Équivalences des réponses libres V1](../decisions/equivalences-reponses-v1.md)
- [Format des mini-leçons V1](../decisions/format-mini-lecons-v1.md)
- [Validation du lot de contenus pilote](../revues/validation-contenus-pilote-2026-12-15.md)

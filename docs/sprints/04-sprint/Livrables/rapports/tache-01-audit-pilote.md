# Sprint 4 · Inspection du lot pilote et schéma proposé

**Archive de l’inspection initiale.** Les migrations ont été approuvées et appliquées après cette inspection. Voir le [rapport final de publication et de rejeu](tache-01-publication-pilote.md). L’instantané publié est conservé dans `../instantanes/`; la première capture a été retirée du worktree et reste récupérable au commit Git `e833cd7`.

## Comparaison Supabase du 21 décembre 2026 à 19 h 46 (UTC+03)

**En attente d’approbation des deux migrations.** L’équipe utilise [Haiko, branche main](https://supabase.com/dashboard/project/bsbmvexmesmoedhvuoad/database/schemas) pour le développement. Supabase l’étiquette « PRODUCTION ». L’autorisation reçue couvre uniquement l’inspection. Aucun changement de données, de structure ou de configuration.

| Constat dans le tableau de bord | Conséquence pour le pilote |
|---|---|
| Le schéma `public` ne contient aucune table ni vue. Le sélecteur ne propose aucun schéma métier Haiko. | Aucun catalogue existant identifié. Aucune relation, contrainte ou politique du catalogue à reprendre. Conserver les identifiants du classeur, y compris ceux du premier lot. |
| [Historique des migrations](https://supabase.com/dashboard/project/bsbmvexmesmoedhvuoad/database/migrations) sans migration enregistrée. [Fonctions publiques](https://supabase.com/dashboard/project/bsbmvexmesmoedhvuoad/database/functions) limitées à `rls_auto_enable`, de type `event_trigger`. | Créer les objets du pilote sans remplacer de fonction ni modifier les tables internes de Supabase. |
| [Data API](https://supabase.com/dashboard/project/bsbmvexmesmoedhvuoad/integrations/data_api/settings) expose `public` et `graphql_public`. L’exposition automatique des nouvelles tables est activée. | Garder `haiko_private` hors des schémas exposés. Retirer les droits directs sur les nouvelles tables, activer RLS et limiter les accès aux fonctions prévues. Aucun changement du réglage global. |

### Changements soumis à approbation

1. [Migration 01](../../../../../supabase/migrations/20261221170001_catalogue_pilote.sql) crée dans un schéma privé quatre tables pour les branches, notions, leçons et défis ainsi que le registre des imports. Les liens obligatoires, les rangs de 1 à 5 uniques par parent et les contraintes de réponse protègent le contenu. Seul le statut « Validé » est admis.
2. [Migration 02](../../../../../supabase/migrations/20261221170002_lecture_catalogue.sql) ajoute deux fonctions privées et deux points d’accès réservés aux utilisateurs connectés. Le catalogue général ne livre aucune réponse. Le détail renvoie la correction du seul défi demandé. Les exemples de réponses refusées restent privés.

Le contrôle visuel porte sur les objets et réglages visibles dans le tableau de bord. Les droits effectifs n’ont pas été testés par rôle. Aucun SQL exécuté. Avant application, confirmer que le schéma n’a pas changé et prévalider le lot corrigé ci-dessous. Après migration, vérifier les droits avant de publier. Aucune suppression, modification d’Auth, création de compte ou opération sur les médias n’est prévue.

## Mise à jour du 21 décembre 2026 à 19 h 42 (UTC+03)

**Les anomalies du classeur sont corrigées.** Les six cellules K6 à K11 portent désormais le statut « Validé ». Q206 est vide et la table des défis se termine en ligne 205. Le contrôle local retrouve 8 notions, 40 leçons et 200 défis validés (153 QCM et 47 réponses texte), sans anomalie bloquante. Les trois avertissements liés aux dessins restent valables. Aucun média importé.

L’[instantané publié](../instantanes/20261221T164206Z-a88dabaad38e/Classeur_contenus_pilote.xlsx) et son [inventaire](../instantanes/20261221T164206Z-a88dabaad38e/inventaire.json) remplacent la première capture. Capture à `2026-12-21T16:42:06.141Z`, 66 756 octets, SHA-256 `a88dabaad38ece3bff18e4915f3a281f6dc5d259a0606776a3f7693c9dc00dfb`.

La suite du rapport conserve les constats historiques de la première capture. Les deux mises à jour ci-dessus font foi pour la source et le schéma actuel.

## Historique du contrôle de 19 h 24

**Décision du 21 décembre 2026 — publication bloquée.** Les volumes attendus sont présents. Six mini-leçons doivent terminer leur relecture et une ligne de la table des défis ne contient qu’un statut. Il faut aussi identifier la base de développement avant de finaliser les migrations. Aucun changement en base, aucune publication et aucun transfert de média.

## Instantané contrôlé

| Repère | Valeur |
|---|---|
| Fichier enregistré au moment de la capture | `M:\Projet\Haiko\docs\contenues\Classeur_contenus_pilote.xlsx` |
| Capture | 21 décembre 2026 à 19 h 24 min 37,550 s (UTC+03), soit `2026-12-21T16:24:37.550Z` |
| Dernière écriture du fichier | `2026-12-21T16:21:41.373Z` |
| Taille | 66 696 octets |
| SHA-256 | `8279045881801b212dad91b1d50dde9c8ccb6efa622adc3bc6c388472fd2d635` |
| Copie binaire | Retirée du worktree après publication; récupérable dans Git au commit `e833cd7`, sous `docs/contenues/instantanes/20261221T162437Z-827904588180/`. |
| Contrôles détaillés | Inventaire historique récupérable au même commit Git `e833cd7`. |

Excel était ouvert. La capture couvre la version enregistrée, y compris les modifications locales par rapport à Git. Deux lectures consécutives ont produit les mêmes octets. La copie a été vérifiée par empreinte puis relue indépendamment avec Artifact Tool et openpyxl. Les exports JSON ou NDJSON préexistants et le SQL temporaire ne servent pas de source.

Toute correction enregistrée impose une **nouvelle capture** avec nouvelle empreinte et inventaire. La capture initiale est conservée dans l’historique Git; l’instantané publié et son inventaire sont conservés dans le worktree.

## Périmètre des lignes

Les trois onglets sont visibles. Les en-têtes sont en ligne 5. Les quatre premières lignes et la notice sont hors import. Les liens de l’inventaire sont relatifs au dossier du classeur d’origine.

| Onglet et table | Plage | Lignes retenues pour l’inspection | Résultat |
|---|---|---|---|
| Mini-leçons · MiniLeconsPilote | B5:M45 | 6–45 | 40 identifiants, 34 validés et 6 en relecture |
| Défis · DefisPilote | B5:T206 | 6–205 | 200 identifiants validés. La ligne 206 est signalée séparément |
| Guide de saisie · GuideSaisieContenus | B5:E36 | Aucune pour le lot | 31 lignes de notice, 6–36 |

Les 12 colonnes de mini-leçons et les 19 colonnes de défis correspondent au [contrat V1](../../../../contenus/contrat-import-contenus-v1.md). Aucun en-tête dupliqué. `Auteur` est absent et ignoré s’il réapparaît. Les commentaires, le compteur de mots et les références média sont exclus des données à publier.

| Notion dans l’ordre du classeur | Lignes des leçons | Lignes des défis | Leçons validées | Défis avec parent validé |
|---|---:|---:|---:|---:|
| Comprendre les pourcentages | 6–10 | 6–30 | 0/5 | 0/25 |
| Les augmentations et les réductions | 11–15 | 31–55 | 4/5 | 20/25 |
| Les suites arithmétiques | 16–20 | 56–80 | 5/5 | 25/25 |
| Les suites géométriques | 21–25 | 81–105 | 5/5 | 25/25 |
| Comprendre la dérivée | 26–30 | 106–130 | 5/5 | 25/25 |
| Calculer une dérivée | 31–35 | 131–155 | 5/5 | 25/25 |
| Étudier les variations d’une fonction | 36–40 | 156–180 | 5/5 | 25/25 |
| Trouver un maximum ou un minimum | 41–45 | 181–205 | 5/5 | 25/25 |
| **Total** | **40** | **200** | **34/40** | **170/200** |

### Anomalies à traiter

| Code | Cellules concernées | Constat et suite |
|---|---|---|
| `STATUS` | Mini-leçons!K6:K11 | `LE-PER-01`, `LE-PCT-02`, `LE-PER-02`, `LE-PCT-04`, `LE-PCT-05` et `LE-EVO-01` sont « En relecture ». Finaliser la relecture avant de les passer à « Validé ». |
| `PARENT_STATUS` | Défis!C6:C35 | 30 références valides pointent vers ces six leçons. Le blocage vient du statut du parent. Les liens ne demandent aucune réaffectation. |
| `ID_MISSING` | Défis!Q206 | « Validé » est la seule valeur de B206:T206. Cette ligne est dans la table Excel. Elle est exclue du décompte des défis mais bloque le lot. Vider la cellule si elle est accidentelle ou retirer la ligne vide de la table. |
| `DRAWING` (avertissement) | Mini-leçons!G19, G33, G36 | `LE-SUI-02`, `LE-CAL-03` et `LE-VAR-01` mentionnent un dessin. Vérifier leur lisibilité sans illustration avant diffusion. |

Sur 241 lignes non vides des deux tables, 204 passent les contrôles structurels et de statut, 36 sont bloquées directement ou par leur parent et une ligne supplémentaire est incomplète. La publication atomique exclut tout sous-lot. **Zéro ligne publiée.**

### Autres contrôles sur les lignes identifiées

- 3 branches et 8 couples notion–branche conformes au [cadrage](../../../../decisions/cadrage-notions-lancement.md). Chaque notion a cinq leçons et chaque leçon cinq défis. Les rangs vont de 1 à 5, sans doublon ni trou. Aucun identifiant répété, parent absent, champ obligatoire vide ou rattachement divergent. Les 40 titres et les 200 questions sont distincts.
- 3 leçons faciles, 6 intermédiaires et 31 avancées. Les 40 compteurs calculés concordent avec le découpage par espaces du rappel et de la piste, de 86 à 100 éléments. Ce décompte brut inclut les expressions mathématiques. Le contrôle pédagogique hors formules reste à faire en prévalidation.
- 153 QCM à trois choix distincts, chacun avec une clé A, B ou C. Les 47 réponses texte ont des listes acceptées et refusées disjointes après normalisation des nombres, y compris fractions, séparateurs décimaux et zéros finaux. Les expressions et réponses littérales suivent les variantes explicites. Les unités sont renseignées sur 84 défis et la précision sur 122. La validité mathématique des corrections et la cohérence sémantique des unités restent à vérifier.
- 40 liens de leçons et 32 liens de défis. Les 72 cibles Excel correspondent aux libellés, aux chemins du [manifeste](../../../../contenus/medias.json) et aux fichiers locaux. Tous sont des WebP. Aucun lien vidéo. Aucune image ou vidéo transférée, aucun chemin média prévu en base. Le contrôle porte sur les liens et la présence locale des fichiers.

## Historique des écarts avant accès au tableau de bord

Le dépôt sur `develop` à la révision `00828f1` contient [la configuration Supabase](../../../../../supabase/config.toml) et aucune migration SQL versionnée du catalogue. L’identifiant local `Haiko_code` ne permet pas d’identifier la base de développement. Aucune liaison de projet active n’est enregistrée et la CLI demande une connexion. Le tableau de bord Haiko affiche `main — PRODUCTION`. Le contrôle automatique a refusé la lecture du schéma de cette cible. **Le schéma distant reste inconnu.** Il serait prématuré de conclure que les tables sont absentes.

| Point | Écart ou incertitude | Proposition soumise à validation |
|---|---|---|
| Référentiel | L’[architecture V1](../../../../architecture/architecture-haiko-v1.md) cite encore quatre anciennes branches. Le contrat et le cadrage concordent sur trois branches pour le pilote. | Retenir Statistiques et organisation des données, Suites numériques et Fonctions et analyse. Résoudre les huit couples par libellé exact. Réutiliser les clés déjà présentes. Créer seulement les entrées manquantes explicitement approuvées dans le référentiel. |
| Relations | Le modèle logique cite à la fois la notion et la leçon sur un défi. Les libellés du classeur sont redondants. | Porter chaque clé étrangère une fois. Déduire la notion et la branche du défi via la leçon. Utiliser les rangs du classeur, y compris pour les identifiants historiques tels que `LE-PER-02`, de rang 3. |
| Contenu | Contraintes distantes sur statuts, unicité, formats, choix et variantes inconnues. | Identifiants stables en texte, rang unique par parent de 1 à 5, textes non vides, statut publié limité à « Validé ». Séparer les règles QCM et texte. Conserver les chaînes et les listes de variantes sans conversion numérique. |
| Accès | Les droits, politiques RLS et fonctions existants restent à inventorier. | Protéger les tables privées et ne permettre que deux lectures authentifiées. Le catalogue omet les réponses. L’appel ciblé renvoie un seul défi avec sa réponse et son explication. Les formes refusées restent internes. |
| Rejeu | Aucun mécanisme de publication vérifiable dans les migrations du dépôt. | Associer l’empreinte du fichier à celle des données publiées. Contrôler aussi le contenu réel au rejeu. Aucune mise à jour automatique sous un identifiant existant. |

### Migrations proposées lors de l’inspection, ensuite appliquées

Lors de cette inspection, ces migrations décrivaient l’hypothèse d’une cible sans catalogue et n’étaient pas encore appliquées. Les fichiers de revue, identiques aux migrations versionnées et appliquées, ont depuis été retirés pour éviter les doublons. L’absence de tests SQL mentionnée ci-dessous décrit l’état à l’heure de l’inspection.

1. [01 · Tables et contraintes](../../../../../supabase/migrations/20261221170001_catalogue_pilote.sql) crée le schéma privé `haiko_private`, les tables `branches → notions → lessons → challenges` et le registre `pilot_imports`. L’écriture est réservée au processus de publication. Le modèle ne prévoit aucune colonne d’auteur ou de média. Aucune donnée n’est fournie par cette migration.
2. [02 · Accès en lecture](../../../../../supabase/migrations/20261221170002_lecture_catalogue.sql) ajoute `public.haiko_catalogue()` et `public.haiko_challenge(p_id)`. Les deux délèguent la lecture à des fonctions privées avec contrôle de session. L’accès direct aux tables est retiré aux rôles de l’API. Les autorisations et le schéma non exposé ont été vérifiés sur la cible lors de l’application. Voir les recommandations de Supabase sur [les droits de l’API](https://supabase.com/docs/guides/api/securing-your-api) et [les fonctions PostgreSQL](https://supabase.com/docs/guides/database/functions).

**À la date de cette inspection, avant demande d’accord définitif**, il restait à identifier la cible et relever en lecture seule les migrations, schémas exposés, tables, clés, index, contrôles, fonctions, politiques RLS et droits. La publication ultérieure est décrite dans le rapport final.

## Séquence après approbation explicite

1. Contrôler l’empreinte de la source corrigée et approuvée, les statuts, les références, les champs conditionnels, les mots hors formules, les règles de réponse et la compatibilité avec les données déjà présentes. Vérifier la lisibilité sans médias et les volumes exacts. Toute erreur suspend le lot avant migration.
2. Sur la seule cible approuvée, vérifier l’absence de dérive du schéma puis appliquer les migrations validées. Vérifier les droits de lecture, dont le refus anonyme et l’absence de réponses dans le catalogue.
3. Publier dans une transaction unique avec verrou de publication. Charger temporairement les données par liste explicite de champs, sans auteur, commentaires, compteur ni médias. Résoudre le référentiel, vérifier les collisions et les éventuelles réaffectations approuvées. Contrôler les ensembles exacts d’identifiants et de relations, les rangs, les 8 notions, 40 leçons et 200 défis. Inscrire l’empreinte du lot dans la même transaction. Annuler l’ensemble au moindre écart, sans suppression implicite.
4. Rejouer exactement le même fichier avec la même sélection. Comparer toutes les lignes du pilote triées par clé, les valeurs, relations, dates de publication et empreintes avant et après. Exiger zéro ajout, modification ou suppression, y compris dans le registre. Toute divergence sous une empreinte connue est une erreur à examiner.

## Reproduire l’inspection locale

Depuis la racine du dépôt, avec Python 3.10 ou supérieur et openpyxl 3.1, utiliser [le lecteur local](../../../../../scripts/import/inspect-pilot.py) sur l’instantané publié.

```sh
python scripts/import/inspect-pilot.py docs/sprints/04-sprint/Livrables/instantanes/20261221T164206Z-a88dabaad38e/Classeur_contenus_pilote.xlsx --sha256 a88dabaad38ece3bff18e4915f3a281f6dc5d259a0606776a3f7693c9dc00dfb
```

Le lecteur produit du JSON sur la sortie standard. Pour cet instantané publié, il ne signale aucune anomalie bloquante; les avertissements relatifs aux dessins restent distincts. Une empreinte différente interrompt l’inspection. Sans argument, il lit le classeur de travail actuel dans `docs/contenus/`. Ce contrôle local ne déclenche aucune connexion à Supabase.

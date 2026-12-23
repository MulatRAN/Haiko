# Sprint 4 · Publication du lot pilote

**Publication réussie le 21 décembre 2026 à 19 h 56 min 48 s (UTC+03).** Le second import a laissé les données inchangées. La cible confirmée est [Haiko, branche main](https://supabase.com/dashboard/project/bsbmvexmesmoedhvuoad/editor), identifiée par Supabase comme environnement « PRODUCTION »; elle était utilisée pour le développement selon le contexte de publication. Dans le Table Editor, sélectionner le schéma `haiko_private`.

## Source et prévalidation

Le fichier utilisé lors de la publication est maintenant [docs/contenus/Classeur_contenus_pilote.xlsx](../../../../contenus/Classeur_contenus_pilote.xlsx). À la publication, son chemin était `docs/contenues/Classeur_contenus_pilote.xlsx`, conservé comme provenance dans le registre d’import. La [copie figée](../instantanes/20261221T164206Z-a88dabaad38e/Classeur_contenus_pilote.xlsx) de 66 756 octets date du 21 décembre à 19 h 42 min 06,141 s (UTC+03). Son [inventaire](../instantanes/20261221T164206Z-a88dabaad38e/inventaire.json) conserve les en-têtes, les rangs, les liens et les identifiants. La première capture décrite dans [l’audit](tache-01-audit-pilote.md) a été retirée du worktree après publication; elle reste récupérable dans Git au commit `e833cd7`.

- Mini-leçons B6:M45 et Défis B6:T205 après les en-têtes de la ligne 5. Guide de saisie B5:E36 exclu. 240 lignes lues et acceptées, 0 rejet, 0 anomalie bloquante.
- Identifiants historiques conservés, correspondance exacte avec les huit couples notion–branche, champs requis, statuts, formats, variantes numériques et rangs contrôlés. Chaque leçon comporte au moins 33 mots alphabétiques de plusieurs lettres et au plus 100 éléments en comptant même les expressions.
- Les deux expressions à coefficients restent des chaînes. Les réponses attendues des 200 défis ont été rapprochées des énoncés. La recette sur appareil reste distincte de cette vérification.
- Les 72 cibles d’images ont été contrôlées localement. Aucun média, chemin média, auteur, commentaire ou compteur de mots en base. Trois leçons mentionnent un dessin absent de cette livraison, `LE-SUI-02`, `LE-CAL-03` et `LE-VAR-01`.

## Résultats relevés dans Supabase

| Contrôle | Premier import | Second import |
|---|---:|---:|
| Branches | 3 | 3 |
| Notions liées à une branche | 8 | 8 |
| Mini-leçons liées à une notion | 40 | 40 |
| Défis liés à une leçon | 200 | 200 |
| QCM | 153 | 153 |
| Réponses texte | 47 | 47 |
| Lignes au statut « Validé » | 240 | 240 |
| Entrées du registre | 1 | 1 |
| Lignes, registre inclus | 252 | 252 |
| Transactions d’origine distinctes des lignes | 1 | 1 |

Les [tables](../../../../../supabase/migrations/20261221170001_catalogue_pilote.sql) et les [fonctions de lecture](../../../../../supabase/migrations/20261221170002_lecture_catalogue.sql) ont été créées après simulation, avec les deux migrations approuvées à l’identique. Aucun réglage global d’Auth, du coffre de secrets ou de stockage n’a été changé.

Le [générateur](../../../../../scripts/import/prepare-pilot.py) a sélectionné les champs autorisés. Le [bloc SQL atomique](../../../../../scripts/import/publish-pilot.sql.in) a verrouillé les tables en écriture, comparé chaque ligne aux valeurs attendues et vérifié cinq leçons par notion et cinq défis par leçon. Un seul enregistrement dans `pilot_imports` porte l’heure `2026-12-21 16:56:48.832243+00`. Le même SQL a été réexécuté. Pour une empreinte connue, le bloc contrôle le contenu réel et refuse une divergence sans rien réécrire. Le chemin historique du classeur reste inchangé dans le registre afin de préserver l’empreinte de provenance.

| Empreinte SHA-256 | Valeur |
|---|---|
| Classeur des deux passages | `a88dabaad38ece3bff18e4915f3a281f6dc5d259a0606776a3f7693c9dc00dfb` |
| Données sélectionnées | `28c3482b9771e90187ce8cedb3f46cdfdfc13d0a2ead24e1202e598f2717abbb` |
| SQL soumis aux deux passages | `2e57319b460802fce521fdb179e4baca15c310e247d1b8056327945f85aaa106` |
| État après le premier passage | `1903df7754aa3ed489dda7652fc87ad73dbd84036849434b600e074b46d1c6f3` |
| État après le second passage | `1903df7754aa3ed489dda7652fc87ad73dbd84036849434b600e074b46d1c6f3` |

La [requête de vérification](../../../../../scripts/import/verify-pilot.sql) inclut les données, les relations, le registre et les versions de lignes PostgreSQL (`xmin`). Le rejeu immédiat confirme zéro ajout, zéro suppression et zéro modification. Cette empreinte technique inclut les versions de lignes et ne sert pas à comparer deux bases restaurées séparément.

## Accès et tests

Les cinq tables ont la sécurité par ligne active. Aucun accès direct de lecture ou d’écriture pour `anon` ou `authenticated`. Le contrôle des droits exclut l’exécution anonyme des quatre fonctions. Une transaction en lecture seule sous le rôle `authenticated` avec un identifiant fictif a confirmé que le catalogue retourne 200 défis sans réponse attendue et que le détail de `DE-PER-01-01` retourne sa réponse sans les exemples refusés. Aucun compte créé.

L’annulation sur erreur et le refus d’un rejeu divergent ont été testés dans PostgreSQL embarqué uniquement. ESLint avec la configuration Expo et TypeScript sans émission ont réussi.

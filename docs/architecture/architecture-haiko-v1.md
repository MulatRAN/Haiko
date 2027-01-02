# Architecture technique Haiko V1 — version consolidée

**État :** architecture relue et validée par toute l’équipe le 11 décembre 2026, puis complétée par les décisions livrées au Sprint 4. La stratégie de sauvegarde est explicitement reportée à l’avant-production.
**Responsable de la tâche backlog :** D1  
**Date :** 11 décembre 2026  
**Schéma :** [Architecture Haiko V1](architecture-haiko-v1.svg)

## But

Cette note décrit l’architecture V1 retenue : composants, frontières de données et échanges pour les comptes, le catalogue, les mini-leçons, les défis, les corrections, les points et le classement. Elle consolide les décisions connues à ce jour. Les politiques d’accès détaillées et les réglages opérationnels seront précisés pendant l’implémentation; la stratégie de sauvegarde sera choisie avant la production.

## Décisions déjà consignées

- **Client :** application Android construite avec React Native.
- **Authentification et données :** Supabase Auth et Supabase Postgres pour les comptes, profils, défis, tentatives, points et données du classement.
- **Région Supabase :** décision du responsable le 11 décembre 2026 : South Asia (Mumbai), `ap-south-1`, en tenant compte de la localisation principale des utilisateurs à Madagascar. L’emplacement R2 est distinct.
- **Médias :** fichiers dans Cloudflare R2; Supabase conserve leurs références et métadonnées, pas les fichiers.
- **Accès aux médias :** décision du responsable le 11 décembre 2026 : seuls les utilisateurs connectés à l’application peuvent accéder aux médias. Elle remplace l’ancienne décision d’accès public.
- **Règles métier :** une question par défi, mini-leçon associée, réponses à choix multiple ou texte, correction affichée après envoi, retentatives permises après échec comme après réussite, points attribués uniquement à la première réussite et réduits de 20 % par échec antérieur (cumulatif, plancher à zéro), égalités au même rang.
- **Organisation du catalogue :** branche → notion → mini-leçon → défi. Les branches et rattachements des dix notions de lancement, dont huit pour le pilote, sont consignés dans la décision de cadrage des notions.
- **Décision du responsable (11/12/2026) :** l’application compare la réponse de l’utilisateur à la réponse attendue reçue avec le défi. Le serveur reste responsable de l’attribution des points.

### Consolidation technique Sprint 4

- Le projet Supabase `bsbmvexmesmoedhvuoad` est la cible volontairement utilisée pour le développement et la validation; elle est identifiée comme « PRODUCTION » par Supabase.
- Le catalogue pilote publié contient 8 notions, 40 mini-leçons et 200 défis. L’import est atomique et idempotent; la colonne historique `Auteur` n’est pas stockée.
- Les tentatives utilisent `haiko_private.attempts`, une clé UUID idempotente par envoi et une Edge Function `submit-answer` authentifiée. La fonction PostgreSQL privée reste la source transactionnelle pour l’enregistrement des tentatives et des points.
- La file mobile persistante est isolée par utilisateur, traitée en FIFO et conservée lors des erreurs retryables ou d’une session expirée. Le catalogue général ne renvoie pas les réponses attendues; seul le défi démarré reçoit sa correction locale.
- Les préférences de taille du texte et de thème sont persistées dans `expo-secure-store`; le pavé numérique expose les libellés et états d’accessibilité prévus.

## Architecture retenue

### Application Android

L’application React Native gère les écrans et les interactions. Quand un défi démarre, elle reçoit l’énoncé, le format, les choix éventuels et la réponse attendue. Elle cache visuellement cette réponse jusqu’à la soumission, puis compare localement et affiche le résultat. L’application peut toujours être inspectée : masquer la réponse dans l’interface ne la rend pas secrète. Pour limiter la diffusion, ne fournir que la réponse du défi démarré, pas celles de tout le catalogue.

L’application utilise le client Supabase avec une clé publique/publishable. Une clé secrète ou privilégiée ne doit jamais être embarquée dans l’application. Les jetons de session doivent être conservés dans un stockage sécurisé adapté à Android, et non dans un stockage applicatif non chiffré.

### Supabase Auth et PostgreSQL

Supabase Auth gère les comptes e-mail/mot de passe et Google. PostgreSQL est la source de vérité pour le catalogue publié, les profils, les défis, les tentatives et les points.

Activer des politiques Row Level Security (RLS) sur chaque table exposée à l’API. Chaque utilisateur ne peut lire que son profil et sa progression privés. Pour chaque écran, l’API renvoie seulement les données nécessaires. Dans le cas de Haiko, le défi démarré inclut aussi sa réponse attendue et les formes que l’application doit accepter, conformément à la décision du responsable. Les autres réponses du catalogue, les profils privés et les paramètres internes des points ne sont pas nécessaires à cet écran et ne sont pas renvoyés.

Cette sélection de champs réduit les données envoyées au téléphone; elle ne remplace pas les règles d’accès. Une réponse remise au client doit être considérée comme connue de l’utilisateur, même si l’interface la masque jusqu’à sa réponse.

### Correction et attribution des points

**Décision du responsable :** l’application corrige et affiche le résultat; le serveur attribue et enregistre les points.

**Choix d’implémentation pour l’attribution : Edge Function authentifiée + fonction PostgreSQL privée transactionnelle.** L’application calcule et affiche la correction localement à partir de la réponse attendue reçue avec le défi. Elle transmet au serveur l’identifiant du défi, la réponse brute soumise et les données de tentative; elle ne transmet pas un booléen `correct` ni un montant de points faisant autorité. L’Edge Function exige un JWT utilisateur valide et récupère l’identifiant du compte depuis ce jeton, jamais depuis un champ fourni par le téléphone. Le serveur calcule le score selon ses règles, puis appelle une fonction PostgreSQL non exposée à l’API pour enregistrer en une transaction la tentative et les points. Le serveur peut revérifier la réponse uniquement comme condition d’attribution, sans prendre en charge la correction affichée dans l’application.

Le compte de base de données réservé à l’Edge Function doit rester dans les secrets du service et disposer du minimum de droits nécessaire. Chaque tentative possède un numéro et une clé idempotente propres; une reprise réseau retourne le résultat de cette même tentative. Une contrainte unique par utilisateur, défi et numéro de tentative empêche les doublons. La transaction vérifie l’historique des tentatives et l’existence d’une première réussite : un échec rapporte 0; seule la première réussite peut déclencher une attribution, réduite de 20 % par échec antérieur (cumulatif, plancher à zéro); les tentatives ultérieures après réussite rapportent 0. La pénalité s’applique aux points de base et au bonus de rapidité, pas au bonus de mini-leçon. Le chronomètre commence à l’ouverture du défi et l’heure de début est enregistrée par le serveur; la durée n’est jamais fournie par le téléphone. La même transaction applique le bonus de mini-leçon au plus une fois.

**Décision du responsable (11/12/2026) :** le serveur revérifie la réponse brute uniquement pour décider si les points sont dus; l’application reste responsable de la correction affichée et de son explication. Le téléphone ne doit pas transmettre un indicateur `correct` ni un montant de points faisant autorité. La comparaison serveur est un contrôle d’intégrité du classement, distinct de la correction locale.

### Médias privés dans Cloudflare R2

**Décision :** garder le bucket R2 privé et servir les médias par un Cloudflare Worker dédié. L’application demande un média avec son jeton Supabase et un identifiant de média. Le Worker vérifie le jeton et que la requête porte sur un objet autorisé, puis lit le fichier via un binding R2 et le transmet à l’application. Le Worker n’expose que la lecture des objets nécessaires; il ne permet ni lister le bucket ni écrire ou supprimer des fichiers. Le catalogue stocke l’identifiant/clé d’objet et les métadonnées, pas une URL publique.

Cette approche vérifie l’identité à chaque téléchargement. Un lien pré-signé serait plus simple mais se comporte comme un jeton porteur : toute personne qui obtient le lien peut l’utiliser jusqu’à son expiration. Le Worker privé correspond donc mieux à la décision « utilisateurs connectés uniquement ». Aucun secret R2 ne va dans l’application.

**Décision du responsable (11/12/2026) :** utiliser un cache partagé consulté explicitement par le Worker après vérification du JWT et de l’autorisation du média. Un cache hit évite de relire le fichier dans R2; le Worker s’exécute tout de même pour contrôler l’accès. Ne pas activer le cache automatique situé devant le Worker sur cette route, car une réponse en cache pourrait être servie sans que le Worker revérifie le jeton. Les médias publiés étant communs aux utilisateurs connectés, la clé de cache peut être fondée sur l’identifiant stable et la version du média. Pendant l’implémentation, définir une durée de vie et invalider l’entrée au retrait ou au remplacement d’un média. Le gain réel dépendra du taux de réutilisation et devra être mesuré.

### Classement

Le classement est calculé à partir des points enregistrés côté serveur, du total le plus élevé au plus faible. Les égalités partagent le même rang. Décision du responsable (11/12/2026) : tous les utilisateurs ayant plus de 0 point apparaissent, sans option de retrait; ceux à 0 point sont exclus. Les champs publics validés sont un pseudonyme et un avatar facultatif. Ne pas exposer l’adresse e-mail, l’identifiant Auth ni les détails des tentatives.

## Principaux échanges

| Parcours | Échange retenu | Contrôle important |
|---|---|---|
| Créer un compte ou se connecter | Application ↔ Supabase Auth, e-mail ou Google | Session valide; jetons stockés de manière sécurisée sur Android |
| Charger le catalogue | Application connectée → API Supabase → PostgreSQL | RLS; le catalogue n’inclut pas toutes les réponses attendues |
| Démarrer un défi | Application connectée → API Supabase → défi ciblé | La réponse attendue est envoyée avec ce défi pour la correction locale; elle n’est cachée que dans l’interface |
| Charger une image ou vidéo | Application avec JWT → Cloudflare Worker → bucket privé R2 | Le Worker vérifie le JWT et autorise la lecture de l’objet; aucun accès public direct |
| Commencer ou recommencer un défi | Application → Edge Function → PostgreSQL | Tentative distincte numérotée, début horodaté côté serveur; autorisée après échec ou réussite |
| Corriger une réponse | Application → comparaison locale | L’application affiche juste/faux et l’explication après soumission |
| Attribuer les points | Application → Edge Function authentifiée → fonction PostgreSQL privée transactionnelle | Le serveur revérifie la réponse; seule la première réussite attribue des points, réduits de 20 % par échec antérieur; reprise réseau idempotente |
| Afficher le classement | Application → vue ou endpoint → PostgreSQL | Total côté serveur; égalités au même rang; données publiques minimales |

## Modèle logique de référence

- `profiles` : identifiant lié au compte Auth, pseudonyme public, avatar facultatif et préférences utiles. Ne jamais publier l’identifiant Auth ou l’adresse e-mail.
- `branches` : catégories de premier niveau du catalogue; chaque notion est rattachée à une branche. Les noms retenus sont Proportionnalité et calculs, Algèbre, Représentations graphiques et Analyse.
- `notions` et `lessons` : contenu publié; chaque notion dépend d’une branche et chaque mini-leçon (`lessons`) dépend d’une notion.
- `challenges` : question, format, choix éventuels, notion, mini-leçon et réponse attendue transmise avec le défi démarré pour comparaison locale. L’application la cache seulement dans l’interface.
- Paramètres de points : temps cible, règles de bonus et autres valeurs qui ne sont pas nécessaires à la correction locale; conservés côté serveur.
- `attempts` : utilisateur, défi, numéro, heure de début serveur, réponse, résultat et heure de soumission. Unicité utilisateur/défi/numéro et clé idempotente par envoi.
- `score_events` : détail des points de base et bonus; contrainte garantissant au plus une attribution pour la première réussite d’un défi par utilisateur.
- `media` ou références équivalentes : identifiant/clé R2 et métadonnées, sans URL publique ni fichier dans PostgreSQL.

Il s’agit d’un modèle logique de référence, pas d’une migration SQL finalisée. L’équipe pourra préciser la structure des tables pendant l’implémentation sans changer les décisions produit consolidées ci-dessus.

## Sécurité et exploitation

- Appliquer RLS et des droits minimaux à toute table exposée. Tester les accès autorisés et refusés pour les rôles non authentifié et authentifié.
- Ne jamais placer une clé Supabase secrète ou privilégiée dans l’application mobile.
- Ne pas inclure les réponses attendues dans le catalogue général; la réponse du défi ciblé est toutefois transmise à l’application pour sa correction locale et doit être considérée comme connue de l’utilisateur.
- Garder le bucket R2 privé et ne permettre l’accès aux objets qu’après vérification du jeton utilisateur par le Worker.
- N’exposer au classement que les utilisateurs ayant un total strictement supérieur à 0, avec pseudonyme public et avatar facultatif; ne jamais inclure l’adresse e-mail ou l’identifiant Auth.
- Prévoir une gestion explicite des erreurs réseau et un rejeu sûr de l’envoi de réponse.
- Vérifier avant chaque déploiement que `submit-answer` est active et que les migrations correspondantes sont appliquées sur la cible Supabase. Un 404 `NOT_FOUND` du gateway peut indiquer une fonction absente et doit rester rejouable, pas être classé comme un refus de réponse.
- Conservation validée le 11/12/2026 : l’inactivité ne supprime pas un compte; l’utilisateur peut revenir et retrouver ses données, conservées indéfiniment tant que la suppression n’est pas demandée. Après confirmation de suppression, l’utilisateur peut se reconnecter, annuler la demande et garder accès à ses données pendant 30 jours; à l’échéance, les données sont supprimées de la base active. Les sauvegardes peuvent conserver leurs copies jusqu’à leur expiration normale; une restauration doit réappliquer les suppressions arrivées à échéance. Avant mise en production, choisir la stratégie de sauvegarde/restauration.

## Revue d’équipe et suites

La [fiche de revue d’équipe](validation-equipe-architecture-v1.md) consigne les décisions et la revue collective. Toute l’équipe a relu et validé l’architecture et le schéma le 11 décembre 2026. La stratégie de sauvegarde est reportée jusqu’avant la production, conformément au périmètre validé.

### À préciser pendant l’implémentation

- Décliner les décisions d’accès en politiques RLS table par table et tester les accès autorisés/refusés.
- Fixer le TTL, l’invalidation du cache média et les limites de débit du Worker.
- Enregistrer les suppressions arrivées à échéance de 30 jours afin qu’une restauration ne fasse pas réapparaître ces comptes.

### Avant la production

- Choisir et tester la stratégie de sauvegarde/restauration; elle est volontairement reportée pendant la phase de test.
- Prévoir séparément la protection des médias R2, car les sauvegardes Postgres ne contiennent pas ces fichiers.
- La région R2 est distincte de la région Supabase Mumbai; sa localisation exacte n’est pas fixée.

## Critère de fin du backlog

La tâche « Choisir et documenter l’architecture technique » est terminée : toute l’équipe a relu et validé cette version consolidée et son schéma le 11 décembre 2026. La stratégie de sauvegarde reste explicitement reportée jusqu’avant la production; ce report ne bloque pas la clôture de la tâche d’architecture pour la phase de test.

## Écart dans les références projet

Le cahier des charges V1.2 décrit quatre développeurs full-stack. Le responsable du projet a précisé le 9 décembre 2026 que l’équipe compte actuellement cinq développeurs. Cette note suit l’effectif le plus récent; le cahier des charges devrait être mis à jour pour refléter ce changement.

## Références

- Cahier des charges Haiko V1.2 : `docs/cahier de charges/Cahier_des_charges_Haiko.pdf`.
- Décision d’hébergement : [`docs/decisions/hebergement-v1.md`](../decisions/hebergement-v1.md).
- Parcours utilisateur : [`docs/decisions/parcours-utilisateur-v1.md`](../decisions/parcours-utilisateur-v1.md).
- Règles des défis : [`docs/decisions/regles-defis-v1.md`](../decisions/regles-defis-v1.md).
- Règles des points et du classement : [`docs/decisions/points-classement-v1.md`](../decisions/points-classement-v1.md).
- [Sécurité React Native](https://reactnative.dev/docs/security).
- [Validation des données métier côté client et serveur — OWASP](https://owasp.org/www-project-web-security-testing-guide/latest/4-Web_Application_Security_Testing/14-Business_Logic_Testing/01-Test_Business_Logic_Data_Validation).
- [Row Level Security Supabase](https://supabase.com/docs/guides/database/postgres/row-level-security).
- [Sécurisation des Edge Functions Supabase](https://supabase.com/docs/guides/functions/auth).
- [Fonctions PostgreSQL Supabase](https://supabase.com/docs/guides/database/functions).
- [Connexion Postgres depuis une Edge Function Supabase](https://supabase.com/docs/guides/functions/connect-to-postgres).
- [Vérification des jetons JWT Supabase](https://supabase.com/docs/guides/auth/jwts).
- [Accès à un bucket R2 depuis un Worker](https://developers.cloudflare.com/r2/api/workers/workers-api-reference/).
- [URLs pré-signées R2 et limites d’un lien porteur](https://developers.cloudflare.com/r2/api/s3/presigned-urls/).
## Références fonctionnelles du sprint 3

Les propositions détaillées pour les parcours de compte, la navigation du catalogue, la saisie et les erreurs réseau sont maintenues dans des références fonctionnelles distinctes. Elles complètent cette architecture sans modifier rétroactivement son statut validé le 11 décembre 2026; leur validation collective reste à consigner :

- [Authentification et sessions V1](../decisions/authentification-et-sessions-v1.md)
- [Catalogue et navigation pédagogique V1](../decisions/catalogue-et-navigation-v1.md)
- [Saisie et réseau V1](../decisions/saisie-et-reseau-v1.md)
- [Parcours d’écran et scénarios d’acceptation V1](../maquettes/parcours-ecrans-acceptation-v1.md)
- [Livrables du sprint 3](../sprints/03-sprint/Plan_sprint_03.md)

# Revue d’équipe — décisions d’architecture V1

**Objet :** consigner les décisions du responsable et préparer leur revue collective dans [l’architecture Haiko V1](architecture-haiko-v1.md).  
**État :** architecture et schéma relus et validés par toute l’équipe le 11 décembre 2026. La stratégie de sauvegarde est explicitement reportée à l’avant-production.  
**Date de préparation :** 11 décembre 2026

## Décisions déjà prises par le responsable

- L’application reçoit la réponse attendue avec le défi ciblé, la masque dans l’interface avant la réponse, puis corrige localement.
- L’application envoie la réponse brute; le serveur la revérifie uniquement comme condition d’attribution des points. Le calcul et l’enregistrement des points restent côté serveur.
- Les médias restent dans un bucket R2 privé; seuls les utilisateurs authentifiés de l’application peuvent les lire.

## Décisions consolidées

| # | Sujet | Décision retenue | Revue d’équipe et suites |
|---|---|---|---|
| 1 | Catalogue et RLS | Exiger une session pour lire le contenu publié. Autoriser la lecture des notions, leçons et métadonnées publiées aux utilisateurs authentifiés. Au démarrage d’un défi, renvoyer seulement le défi choisi et sa réponse attendue. Chaque utilisateur ne lit que son profil et sa progression. Les tentatives et événements de points sont écrits par le serveur; aucun client ne peut modifier directement un score. Une vue de classement ne publie que les champs explicitement décidés. | **Validé par toute l’équipe le 11 décembre 2026.** Pendant l’implémentation, décliner le modèle en droits `SELECT`, `INSERT`, `UPDATE` et `DELETE` table par table et vérifier les accès autorisés/refusés. |
| 2 | Tentatives, heure et attribution après retentative | Le serveur crée une tentative distincte numérotée avec `started_at` à l’ouverture du défi. Le temps de réponse est calculé à partir de l’horloge serveur. Une reprise réseau du même envoi retourne son résultat, sans créer une autre tentative. Après un échec, le défi peut être retenté; après une réussite aussi, mais aucune réussite après la première ne rapporte de points. Seule la première réussite peut rapporter des points, diminués de 20 % par échec antérieur, de façon cumulative et avec un plancher à zéro. La pénalité touche les points de base et le bonus de rapidité; le bonus de mini-leçon reste distinct. | **Validé par toute l’équipe le 11 décembre 2026.** |
| 3 | Champs et visibilité du classement | Tous les comptes ayant un total supérieur à 0 apparaissent automatiquement au classement; les comptes à 0 point sont exclus. Aucun retrait du classement n’est proposé. Afficher un pseudonyme public et éventuellement un avatar. Ne jamais exposer l’adresse e-mail, l’identifiant Auth, ni les détails de tentative. | **Validé par toute l’équipe le 11 décembre 2026 :** seuls les utilisateurs à 0 point sont exclus; aucune option de retrait; champs publics = pseudonyme, avatar facultatif. Les égalités partagent le même rang. |
| 4 | Worker média | Vérifier le JWT Supabase avant toute lecture : signature, émetteur, audience et expiration; obtenir l’identifiant utilisateur du jeton vérifié. Le client transmet un identifiant média, pas une clé R2 arbitraire. Ajouter une limite de débit par utilisateur et des limites de taille/type si nécessaire. Ne jamais permettre listage, écriture ou suppression depuis cette route. Le Worker vérifie le jeton et l’autorisation du média, puis consulte un cache partagé; ne pas utiliser le cache automatique situé devant le Worker pour cette route protégée. | **Validé par toute l’équipe le 11 décembre 2026.** Les détails TTL, invalidation, limites de débit et tests restent à réaliser pendant l’implémentation. |
| 5 | Région, conservation, suppression et sauvegardes | Région Supabase choisie : South Asia (Mumbai), `ap-south-1`. Les données sont gardées tant que le compte n’est pas supprimé; l’inactivité ne supprime rien. Après confirmation de suppression, le compte et ses données restent disponibles 30 jours; l’utilisateur peut se reconnecter, annuler la demande et continuer avec ses données. À l’échéance, supprimer les données de la base active. Les sauvegardes peuvent les conserver jusqu’à leur expiration normale; toute restauration doit réappliquer les suppressions arrivées à échéance. | **Validé par toute l’équipe le 11 décembre 2026 pour la phase de test.** La stratégie de sauvegarde est reportée à l’avant-production; prévoir séparément les médias R2. |

## Feuille de décision de réunion

Pour chaque ligne, noter **Accepté**, **Modifié** ou **Reporté**, le choix retenu, un responsable et une date cible.

| # | Décision | Statut de réunion | Ajustement / décision retenue | Responsable | Échéance |
|---|---|---|---|---|---|
| 1 | Modèle d’accès et RLS | Validé par toute l’équipe | Modèle d’accès accepté; écrire puis vérifier les règles table par table pendant la réalisation. |  |  |
| 2 | Tentatives, horodatage, idempotence et pénalité | Validé par toute l’équipe | Retentatives permises; seule la première réussite rapporte des points. Pénalité de −20 % par échec antérieur, cumulative, plancher à zéro, sur points de base + bonus de rapidité. Le bonus de mini-leçon reste distinct. Le serveur horodate la tentative à l’ouverture du défi. |  |  |
| 3 | Champs et visibilité du classement | Validé par toute l’équipe | Tous les utilisateurs ayant plus de 0 point apparaissent; les utilisateurs à 0 point sont exclus; aucun retrait. Champs : pseudonyme public et avatar facultatif; e-mail et identifiant Auth exclus. |  |  |
| 4 | Vérification JWT, cache et limites Worker | Validé par toute l’équipe | Le Worker vérifie d’abord le JWT et le droit d’accès au média, puis consulte le cache partagé. Le cache automatique devant le Worker est exclu. Définir TTL, invalidation et limites de débit pendant l’implémentation. |  |  |
| 5 | Région, conservation, suppression et sauvegardes | Validé par toute l’équipe pour la phase de test | Mumbai; données conservées tant que compte non supprimé; 30 jours pour annuler une suppression; ensuite purge de la base active; les copies suivent leur expiration normale et les suppressions échues sont rejouées après restauration. La stratégie de sauvegarde et son test sont à faire avant production. |  |  |

## Sauvegardes expliquées simplement

Une sauvegarde est une copie de la base à laquelle on peut revenir si une erreur efface ou abîme des données. Restaurer une vieille copie peut aussi annuler des changements légitimes faits depuis sa création; il faut donc savoir ce qu’on restaure, et tester le processus sur un projet séparé avant d’en avoir besoin. Le responsable reporte le choix de stratégie pendant la phase de test; la stratégie et son essai de restauration seront nécessaires avant la production.

- **Copie quotidienne :** photographie de la base à un moment donné. Selon la documentation Supabase actuelle, les forfaits Free n’ont pas de sauvegardes quotidiennes automatiques; Supabase recommande des exports réguliers avec sa CLI et des copies hors du projet. Pro conserve les copies quotidiennes 7 jours, Team 14 jours et Enterprise jusqu’à 30 jours.
- **Restauration à un instant précis (PITR) :** option payante qui permet de choisir un point de récupération plus précis qu’une copie quotidienne. Elle convient si perdre jusqu’à une journée de changements serait trop important.
- **Médias R2 :** une sauvegarde Postgres ne contient pas les fichiers stockés séparément dans R2. Les sources originales des images et vidéos doivent être protégées séparément.
- **Lien avec la règle des 30 jours :** le responsable a validé une période de récupération de 30 jours, puis la suppression des données de la base active. Les anciennes sauvegardes peuvent conserver ces données jusqu’à leur expiration normale; toute restauration doit ensuite réappliquer les suppressions arrivées à échéance. La durée de conservation de ces copies dépendra du forfait Supabase ou de la rotation des exports manuels.

Références : [sauvegardes Supabase et export avec CLI](https://supabase.com/docs/guides/platform/backups), [forfaits Supabase et limites Free](https://supabase.com/docs/guides/platform/billing-on-supabase).

## Critères de clôture

Revue clôturée le 11 décembre 2026 : toute l’équipe a relu et validé le document, le schéma et les décisions pour la phase de test. Les politiques d’accès seront vérifiées pendant l’implémentation; la stratégie de sauvegarde et un essai de restauration sont requis avant la production.

## Références techniques

- [Politiques Row Level Security et droits élevés — documentation Supabase](https://supabase.com/docs/guides/database/postgres/row-level-security).
- [Régions disponibles pour un projet Supabase](https://supabase.com/docs/guides/platform/regions).
- [Sauvegardes et restauration Postgres — documentation Supabase](https://supabase.com/docs/guides/platform/backups).
- [Cache Workers — documentation Cloudflare](https://developers.cloudflare.com/workers/cache/).

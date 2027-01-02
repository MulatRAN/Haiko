# Authentification et sessions — V1

**Statut :** décisions validées et appliquées au Sprint 4; décision amendée par le responsable du projet le 17 décembre 2026
**Source de travail :** [livrable Sprint 3 — authentification et sessions](../sprints/03-sprint/Livrables/authentification-session-V1.md)  
**Architecture :** React Native, Supabase Auth et stockage sécurisé Android, selon l’architecture V1.

## Décisions retenues

- Proposer inscription et connexion par e-mail/mot de passe, ainsi que connexion Google.
- Exiger un mot de passe d’au moins 8 caractères, sans règle de composition supplémentaire; le masquer par défaut.
- Ne pas exiger la vérification de l’adresse e-mail par lien avant l’accès au catalogue. Après une inscription e-mail réussie, ouvrir une session et donner accès au catalogue. Configurer Supabase Auth pour ne pas exiger de confirmation d’e-mail à l’inscription. Cette décision supprime l’e-mail de confirmation d’inscription; elle ne supprime pas les e-mails distincts de réinitialisation du mot de passe.
- Pour le développement et les essais internes, conserver le service d’e-mail intégré par défaut de Supabase; aucun SMTP personnalisé n’est configuré pour l’instant. Réévaluer ce choix avant l’ouverture à des utilisateurs externes ou si le volume d’e-mails de récupération dépasse les limites du service intégré.
- Considérer l’adresse Google comme vérifiée lorsque Supabase la confirme.
- Permettre la réinitialisation par lien profond vers l’application. Le nouveau mot de passe suit la même règle; le message de demande reste neutre, que le compte existe ou non.
- Conserver la session après fermeture, la renouveler avec Supabase et la stocker avec `expo-secure-store`. En cas d’échec de renouvellement, revenir à la connexion.
- Proposer une déconnexion avec confirmation depuis le profil, fermer la session Supabase et supprimer les données privées temporaires. Les contenus hors ligne et envois en attente suivent les règles de [saisie et réseau](saisie-et-reseau-v1.md).
- Ne pas lier automatiquement deux comptes sur la seule égalité d’adresse. Si l’utilisateur demande une liaison sécurisée e-mail/Google, conserver le même compte et sa progression. Des adresses différentes restent des comptes distincts en V1.
- Réserver le catalogue aux utilisateurs authentifiés et appliquer cette règle côté Supabase avec RLS; le masquage d’écran ne constitue pas un contrôle d’accès.

## Comportements d’erreur

| Situation | Comportement proposé |
|---|---|
| E-mail invalide ou mot de passe trop court | Refuser la demande et indiquer le champ à corriger. |
| Adresse déjà utilisée | Afficher un message neutre et proposer la connexion. |
| Erreur réseau ou fournisseur Google | Expliquer que l’action n’a pas abouti et permettre une nouvelle tentative. |
| Session expirée ou révoquée | Retourner à la connexion; les réponses en attente restent conservées selon la règle réseau. |

## Reports et paramètres opérationnels

L’équipe a validé les reports V1 suivants : expiration après inactivité, déconnexion de tous les appareils, suppression du compte et modification de l’adresse e-mail. Les éléments d’exploitation à attribuer avant leur mise en œuvre sont le plan Supabase, les identifiants du fournisseur Google, le moment de saisie du nom d’affichage et le parcours de liaison sécurisé d’une identité existante. Le service d’e-mail est fixé au fournisseur intégré Supabase pour les essais internes; un SMTP personnalisé est reporté jusqu’à l’ouverture à des utilisateurs externes ou au besoin opérationnel. Ces éléments précisent l’exécution des décisions validées et ne les rouvrent pas.

La décision du responsable du projet du 17 décembre 2026 remplace l’exigence antérieure de confirmation de l’adresse par e-mail. L’adresse saisie à l’inscription n’est donc pas considérée comme une preuve de propriété. Le service intégré Supabase est limité à deux e-mails par heure et aux adresses autorisées de l’équipe; la réinitialisation du mot de passe reste donc limitée tant qu’un SMTP personnalisé n’est pas configuré. Les conditions sont précisées dans le [livrable de la tâche 2 du sprint 4](../sprints/04-sprint/Livrables/tache-02-environnement-auth-qcm.md).

## Scénarios d’acceptation

La base de recette AUTH du [livrable de sprint](../sprints/03-sprint/Livrables/authentification-session-V1.md) est à jour selon la présente décision : l’inscription donne accès au catalogue sans confirmation par e-mail; les scénarios couvrent la reprise de session, la réinitialisation neutre et l’absence de liaison automatique.

## Consolidation Sprint 4

Le Sprint 4 confirme l’usage volontaire du projet Supabase `bsbmvexmesmoedhvuoad`, identifié comme « PRODUCTION » par Supabase, pour le développement et les validations de l’équipe. Aucun projet Supabase de développement séparé n’est requis dans le périmètre actuel.

L’inscription, la connexion, la déconnexion, le stockage sécurisé et la restauration de session sont livrés dans l’application. Le parcours de récupération du mot de passe existe, mais sa validation Android finale avec SMTP et retour profond reste une suite de recette avant ouverture publique. La connexion Google reste dans le backlog et n’est pas considérée comme livrée au Sprint 4.

## Historique et liens

Ce document est la référence pour l’authentification et les sessions. La règle de confirmation par e-mail adoptée le 17 décembre 2026 remplace celle du livrable Sprint 3. Le parcours global est décrit dans [Parcours utilisateur V1](parcours-utilisateur-v1.md); le contexte technique reste dans [Architecture Haiko V1](../architecture/architecture-haiko-v1.md).

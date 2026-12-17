# Authentification et sessions — V1

**Statut :** décisions validées par l’équipe (confirmation du responsable du projet, 17 décembre 2026)
**Source de travail :** [livrable Sprint 3 — authentification et sessions](../sprints/03-sprint/Livrables/authentification-session-V1.md)  
**Architecture :** React Native, Supabase Auth et stockage sécurisé Android, selon l’architecture V1.

## Décisions retenues

- Proposer inscription et connexion par e-mail/mot de passe, ainsi que connexion Google.
- Exiger un mot de passe d’au moins 8 caractères, sans règle de composition supplémentaire; le masquer par défaut.
- Exiger la vérification de l’adresse e-mail avant l’accès au catalogue. Après inscription, montrer un écran de vérification et permettre le renvoi du message avec une limite de fréquence.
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
| Adresse non vérifiée | Demander la vérification avant d’ouvrir le catalogue. |
| Erreur réseau ou fournisseur Google | Expliquer que l’action n’a pas abouti et permettre une nouvelle tentative. |
| Session expirée ou révoquée | Retourner à la connexion; les réponses en attente restent conservées selon la règle réseau. |

## Reports et paramètres opérationnels

L’équipe a validé les reports V1 suivants : expiration après inactivité, déconnexion de tous les appareils, suppression du compte et modification de l’adresse e-mail. Les éléments d’exploitation à attribuer avant leur mise en œuvre sont le plan Supabase, le service d’envoi des e-mails, les identifiants du fournisseur Google, le moment de saisie du nom d’affichage et le parcours de liaison sécurisé d’une identité existante. Ils précisent l’exécution des décisions validées et ne les rouvrent pas.

## Scénarios d’acceptation

La liste AUTH-01 à AUTH-11 du [livrable de sprint](../sprints/03-sprint/Livrables/authentification-session-V1.md) constitue la base de recette. Les scénarios AUTH-01 à AUTH-11 vérifient à l’implémentation l’accès avant/après vérification, la reprise de session, la réinitialisation neutre et l’absence de liaison automatique.

## Historique et liens

Ce document est la référence validée pour l’authentification et les sessions. Le livrable du sprint est conservé comme trace de son élaboration. Le parcours global est décrit dans [Parcours utilisateur V1](parcours-utilisateur-v1.md); le contexte technique reste dans [Architecture Haiko V1](../architecture/architecture-haiko-v1.md).

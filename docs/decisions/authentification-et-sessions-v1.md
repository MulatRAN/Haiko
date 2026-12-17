# Authentification et sessions — V1

**Statut :** décisions proposées, issues du sprint 3; validation collective à consigner  
**Source de travail :** [livrable Sprint 3 — authentification et sessions](../sprints/03-sprint/Livrables/authentification-session-V1.md)  
**Architecture :** React Native, Supabase Auth et stockage sécurisé Android, selon l’architecture V1.

## Décisions proposées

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

## Reports et questions à trancher

Sont reportés en V1 : expiration après inactivité, déconnexion de tous les appareils, suppression du compte et modification de l’adresse e-mail. À confirmer avant implémentation : plan Supabase et service d’envoi des e-mails, périmètre Android du fournisseur Google, moment de saisie du nom d’affichage, et parcours exact de liaison quand une identité Google correspond à un compte existant. Chaque report doit recevoir un responsable et une échéance lors de la revue.

## Scénarios d’acceptation

La liste AUTH-01 à AUTH-11 du [livrable de sprint](../sprints/03-sprint/Livrables/authentification-session-V1.md) constitue la base de recette. La revue doit confirmer notamment l’accès bloqué avant vérification, la reprise de session, la réinitialisation neutre et l’absence de liaison automatique.

## Historique et liens

Ce document devient la référence de travail pour l’authentification et les sessions. Le livrable du sprint est conservé comme trace de son élaboration. Le parcours global est décrit dans [Parcours utilisateur V1](parcours-utilisateur-v1.md); le contexte technique reste dans [Architecture Haiko V1](../architecture/architecture-haiko-v1.md).

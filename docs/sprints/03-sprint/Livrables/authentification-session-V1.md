# Haiko – Sprint 3 – Authentification et sessions (V1)

**Statut :** livrable Sprint 3 conservé comme historique; la décision du responsable du projet du 17/12/2026 sur la confirmation d’adresse remplace la proposition ci-dessous. Référence de travail : [Authentification et sessions V1](../../../decisions/authentification-et-sessions-v1.md).  
**Date :** 16 décembre 2026  

Haiko (React Native + Supabase Auth) propose deux méthodes d'authentification : la connexion par e-mail et mot de passe, ou par Google. Selon la décision amendée, la confirmation de l’adresse par e-mail n’est pas requise avant l’accès au catalogue. La session reste active jusqu'à la déconnexion ou son expiration. Supabase gère les mots de passe et les jetons d'authentification ; l'application utilise `expo-secure-store` pour stocker la session de manière sécurisée.

## 1. Décisions d'authentification

### A1. Mot de passe
- Minimum 8 caractères.
- Aucune exigence de composition particulière.
- Mot de passe masqué par défaut.
- Vérification côté application et côté Supabase.

### A2. Confirmation de l’adresse e-mail
- L’inscription par e-mail ne demande pas de confirmation par lien.
- Après inscription réussie, ouvrir une session et permettre l’accès au catalogue.
- L’adresse saisie n’est pas considérée comme une preuve de propriété.
- Google : adresse considérée comme vérifiée si confirmée par Supabase.

### A3. Réinitialisation du mot de passe
- L'utilisateur saisit son adresse e-mail.
- Un lien de réinitialisation est envoyé.
- Le lien ouvre l'application via le deep linking Expo.
- Le nouveau mot de passe doit respecter A1.
- Message neutre, que le compte existe ou non.

## 2. Gestion des sessions

### A4. Session
- Session conservée après fermeture de l'application.
- Renouvellement automatique des tokens par Supabase.
- Stockage sécurisé avec `expo-secure-store`.
- Aucune durée maximale personnalisée en V1.
- Si la session ne peut pas être renouvelée, retour à la connexion.

### A5. Déconnexion
- Bouton de déconnexion dans le profil avec confirmation.
- Fermeture de la session Supabase.
- Suppression des données privées temporaires.
- Retour à l'écran de connexion.
- Conservation des contenus pédagogiques hors ligne à définir avec la tâche 4.

### A6. Liaison e-mail / Google
- Même adresse e-mail : liaison sécurisée des identités pour conserver le même compte et sa progression.
- La liaison ne doit pas être automatique sur la seule base de l'adresse e-mail.
- Adresses différentes : comptes séparés, sans fusion en V1.

### A7. Protection des données
- Catalogue accessible uniquement aux utilisateurs authentifiés.
- Protection appliquée côté Supabase avec RLS.
- Le masquage des écrans côté application ne suffit pas.

## 3. Gestion des erreurs

| Situation | Comportement |
|---|---|
| E-mail invalide | Erreur de validation |
| Mot de passe inférieur à 8 caractères | Refus de l'inscription |
| Mot de passe incorrect | Échec de connexion |
| E-mail déjà utilisé | Message neutre |
| Problème réseau ou Google | Message et possibilité de réessayer |
| Session expirée ou révoquée | Retour à la connexion |

## 4. Décisions reportées

| Fonctionnalité | Décision |
|---|---|
| Expiration après inactivité | Reportée |
| Déconnexion de tous les appareils | Reportée |
| Suppression du compte | Reportée |
| Modification de l'e-mail | Reportée |

## 5. Questions à valider
- Quel plan Supabase sera utilisé ?
- Quel service sera utilisé pour l'envoi des e-mails ?
- Google OAuth sera-t-il limité à Android en V1 ?
- Le nom d'affichage sera-t-il demandé à l'inscription ou dans le profil ?

## 6. Scénarios d'acceptation

| ID | Scénario | Résultat attendu |
|---|---|---|
| AUTH-01 | Inscription valide | Compte créé, session ouverte et accès au catalogue sans e-mail de confirmation |
| AUTH-02 | E-mail invalide ou mot de passe de 7 caractères | Inscription refusée |
| AUTH-03 | Inscription avec une adresse non confirmée | Accès au catalogue autorisé; aucun e-mail de confirmation n’est requis |
| AUTH-04 | Connexion e-mail valide | Accès au compte |
| AUTH-05 | Mot de passe incorrect | Message d'erreur |
| AUTH-06 | Connexion Google | Accès au compte |
| AUTH-07 | Google avec une adresse déjà utilisée | Liaison sécurisée et progression conservée |
| AUTH-08 | Mot de passe oublié | Message neutre |
| AUTH-09 | Réinitialisation | Nouveau mot de passe accepté |
| AUTH-10 | Relancement de l'application | Session restaurée |
| AUTH-11 | Déconnexion | Session fermée et retour à la connexion |

## 7. Prochaines étapes
Après validation :
1. Mettre à jour l'architecture V1.
2. Mettre à jour le parcours utilisateur V1.
3. Mettre à jour le backlog.
4. Attribuer les responsables et échéances des décisions reportées.

**Critère de clôture :** décisions A1 à A7 validées, questions ouvertes traitées et documents mis à jour.

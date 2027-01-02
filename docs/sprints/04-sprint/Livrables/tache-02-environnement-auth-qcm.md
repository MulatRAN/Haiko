# Sprint 4 — Livrable de la tâche 2

**Tâche :** Préparer l’environnement d’authentification et corriger la maquette QCM  
**Date de consignation :** 17 décembre 2026  
**Statut :** décisions consignées; les contrôles historiques sont remplacés par la recette T3/T8.

## Décisions prises

- **Confirmation d’adresse à l’inscription :** elle n’est pas requise. Supabase Auth est configuré avec le fournisseur Email activé et l’option « Confirm email » désactivée. Une inscription réussie doit permettre d’ouvrir une session et d’accéder au catalogue sans lien de vérification.
- **Service d’e-mail :** pour le développement, conserver le service intégré par défaut de Supabase. Aucun SMTP personnalisé n’est configuré pour le moment. La récupération du mot de passe par e-mail reste prévue et utilisera ce service tant qu’il reste l’option retenue.
- **Limites opérationnelles :** le service intégré Supabase est limité à deux e-mails par heure par projet et n’envoie qu’aux adresses autorisées de l’équipe de l’organisation. La désactivation de la confirmation évite les e-mails de vérification à l’inscription, mais ne retire pas ces limites des autres e-mails d’authentification, notamment la récupération de mot de passe. Ce service convient aux essais internes; un service SMTP personnalisé devra être réévalué avant d’ouvrir les inscriptions à des utilisateurs externes ou si le volume de récupération l’exige. Voir [les limites d’envoi Auth](https://supabase.com/docs/guides/auth/rate-limits) et [le guide SMTP Supabase](https://supabase.com/docs/guides/auth/auth-smtp).
- **Appareils Android de recette :** aucun appareil commun n’est imposé. Chaque membre testera avec le téléphone ou l’émulateur à sa disposition. Les appareils réellement utilisés seront consignés lors de la recette.
- **Maquette QCM :** l’écran de défi à choix multiple est ramené de quatre à trois choix dans les variantes claire et sombre. L’option D (« 55 000 Ar ») a été retirée; les options A, B et C sont conservées.

## État constaté du projet

- Le responsable du projet confirme que le projet Supabase actuellement utilisé en production est volontairement la cible de travail du Sprint 4.
- Le fournisseur Email est activé et « Confirm email » est désactivé dans Supabase.
- Le schéma de liens de l’application `haiko` est déjà déclaré dans `app.json`.
- L’URL de redirection `haiko://reset-password` a été ajoutée et acceptée dans la liste des URL de retour autorisées du projet Supabase. Le retour réel ne peut pas encore être testé, car la route et l’écran de réinitialisation ne sont pas implémentés.
- Le paquet `expo-secure-store` n’est pas encore dans les dépendances du projet. Le stockage sécurisé de la session doit être mis en place et vérifié pendant la tâche 3 d’authentification.
- L’écran d’inscription n’est pas encore disponible; la création d’un compte de test depuis le parcours Haiko et le test de bout en bout de la connexion restent à faire quand la tâche 3 sera implémentée.

## Mise à jour du 2 janvier 2027

Les constats ci-dessus sont historiques. L’inscription, la connexion, le stockage sécurisé, la route de récupération et l’écran de réinitialisation existent désormais dans le code. Leur validation finale doit être rejouée sur la cible de production volontairement retenue et consignée dans le rapport T8. L’absence de SMTP personnalisé ne bloque pas la recette interne si le service Supabase intégré délivre le lien.

## Suites

1. Dans la tâche 3, vérifier qu’une inscription réussie retourne une session immédiatement, sans e-mail de confirmation, et que le catalogue est accessible.
2. Implémenter la route et l’écran de réinitialisation, puis vérifier le retour du lien `haiko://reset-password` vers l’application. Décider si le service Supabase par défaut suffit pour les essais concernés.
3. Mettre en place et vérifier le stockage de session avec `expo-secure-store`.
4. Consigner les appareils utilisés par les membres lors de la recette Android.

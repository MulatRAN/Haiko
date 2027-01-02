# Sprint 4 — clôture et passage de relais

**Statut :** Sprint 4 clôturé le 2 janvier 2027 par décision du responsable du projet.  
**Périmètre :** première tranche verticale du parcours pédagogique et intégration du lot pilote.  
**Plan source :** [Plan Sprint 4](../sprints/04-sprint/Plan_sprint_04.md)

Ce document rassemble les décisions prises ou confirmées pendant le Sprint 4 qui doivent rester accessibles pour la continuation du projet. Les documents fonctionnels et techniques spécialisés restent les références détaillées; ce document en donne l’index et les conséquences opérationnelles.

## Décisions de périmètre

- Le Sprint 4 est considéré comme terminé. La clôture inclut les livraisons réalisées, les validations automatisées et les reports explicitement acceptés ci-dessous.
- Le pilote publié contient **8 notions, 40 mini-leçons et 200 défis** : 153 QCM à trois choix et 47 réponses texte. Les deux notions restantes du lancement ne sont pas ajoutées par ce sprint.
- Seules les notions ayant du contenu publié sont visibles et lançables. Il ne faut pas présenter les huit notions du pilote comme la couverture complète des dix notions du lancement.
- Google OAuth, les points et le classement, ainsi que le cache hors ligne complet restent hors périmètre du Sprint 4 et doivent rester dans le backlog suivant.
- Le projet Supabase `bsbmvexmesmoedhvuoad`, identifié comme « PRODUCTION » par Supabase, est volontairement la cible de développement et de validation utilisée par l’équipe. Il ne faut pas supposer l’existence d’un projet de développement séparé.

## Contenu et import

- La source publiée est l’instantané [Classeur_contenus_pilote.xlsx](../sprints/04-sprint/Livrables/instantanes/20261221T164206Z-a88dabaad38e/Classeur_contenus_pilote.xlsx), empreinte SHA-256 `a88dabaad38ece3bff18e4915f3a281f6dc5d259a0606776a3f7693c9dc00dfb`.
- L’import est prévalidé puis atomique. Le rejeu du même instantané est idempotent : il ne crée ni doublon, ni suppression, ni modification implicite.
- Les identifiants historiques des leçons et défis sont conservés. La colonne historique `Auteur` est ignorée et ne doit pas être ajoutée au modèle.
- Une absence dans un nouvel export ne supprime pas automatiquement un contenu déjà publié. Un retrait doit être explicite et approuvé.
- Le catalogue général ne renvoie aucune réponse attendue. La réponse et les règles nécessaires à la correction ne sont chargées que pour le défi démarré.

Référence détaillée : [contrat d’intégration du classeur pilote](../contenus/contrat-import-contenus-v1.md) et [rapport de publication](../sprints/04-sprint/Livrables/rapports/tache-01-publication-pilote.md).

## Authentification et cible de données

- L’inscription e-mail/mot de passe ouvre immédiatement une session et donne accès au catalogue; aucune confirmation d’adresse n’est requise pour le pilote.
- Le service d’e-mail intégré de Supabase est conservé pour les essais internes. Il est limité et ne remplace pas un SMTP personnalisé pour une ouverture au public.
- La réinitialisation du mot de passe reste un parcours séparé, avec message neutre et retour profond vers l’application. Elle doit être revalidée lorsque le SMTP et le lien de retour sont disponibles.
- La session est persistée dans le stockage sécurisé et restaurée au redémarrage. Une session expirée ou révoquée renvoie vers la connexion; les envois en attente suivent les règles réseau.

Référence détaillée : [Authentification et sessions V1](authentification-et-sessions-v1.md).

## Parcours pédagogique et correction

- Le parcours de référence est **branche → notion → mini-leçon → défi**.
- « Passer » ne crée ni tentative, ni progression, ni bonus de mini-leçon. « Continuer » ouvre le prochain défi prévu; une retentative repropose la mini-leçon, qui peut à nouveau être passée.
- Un QCM comporte exactement trois choix. La sélection ne déclenche pas l’envoi.
- Une réponse numérique est validée localement avant l’envoi : champs incomplets, séparateurs isolés ou répétés, division par zéro et saisies de plus de 20 caractères sont refusés sans créer de tentative.
- Le résultat et l’explication s’affichent après confirmation. Une réponse fausse peut être retentée; une reprise réseau ne crée pas de nouvelle tentative.

Références détaillées : [Catalogue et navigation pédagogique V1](catalogue-et-navigation-v1.md), [Règles des défis V1](regles-defis-v1.md) et [Saisie et réseau V1](saisie-et-reseau-v1.md).

## Envois réseau et idempotence

- Chaque tentative reçoit une clé UUID et est enregistrée sur l’appareil avant l’appel réseau.
- La même clé est réutilisée lors de chaque reprise. Le serveur retourne le résultat de la tentative existante au lieu de créer un doublon.
- La file locale est persistante, isolée par utilisateur et traitée en FIFO, une tentative à la fois.
- Le délai initial est de 10 secondes; les reprises suivent 2, 5, 15, 30 secondes puis 60 secondes. Une reprise manuelle et une reprise au retour du réseau ou à l’ouverture de l’application sont prévues.
- Une erreur 4xx non rejouable est affichée comme non enregistrée. Une session expirée conserve l’envoi pendant le retour à la connexion.
- La soumission passe par l’Edge Function authentifiée `submit-answer` et la fonction PostgreSQL privée transactionnelle. Les migrations d’`attempts`, de progression et de correction alignée sont appliquées sur la cible de travail.

Référence détaillée : [Saisie et réseau V1](saisie-et-reseau-v1.md) et [rapport T6](../sprints/04-sprint/Livrables/tache-06-reprise-envoi-reseau.md).

## Accessibilité et interface

- Les tailles 100 %, 130 %, 160 % et 200 % sont prises en charge par le réglage global et persistées dans `expo-secure-store`.
- Les thèmes Système, Clair et Sombre sont disponibles et persistés.
- Les contrôles principaux utilisent des cibles d’au moins 48 dp; les écrans restent défilables à 200 % et sur petits formats.
- Le pavé numérique possède des libellés TalkBack, les états d’envoi et les erreurs sont annoncés, et les couleurs sont centralisées par thème.
- La recette physique de TalkBack et des formats 360 × 640 dp et 412 × 915 dp est un contrôle complémentaire reporté après la clôture du sprint; elle ne modifie pas les décisions d’interface.

Référence détaillée : [Règles d’accessibilité visuelle V1](../maquettes/accessibilite-visuelle-v1.md) et [rapport T7](../sprints/04-sprint/Livrables/tache-07-accessibilite-sprint.md).

## Reports acceptés et prochaine reprise

La clôture du Sprint 4 accepte les reports suivants, à reprendre dans le prochain cycle :

1. Rejouer sur Android la réinitialisation du mot de passe, la révocation réelle de session et la déconnexion avec un envoi en attente.
2. Vérifier physiquement la reprise réseau, la restauration visible de la saisie et les formats 360 × 640 dp, 360 × 780 dp et 412 × 915 dp.
3. Exécuter TalkBack avec les thèmes et tailles de texte de référence, puis ajouter les captures ou logs de recette.
4. Développer Google OAuth, les points et le classement selon le backlog.
5. Décider la stratégie SMTP, sauvegarde/restauration et ouverture à des utilisateurs externes avant production publique.

Ces reports sont des suites de validation ou de produit; ils ne rouvrent pas la clôture du Sprint 4. Le [rapport T8](../sprints/04-sprint/Livrables/tache-08-recette-android.md) conserve la matrice détaillée des scénarios et des preuves manquantes.

## Vérifications de clôture

Les contrôles automatisés consignés pour la version finale sont réussis : lint, TypeScript, tests ciblés réseau/authentification/navigation/thème, introspection Expo et vérifications SQL disponibles. La recette Android physique complète n’est pas présentée comme exécutée; ses limites sont volontairement conservées dans les rapports T6, T7 et T8.

# Sprint 4 — Rapport de traçabilité et d’explication

**Tâche 6 :** Reprendre un envoi après une erreur réseau  
**Date initiale :** 23 décembre 2026
**Mise à jour :** 2 janvier 2027
**Statut :** tâche clôturée avec le Sprint 4; validation fonctionnelle Android complémentaire reportée
**Référence du backlog :** [Plan Sprint 4 — tâche 6](../Plan_sprint_04.md)

## 1. Objet du rapport

Ce rapport explique comment la tâche 6 a été implémentée et relie les exigences du backlog aux décisions validées, aux commits Git, aux fichiers du dépôt et aux validations exécutées.

La tâche vise quatre propriétés :

1. enregistrer une tentative sur le téléphone avant tout appel réseau;
2. réutiliser une même clé idempotente lors d’une reprise;
3. conserver la tentative lorsque le résultat n’est pas confirmé;
4. traiter les tentatives en attente dans l’ordre, avec reprises automatique et manuelle.

## 2. Références de travail

- [Plan Sprint 4 — tâche 6](../Plan_sprint_04.md)
- [Saisie et réseau V1](../../../decisions/saisie-et-reseau-v1.md)
- [Parcours d’écran et scénarios d’acceptation V1](../../../maquettes/parcours-ecrans-acceptation-v1.md)
- [Architecture Haiko V1](../../../architecture/architecture-haiko-v1.md)

Les règles applicables sont notamment :

- clé UUID créée et enregistrée avant l’envoi;
- même clé pour tout renvoi de la même tentative;
- résultat existant retourné par le serveur;
- délai initial de 10 secondes;
- reprises à 2, 5, 15, 30 secondes, puis toutes les 60 secondes;
- traitement FIFO d’une tentative à la fois;
- erreur 4xx non rejouable affichée comme non enregistrée;
- session expirée conservant la tentative pendant le retour à la connexion.

## 3. Architecture livrée

### 3.1. Base de données

La [migration des tentatives](../../../../supabase/migrations/20261223180001_attempts.sql) crée la table privée `haiko_private.attempts`.

Elle conserve notamment :

- l’identifiant utilisateur issu de `auth.uid()`;
- l’identifiant du défi;
- le numéro de tentative;
- la clé idempotente UUID;
- la réponse brute;
- le résultat serveur;
- les horodatages de création et confirmation.

Les contraintes garantissent :

- un numéro unique par utilisateur et défi;
- une clé idempotente unique par utilisateur;
- une ligne unique pour une reprise de la même clé.

La fonction `haiko_private.submit_answer()` :

- vérifie que l’appel est authentifié;
- vérifie les champs requis;
- retrouve une tentative existante par clé;
- refuse une clé déjà utilisée avec une autre réponse ou un autre défi;
- crée une nouvelle tentative uniquement lorsqu’elle est nouvelle;
- retourne le résultat existant lors d’un rejeu.

La fonction publique `public.haiko_submit_answer()` est accessible uniquement au rôle `authenticated`.

### 3.2. Edge Function

La [fonction `submit-answer`](../../../../supabase/functions/submit-answer/index.ts) :

- accepte uniquement un utilisateur authentifié;
- appelle `haiko_submit_answer`;
- transforme les erreurs PostgreSQL en erreurs HTTP structurées;
- valide la forme du résultat avant de le retourner.

L’import du serveur Supabase utilise `npm:@supabase/server@1` afin que le bundler de déploiement Supabase puisse résoudre le paquet.

Le [handler testable](../../../../supabase/functions/submit-answer/handler.ts) sépare la validation HTTP de la dépendance Supabase. Cela permet de tester les erreurs 400, 401, 404, 409, 500 et les résultats invalides sans dépendance réseau.

La configuration [Supabase](../../../../supabase/config.toml) active la vérification JWT pour cette fonction.

### 3.3. File persistante mobile

La [file persistante](../../../../src/services/pendingAnswerQueue.ts) :

- crée une entrée avec une clé UUID;
- conserve l’identifiant du défi, la réponse brute et la date de création;
- lit et valide toute donnée restaurée;
- conserve l’ordre FIFO;
- retire une entrée confirmée ou non rejouable;
- refuse une clé déjà utilisée.

La [persistance](../../../../src/services/pendingAnswerStorage.ts) utilise `expo-secure-store` sur Android et `localStorage` sur le web. La clé UUID provient d’`expo-crypto`.

La file est enregistrée avant l’appel réseau. Une tentative ne dépend donc pas de la présence d’une réponse serveur pour rester connue du téléphone.

### 3.4. Worker de reprise

Le [worker](../../../../src/services/pendingAnswerWorker.ts) :

- charge la file au démarrage;
- traite un seul élément à la fois;
- traite les tentatives dans l’ordre d’insertion;
- vérifie la connexion avant l’envoi;
- relance au retour du réseau;
- relance à l’ouverture de l’application;
- permet une reprise manuelle;
- applique les délais 2, 5, 15, 30 secondes, puis 60 secondes;
- conserve l’entrée après une erreur retryable;
- retire l’entrée après une réponse confirmée;
- retire l’entrée après une erreur 4xx non rejouable;
- conserve l’entrée après une session expirée.

L’[adaptateur réseau](../../../../src/services/pendingAnswerWorkerAdapter.ts) utilise `expo-network` et `AppState`.

Le [service d’appel](../../../../src/services/answerSubmission.ts) impose un délai de 10 secondes. Les erreurs réseau, de service ou de timeout sont retryables. Une erreur 401 demande une nouvelle authentification; les autres erreurs 4xx sont considérées comme non enregistrées.

L’[adaptateur Supabase](../../../../src/services/answerSubmissionAdapter.ts) lit aussi le corps HTTP d’une erreur. Un 404 dont le corps contient `{"code":"NOT_FOUND","message":"Requested function was not found"}` est traité comme retryable, parce qu’il signifie que la fonction n’était pas disponible, pas que la tentative avait été refusée.

### 3.5. Interface du défi

Le [composant de défi](../../../../src/components/challengeExercise.tsx) :

- désactive la saisie et « Valider » pendant l’envoi;
- bloque un double appui;
- conserve la saisie pendant l’état pending;
- affiche « Envoi non confirmé »;
- propose « Réessayer l’envoi »;
- affiche « Ce résultat n’a pas pu être enregistré » pour un refus 4xx;
- retourne à la connexion pour une session expirée;
- n’affiche le résultat que lorsque le worker confirme la tentative.

Le [bouton partagé](../../../../src/components/cataloguePage.tsx) accepte désormais un état `disabled`.

## 4. Traçabilité des exigences

| Exigence tâche 6 | Implémentation | Preuve |
|---|---|---|
| Enregistrer la réponse avec une clé avant l’envoi | `enqueue()` crée la clé UUID et écrit la file avant `retryNow()` | [pendingAnswerQueue.ts](../../../../src/services/pendingAnswerQueue.ts), [challengeExercise.tsx](../../../../src/components/challengeExercise.tsx) |
| Réutiliser la même clé lors d’un renvoi | La même entrée `PendingAnswer` est envoyée avec son `idempotency_key` | [answerSubmission.ts](../../../../src/services/answerSubmission.ts) |
| Retourner la tentative existante sans doublon | Contrainte unique et lecture préalable par clé dans la fonction SQL | [20261223180001_attempts.sql](../../../../supabase/migrations/20261223180001_attempts.sql) |
| Conserver la saisie en cas de délai ou de coupure | La file est persistante; la tentative reste en queue après erreur retryable | [pendingAnswerStorage.ts](../../../../src/services/pendingAnswerStorage.ts), [pendingAnswerWorker.ts](../../../../src/services/pendingAnswerWorker.ts) |
| Afficher « Envoi non confirmé » | L’état `pending` ou `offline` met l’erreur d’interface | [challengeExercise.tsx](../../../../src/components/challengeExercise.tsx) |
| Proposer une reprise manuelle | Le bouton devient « Réessayer l’envoi » lorsque l’état est pending | [challengeExercise.tsx](../../../../src/components/challengeExercise.tsx) |
| Reprendre au retour du réseau | Le listener réseau appelle `retryNow()` | [pendingAnswerWorkerAdapter.ts](../../../../src/services/pendingAnswerWorkerAdapter.ts) |
| Reprendre à l’ouverture de l’application | `start()` charge la file; `AppState` relance sur `active` | [pendingAnswerWorker.ts](../../../../src/services/pendingAnswerWorker.ts), [pendingAnswerWorkerAdapter.ts](../../../../src/services/pendingAnswerWorkerAdapter.ts) |
| Appliquer les délais 2, 5, 15, 30, puis 60 secondes | Constante `RETRY_DELAYS` et compteur par clé | [pendingAnswerWorker.ts](../../../../src/services/pendingAnswerWorker.ts) |
| Traiter les envois dans l’ordre | `queue.load()` fournit l’ordre; le worker prend toujours le premier élément | [pendingAnswerWorker.ts](../../../../src/services/pendingAnswerWorker.ts) |
| Refuser une erreur 4xx non rejouable | `mapHttpStatus()` classe les 4xx hors 401 comme `not_registered` | [answerSubmission.ts](../../../../src/services/answerSubmission.ts) |
| Ne pas confondre une fonction absente avec un refus | Un 404 `NOT_FOUND` provenant du gateway est retryable | [answerSubmissionAdapter.ts](../../../../src/services/answerSubmissionAdapter.ts) |
| Conserver une session expirée | Une erreur 401 conserve la file et dirige vers la connexion | [challengeExercise.tsx](../../../../src/components/challengeExercise.tsx) |

## 5. Commits Git

La livraison a été découpée en étapes vérifiables :

| Commit | Contenu |
|---|---|
| `4303a23` | Migration des tentatives, contraintes d’idempotence et tests PostgreSQL |
| `6f30b82` | Edge Function authentifiée, handler testable et dépendance Supabase server |
| `be020da` | File persistante, UUID et stockage sécurisé |
| `0885cd7` | Worker FIFO, délais, timeout, réseau et état applicatif |
| `77b299d` | Intégration UI, double appui, reprise manuelle et états d’erreur |
| `cd50a1c` | Commit de validation finale |
| `aa283d6` | Déploiement de la fonction, application de la migration, classification du 404 `NOT_FOUND` et logs console |

Chaque commit contient le trailer `Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>`.

## 6. Tests et validations

### 6.1. Tests exécutés

La suite Deno a exécuté 29 tests :

- 10 tests du handler Edge Function;
- 5 tests de la file persistante;
- 7 tests de l’appel et du timeout;
- 5 tests du worker FIFO;
- 2 tests de correspondance entre état worker et défi.

Commande utilisée :

```bash
npx deno test --unstable-sloppy-imports --no-lock \
  supabase/functions/submit-answer/handler_test.ts \
  src/services/pendingAnswerQueue_test.ts \
  src/services/answerSubmission_test.ts \
  src/services/pendingAnswerWorker_test.ts \
  src/services/challengeSubmissionState_test.ts
```

Résultat : **29 tests réussis, 0 échec**.

Le test PostgreSQL de la migration a été exécuté dans une transaction annulée sur le projet lié. Il a produit **8 assertions réussies**, notamment :

- création du premier numéro de tentative;
- retour du même résultat pour la même clé;
- refus d’une clé réutilisée avec une autre réponse;
- création du deuxième numéro;
- conservation d’exactement deux tentatives.

### 6.2. Vérifications statiques

Les commandes suivantes ont réussi :

```bash
npm run lint
npx tsc --noEmit
npx deno lint --rules-exclude=no-sloppy-imports <fichiers>
npx deno fmt --check <fichiers>
npx deno check --node-modules-dir=manual --no-lock \
  supabase/functions/submit-answer/index.ts
git diff --check
```

Le worktree était propre après la création des commits.

### 6.3. Limites de validation

La recette Android a été vérifiée sur l’appareil de l’utilisateur après redémarrage de Metro avec `--clear`. Une réponse a été correctement transmise et traitée. Aucun log `[Haiko]` n’est apparu, ce qui confirme qu’il n’y avait plus d’erreur d’envoi au moment de cette validation.

La migration a été appliquée à la cible de production volontairement utilisée pour le développement. Elle a aussi été testée dans une transaction annulée, avec 8 assertions réussies. Cette cible est assumée par le responsable et ne doit pas être présentée comme un environnement de développement séparé.

La fonction `submit-answer` a été déployée sur le projet lié et vérifiée comme `ACTIVE`. Un probe sans JWT a répondu HTTP 401 `AUTH_REQUIRED`, ce qui confirme que le gateway répond et que la vérification JWT est active.

`npx supabase db lint --remote` reste bloqué par une erreur préexistante dans `extensions.apply_pg_net_grants`, indépendante de cette tâche.

`npx expo-doctor` a relevé 19 contrôles sur 20 réussis. Les six écarts de versions Expo sont préexistants et ne proviennent pas de cette tâche.

### 6.4. Incident observé : 404 interprété comme refus

Lors d’un premier envoi Android, l’interface affichait « Ce résultat n’a pas pu être enregistré » alors qu’aucun log n’apparaissait dans la console.

La cause réelle était :

1. la fonction `submit-answer` n’était pas déployée;
2. la migration des tentatives n’était pas appliquée;
3. le gateway Supabase répondait HTTP 404 avec `{"code":"NOT_FOUND","message":"Requested function was not found"}`;
4. le client classait tout 404 comme `not_registered`;
5. le worker retirait la tentative de la file et l’interface affichait le message de refus.

Le 404 indiquait donc une fonction absente, pas une tentative refusée. Après déploiement de la fonction et application de la migration, le probe a répondu 401 `AUTH_REQUIRED` sans JWT, puis une réponse Android a été correctement transmise et traitée.

Les logs console ont été ajoutés pour afficher :

- l’erreur Supabase complète;
- le statut HTTP;
- le corps JSON d’erreur;
- les exceptions d’invocation;
- les échecs d’enregistrement dans la file;
- les échecs de reprise manuelle;
- les exceptions du worker.

## 7. Points à confirmer avant clôture fonctionnelle

1. **Restaurer la saisie dans l’interface après fermeture**

   La file persiste la réponse brute, mais l’écran de défi ne restaure pas encore cette valeur dans son `TextInput` lors d’une nouvelle ouverture. La réponse est conservée dans la file et la reprise reste possible, mais l’affichage de la saisie doit être confirmé lors de la recette.

2. **Tester un vrai JWT**

   Vérifier depuis l’application que `auth.uid()` est correctement dérivé, qu’une session expirée conserve la file et que le retour à la connexion fonctionne.

3. **Tester les scénarios réseau sur Android**

   Vérifier au moins :

   - double appui sur « Valider »;
   - perte réseau avant l’envoi;
   - délai de 10 secondes;
   - retour du réseau;
   - réponse serveur perdue puis renvoi;
   - erreur 4xx non rejouable;
   - fermeture puis réouverture de l’application;
   - plusieurs tentatives pending dans l’ordre.

4. **Tester la restauration de session**

   Vérifier que la file survit à la fermeture de l’application et que la connexion restaurée reprend la tentative sans changer sa clé.

## 8. Conclusion

La tâche 6 possède désormais une chaîne technique complète :

```text
saisie
  → création UUID
  → stockage sécurisé avant envoi
  → Edge Function authentifiée
  → fonction PostgreSQL idempotente
  → résultat confirmé ou état retryable
  → reprise FIFO automatique ou manuelle
```

La livraison couvre la persistance, l’idempotence, les délais de reprise, les erreurs réseau, les erreurs 4xx, l’expiration de session et l’intégration UI.

La tâche est clôturée avec le Sprint 4 par décision du responsable du projet. La vérification de la restauration visible de la saisie après fermeture, le test JWT réel depuis l’application et les scénarios réseau Android restants sont conservés comme suite de recette dans le document de [clôture et passage de relais](../../../decisions/sprint-04-cloture-et-passage-de-relais.md).

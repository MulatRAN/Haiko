# Sprint 4 — Plan de la tâche 8 : recette Android

**Statut :** plan validé  
**Tâche :** Exécuter la recette Android et décider de la suite  
**Référence backlog :** [Plan Sprint 4 — tâche 8](Plan_sprint_04.md)  
**Rapport final attendu :** `Livrables/tache-08-recette-android.md`

## 1. Objectif

Exécuter la recette Android de bout en bout du Sprint 4, consigner les résultats, qualifier les défauts, faire corriger les défauts bloquants, relancer les scénarios touchés, puis produire un bilan avec recommandation de suite.

Le rapport final doit être rédigé dans `docs/sprints/04-sprint/Livrables/` uniquement lorsque la tâche 8 est réellement terminée.

## 2. Préflight obligatoire

Avant toute recette, vérifier :

1. Les tâches 1 à 7 sont intégrées dans la même version de l’application.
2. La version testée contient :
   - contenu pilote publié ;
   - authentification Supabase ;
   - catalogue ;
   - mini-leçons ;
   - défis QCM/numerique ;
   - reprise réseau ;
   - tailles de texte et accessibilité.
3. La cible Supabase utilisée est celle de développement prévue.
4. Un compte de test existe ou peut être créé depuis l’application.
5. Les appareils/émulateurs retenus sont disponibles.
6. La commande de lancement est connue.

Si les tâches 1 à 7 ne sont pas intégrées dans une même version, arrêter la recette et marquer la tâche 8 bloquée. Ne pas fabriquer un résultat sur une version partielle.

## 3. Inventaire matériel

Consigner pour chaque appareil ou émulateur :

- modèle ;
- version Android ;
- API ;
- taille physique ;
- taille logique dp ;
- méthode de lancement ;
- TalkBack activé/désactivé ;
- disponibilité du clavier Android ;
- capacité réseau/coupure.

Formats obligatoires :

- 360 × 640 dp ;
- 360 × 780 dp ;
- 412 × 915 dp.

Si les formats exacts ne sont pas disponibles, utiliser un émulateur configuré sur ces tailles. Si TalkBack n’est pas disponible, marquer le scénario TalkBack `BLOCKED`, pas `PASS`.

Recette visuelle en clair et sombre à 100 %, 130 %, 160 % et 200 %.

## 4. Matrice de scénarios

Créer une matrice avec :

- ID ;
- tâche liée ;
- précondition ;
- étapes ;
- résultat attendu ;
- appareil ;
- résultat : `PASS`, `FAIL`, `BLOCKED` ou `N/A` ;
- preuve ;
- défaut ;
- sévérité ;
- responsable ;
- suite ;
- résultat de relance.

### T8-01 — Compte et session

- inscription e-mail valide ;
- inscription sans confirmation e-mail ;
- accès immédiat au catalogue ;
- connexion valide ;
- mauvais mot de passe ;
- champs invalides ;
- déconnexion ;
- fermeture complète puis réouverture ;
- restauration de session ;
- session expirée/révoquée ;
- lien `haiko://reset-password` ;
- réinitialisation puis connexion.

Résultat attendu :

- aucune confirmation e-mail requise pour l’inscription ;
- catalogue accessible après inscription ;
- session restaurée après fermeture ;
- déconnexion retourne à la connexion ;
- retour profond de récupération fonctionne ;
- erreurs compréhensibles et réessayables.

Références : PAR-01, PAR-02 et `Livrables/Suivi_tache-03-Authentification e-mail-et-restauration-de-session.md`.

### T8-02 — Import et catalogue

- 3 branches ;
- 8 notions ;
- 40 mini-leçons ;
- 200 défis publiés ;
- 153 QCM ;
- 47 réponses texte ;
- aucune réponse attendue dans le catalogue ;
- aucun doublon après le second import ;
- aucune suppression implicite.

La recette sur appareil ne doit pas réimporter le lot. Utiliser le rapport de publication pour les preuves d’import/idempotence et l’application pour vérifier le catalogue visible.

Résultat attendu :

- les 8 notions apparaissent ;
- les contenus affichés correspondent au pilote ;
- aucune réponse attendue n’est visible dans le catalogue ;
- les volumes sont cohérents avec le rapport de publication.

Référence : `Livrables/rapports/tache-01-publication-pilote.md`.

### T8-03 — Navigation pédagogique

- ouvrir les 8 notions ;
- ouvrir les 40 mini-leçons ;
- ouvrir le premier défi lié à chaque leçon ;
- vérifier que chaque lien mène à la bonne leçon/défi ;
- notion en cours reprise après relancement ;
- notion indisponible non lançable ;
- « Continuer » ;
- « Passer et commencer le défi » ;
- passage sans changement de progression ;
- passage sans bonus de leçon.

Références : PAR-03, PAR-04, PAR-05.

Pour les 40 leçons, ouvrir la leçon puis démarrer le premier défi lié. Cela vérifie 40 liens sans exécuter les 200 défis.

### T8-04 — QCM

- exactement trois choix ;
- sélection seule ne lance aucun envoi ;
- « Valider » désactivé avant sélection ;
- validation après sélection ;
- résultat juste/faux ;
- explication ;
- double appui rapide ;
- une seule tentative ;
- rejouer un défi réussi ;
- aucune seconde progression ;
- aucune seconde attribution de points.

Références : PAR-06, PAR-09, PAR-16.

### T8-05 — Réponse numérique

- saisie décimale ;
- point décimal lorsque la référence utilise une virgule ;
- normalisation ;
- champ vide ;
- `1,,2` ;
- division par zéro ;
- plus de 20 caractères ;
- séparateur isolé/répété ;
- réponse fausse ;
- nouvelle tentative ;
- leçon reproposée ou passable ;
- progression du défi augmentée une seule fois.

Références : PAR-07, PAR-08, PAR-09, PAR-14.

Résultat attendu :

- saisies invalides sans requête ni tentative ;
- formats valides évalués selon les règles du pilote ;
- réponse fausse permettant de recommencer ;
- progression augmentée une seule fois.

### T8-06 — Reprise réseau

- perte de réponse serveur puis réessai ;
- même clé idempotente ;
- même tentative ;
- aucun doublon ;
- couper le réseau avant l’envoi ;
- rétablir le réseau ;
- état « Envoi non confirmé » ;
- saisie conservée ;
- reprise automatique/manuelle ;
- erreur 4xx non rejouable ;
- session expirée pendant l’envoi ;
- retour à la connexion ;
- tentative conservée ;
- déconnexion avec envoi en attente ;
- avertissement avant suppression ;
- suppression après confirmation.

Références : PAR-10, PAR-11, PAR-12 et `Livrables/tache-06-reprise-envoi-reseau.md`.

Point spécifique : la tâche 6 indique que la file conserve la réponse brute, mais que l’écran de défi ne restaure pas encore automatiquement la valeur dans le champ après une nouvelle ouverture. Confirmer ce comportement pendant la recette et qualifier le résultat comme défaut ou comportement accepté.

### T8-07 — Accessibilité et formats

Sur les trois formats exacts :

- connexion ;
- catalogue ;
- mini-leçon ;
- défi QCM ;
- défi numérique ;
- résultat ;
- explication ;
- paramètres ;
- erreurs.

À 100 %, 130 %, 160 %, 200 %, clair/sombre :

- absence de troncature ;
- absence de défilement horizontal ;
- contenu défilable ;
- action principale atteignable ;
- choix/champs/actions utilisables ;
- cibles tactiles ≥ 48 × 48 dp ;
- contraste ;
- états juste/faux/erreur compréhensibles sans couleur seule.

Avec TalkBack :

- navigation au pavé ;
- annonce de chaque touche ;
- saisie courante ;
- validation ;
- erreur de saisie ;
- envoi non confirmé ;
- résultat ;
- ordre de lecture ;
- état sélectionné/désactivé ;
- annonces des messages.

Références : PAR-17, PAR-18 et `Livrables/tache-07-accessibilite-sprint.md`.

Le rapport tâche 7 indique que TalkBack était désactivé et que le téléphone utilisé ne correspondait pas aux formats de référence. Ces contrôles doivent être repris pendant la tâche 8.

### T8-08 — Hors ligne

Exécuter uniquement si le comportement hors ligne est réellement livré.

Si applicable :

- catalogue chargé en ligne ;
- mini-leçon préchargée consultable hors ligne ;
- état hors ligne visible ;
- date de mise à jour ;
- défi jamais démarré indisponible ;
- action de réessai ;
- résultats déjà consultés disponibles.

Référence : PAR-13.

Sinon, marquer `N/A — comportement hors ligne non intégré au périmètre livré` avec justification.

## 5. Exécution

Pour chaque scénario :

1. Réinitialiser l’état nécessaire.
2. Noter appareil, version de l’application, cible Supabase et compte.
3. Exécuter les étapes sans raccourci.
4. Capturer :
   - capture écran ;
   - vidéo courte pour les bugs ;
   - log/console si utile ;
   - identifiant de compte/test ;
   - heure UTC+03 ;
   - résultat exact.
5. Comparer au résultat attendu.
6. Affecter `PASS`, `FAIL`, `BLOCKED` ou `N/A`.
7. En cas d’échec, ouvrir un défaut séparé avec reproduction minimale.

Ne pas fusionner plusieurs défauts dans un seul ticket.

## 6. Sévérité et triage

### Bloquant

- crash empêchant le parcours ;
- compte/session impossible ;
- contenu inaccessible ;
- envoi impossible ;
- perte de saisie/donnée ;
- sécurité/authentification compromise ;
- progression ou points corrompus.

### Critique

- donnée incorrecte persistée ;
- doublon de tentative/progression ;
- mauvais défi/réponse ;
- fuite de réponse attendue ;
- session incorrecte.

### Majeur

- parcours utilisable avec contournement difficile ;
- erreur réseau mal expliquée ;
- accessibilité empêchant une action principale ;
- format exact inutilisable.

### Mineur

- défaut visuel local ;
- texte/logique mineure ;
- problème sans impact sur le parcours principal.

Pour chaque défaut consigner :

- scénario ;
- appareil ;
- étapes ;
- résultat attendu ;
- résultat réel ;
- fréquence ;
- sévérité ;
- responsable ;
- preuve ;
- décision ;
- échéance ;
- suite proposée.

## 7. Correction et relance

Pour chaque défaut bloquant :

1. Affecter le responsable de la tâche concernée.
2. Faire corriger.
3. Relancer tous les scénarios directement touchés.
4. Vérifier la régression du parcours adjacent.
5. Mettre à jour la matrice.

Un défaut bloquant ne doit pas rester ouvert sans décision explicite. Si la correction est impossible pendant le sprint, consigner décision, responsable, risque, suite proposée et échéance.

## 8. Rapport final

Créer lorsque la tâche 8 est réellement terminée :

`docs/sprints/04-sprint/Livrables/tache-08-recette-android.md`

Le rapport doit contenir :

1. objectif/périmètre ;
2. version testée ;
3. cible Supabase ;
4. appareils/émulateurs ;
5. matrice de scénarios ;
6. résultats `PASS`/`FAIL`/`BLOCKED`/`N/A` ;
7. défauts par sévérité ;
8. responsables ;
9. corrections effectuées ;
10. relances ;
11. limites non vérifiées ;
12. décisions explicites ;
13. recommandation de suite ;
14. capacité observée.

Créer un dossier de preuves :

`docs/sprints/04-sprint/Livrables/evidence/tache-08/`

avec captures, vidéos, logs, inventaire appareils et export de la matrice.

Ne jamais enregistrer de secret, mot de passe, jeton ou adresse privée dans les preuves.

## 9. Recommandation de suite

La recommandation doit répondre à :

- les scénarios critiques ont-ils passé ;
- les défauts bloquants sont-ils corrigés ;
- TalkBack est-il réellement validé ;
- les formats exacts ont-ils été testés ;
- la reprise réseau est-elle fiable ;
- les données/import sont-ils cohérents ;
- la capacité observée permet-elle une suite ;
- quels éléments doivent être reportés ;
- quel responsable possède chaque report ;
- quelle échéance est proposée.

Ne pas déclarer « prêt pour production » si :

- TalkBack n’a pas été testé ;
- les formats exacts n’ont pas été testés ;
- un défaut bloquant reste ouvert ;
- la reprise réseau n’a pas été vérifiée ;
- l’import/idempotence n’a pas de preuve disponible.

## 10. Hors périmètre

Ne pas effectuer :

- recette exhaustive des 200 défis ;
- toutes les variantes de réponse du lot ;
- toutes les combinaisons de contenu ;
- tests de charge ;
- tests de sécurité avancés ;
- test exhaustif de toutes les tailles d’écran ;
- modification non demandée de l’architecture ;
- commit Git sans demande explicite.

La recette doit vérifier 40 liens leçon/défi, puis les scénarios représentatifs des QCM, réponses numériques, réseau et accessibilité.

# Sprint 4 — Rapport de la tâche 8 : recette Android

**Tâche :** Exécuter la recette Android et décider de la suite  
**Date :** 2 janvier 2027  
**Statut :** recette incomplète; résultat disponible sur les scénarios exécutés, décisions restantes consignées  
**Référence backlog :** [Plan Sprint 4 — tâche 8](../Plan_sprint_04.md)  
**Plan d’exécution :** [Plan de la tâche 8](../Plan_tache_08_recette_android.md)

## 1. Objet

Ce rapport consigne la recette Android du Sprint 4 sur les scénarios exécutés, les tests bloqués ou skippés, les défauts observés, les preuves disponibles et la recommandation de suite.

La tâche 8 n’est pas déclarée terminée : les formats exacts 360 × 640 dp et 412 × 915 dp ne sont pas disponibles, TalkBack est skippé sur demande, la reprise réseau est skippée après vérification préalable par le responsable, la réinitialisation du mot de passe est ignorée temporairement, et la révocation Supabase n’a pas été exécutée comme session expirée/révoquée.

## 2. Version et cible

- Branche : `valy/local`
- Révision applicative observée : `7f70a0b`
- Commit du plan validé : `c3984fb`
- Cible Supabase : production `bsbmvexmesmoedhvuoad`, utilisée volontairement comme cible de travail
- Compte test créé manuellement : `qa20270102t9@example.com`
- Mot de passe du compte test : non consigné

## 3. Appareil

| Élément | Valeur |
|---|---|
| Modèle | MRD-LX1F |
| Android | 9 |
| API | 28 |
| Taille physique | 720 × 1560 |
| Densité physique | 320 |
| Densité d’affichage override | 272 |
| Taille logique actuelle | 360 × 780 dp |
| Méthode | Expo Go + Metro local |
| TalkBack | désactivé; étape skippée sur demande |

## 4. Résultats de recette

| ID | Scénario | Résultat | Observation |
|---|---|---|---|
| T8-01 | Création compte e-mail manuelle | PASS | Compte `qa20270102t9@example.com` créé; accès au catalogue sans confirmation e-mail |
| T8-01 | Connexion valide | PASS | Connexion avec le compte test; catalogue accessible |
| T8-01 | Erreurs connexion | PASS | Champs vides/invalides/mauvais mot de passe; erreurs compréhensibles, réessai possible |
| T8-01 | Déconnexion normale | PASS | Déconnexion puis redirection vers l’écran de connexion |
| T8-01 | Restauration après fermeture complète | PASS | Après fermeture complète, l’application reprend la dernière notion |
| T8-01 | Réinitialisation mot de passe | BLOCKED/SKIPPED | E-mail reçu, mais SMTP personnalisé absent; étape ignorée temporairement |
| T8-01 | Session expirée/révoquée Supabase | BLOCKED | La déconnexion normale n’est pas une révocation Supabase; méthode exacte non exécutée |
| T8-02 | Catalogue 8 notions | PASS | Les 8 notions sont visibles; aucune réponse attendue visible dans le catalogue |
| T8-02 | Import 8/40/200 | PASS DOCUMENTAIRE | Rapport de publication : 8 notions, 40 leçons, 200 défis, second import idempotent |
| T8-03 | Dernière notion mémorisée | PASS | `Les suites arithmétiques` reprise après réouverture |
| T8-03 | 40 liens leçon/défi | PASS | 40 leçons ouvertes; 40 défis liés ouverts; titre/question correspondants |
| T8-03 | Mini-leçon Continuer/Passer | FAIL | Continuer et Passer ouvrent tous les deux le défi |
| T8-03 | Bonus après Passer | PASS OBSERVÉ | Aucun bonus attribué après Passer; bonus de leçon non vérifié en détail |
| T8-04 | QCM représentatif | PASS | Trois choix; sélection seule sans envoi; validation; résultat Correct; explication |
| T8-04 | QCM faux/recommencer | PASS | Réponse fausse, résultat/explication, nouvelle tentative |
| T8-04 | Double appui Valider | PASS | Une seule tentative observée |
| T8-04 | Progression/points seconde attribution | NON TESTÉ | Non vérifié sur le parcours complet |
| T8-05 | Réponse numérique `1,,2` | PASS | Message `Saisir un nombre ou une fraction valide, en 20 caractères maximum`; aucune requête observée |
| T8-05 | Normalisation point/fraction | PASS | Point décimal et fraction équivalente acceptés |
| T8-05 | Division par zéro | PASS | Message clair; aucune requête/tentative observée |
| T8-05 | Plus de 20 caractères | PASS | Message clair; aucune requête/tentative observée |
| T8-05 | Réponse fausse puis nouvelle tentative | PASS | Résultats affichés; nouvelle tentative; progression une seule fois |
| T8-06 | Reprise réseau | SKIPPED | Déjà vérifiée avec succès par le responsable; preuve/date à fournir |
| T8-06 | Déconnexion avec envoi en attente | NON TESTÉ | Non exécuté |
| T8-07 | 360 × 780 dp | PARTIEL | Appareil connecté; taille logique 360 × 780 dp |
| T8-07 | 360 × 640 dp | BLOCKED | Format exact indisponible |
| T8-07 | 412 × 915 dp | BLOCKED | Format exact indisponible |
| T8-07 | 100/130/160/200 % | PASS | 4 niveaux appliqués; contenu utilisable à 200 % sur le parcours observé |
| T8-07 | Clair/sombre | FAIL | Aucune option claire/sombre disponible |
| T8-07 | Contraste/cibles tactiles | PASS | Vérification manuelle déclarée conforme; aucune preuve fichier |
| T8-07 | TalkBack | SKIPPED | Étape ignorée sur demande |
| T8-08 | Hors ligne | PARTIEL | Réessai observé; état hors ligne, leçon préchargée, défi indisponible, date, résultat déjà consulté non vérifiés |

## 5. Défauts observés

### DÉF-01 — Continuer et Passer ont le même comportement

- Sévérité : majeur
- Scénario : T8-03 mini-leçon
- Résultat : `FAIL`
- Observation : « Continuer » et « Passer et commencer le défi » ouvrent tous les deux le défi.
- Bonus : aucun bonus attribué après Passer, mais le bonus de leçon n’a pas été vérifié en détail.
- Responsable proposé : responsable tâche 4
- Suite : faire distinguer les actions ou confirmer explicitement que les deux sont volontairement identiques; vérifier le bonus de leçon.

### DÉF-02 — Option clair/sombre absente

- Sévérité : majeur
- Scénario : T8-07
- Résultat : `FAIL`
- Observation : aucune option claire/sombre disponible dans Paramètres.
- Responsable proposé : responsable tâche 7
- Suite : confirmer si le thème clair/sombre est hors périmètre livré ou corriger l’écran Paramètres.

## 6. Tests bloqués ou skippés

| Test | Statut | Décision |
|---|---|---|
| Réinitialisation mot de passe | BLOCKED/SKIPPED | E-mail reçu, SMTP personnalisé absent; étape ignorée temporairement |
| Session expirée/révoquée Supabase | BLOCKED | Déconnexion normale seulement; révocation Supabase non exécutée |
| 360 × 640 dp | BLOCKED | Format exact indisponible |
| 412 × 915 dp | BLOCKED | Format exact indisponible |
| TalkBack | SKIPPED | Étape ignorée sur demande |
| Reprise réseau | SKIPPED | Déjà vérifiée avec succès par le responsable; preuve/date à fournir |
| Déconnexion avec envoi en attente | NON TESTÉ | À exécuter avant déclaration de fini |

## 7. Preuves

### Preuves disponibles

- Rapport de publication pilote :
  `docs/sprints/04-sprint/Livrables/rapports/tache-01-publication-pilote.md`
- Résultats ADB/terminal observés pendant la recette :
  - catalogue
  - 40 liens leçon/défi
  - QCM
  - réponse numérique
  - session restaurée
  - déconnexion
- Résultats manuels transmis par le responsable :
  - création compte
  - connexion
  - erreurs connexion
  - catalogue 8 notions
  - dernière notion
  - tailles texte
  - contraste/cibles
  - hors ligne partiel

### Preuves absentes

- Aucun fichier capture/vidéo/log n’a été ajouté au dépôt.
- Aucun export de matrice n’a été ajouté.
- Le rapport de reprise réseau préalable n’a pas été fourni.
- Les preuves manuelles de compte, connexion, catalogue et tailles sont décrites sans capture.

Le dossier prévu `docs/sprints/04-sprint/Livrables/evidence/tache-08/` n’a pas été créé avec des fichiers de preuve.

## 8. Recommandation de suite

La tâche 8 ne peut pas être déclarée terminée.

### Continuer

1. Corriger le parcours défi selon le contrat mis à jour : sélectionner un défi, le passer sans tentative, puis proposer Réessayer ou Continuer après résultat.
2. Décider DÉF-02 : thème clair/sombre hors périmètre livré ou correction requise.
3. Exécuter la révocation Supabase réelle et vérifier la redirection connexion/catalogue protégé.
4. Exécuter la déconnexion avec envoi en attente.
5. Fournir la preuve/date de reprise réseau préalable.
6. Exécuter 360 × 640 dp et 412 × 915 dp sur émulateur ou appareil.
7. Exécuter TalkBack si la recette accessibilité doit être déclarée complète.
8. Marquer le cache hors ligne complet `N/A`, car il reste hors périmètre du Sprint 4; conserver uniquement les tests de reprise d’envoi réseau.
9. Ajouter les captures/logs dans `evidence/tache-08`.

### Décision de production

Ne pas déclarer « prêt pour production » tant que :

- les formats exacts 360 × 640/412 × 915 ne sont pas testés ;
- TalkBack n’est pas testé si l’accessibilité est requise ;
- la révocation Supabase n’est pas testée ;
- la reprise réseau n’a pas une preuve disponible ;
- DÉF-01/DÉF-02 ne sont pas corrigés ou décidés explicitement ;
- le rapport final/matrice/preuves ne sont pas complétés.

## 9. Conclusion

La recette disponible confirme le parcours principal sur la session actuelle : compte, connexion, erreurs, déconnexion, restauration, catalogue, 40 liens leçon/défi, QCM représentatif, réponse numérique représentative, tailles texte 100/130/160/200 et contraste/cibles déclarés conformes.

La tâche 8 reste incomplète à cause des formats exacts indisponibles, TalkBack skippé, reprise réseau skippée avec preuve préalable manquante, révocation Supabase non exécutée, reset password ignoré temporairement, deux défauts à décider/corriger, hors ligne partiel et absence de dossier de preuves final.

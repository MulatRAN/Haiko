# Sprint 4 — Rapport de la tâche 8 : recette Android

**Tâche :** Exécuter la recette Android et décider de la suite  
**Date :** 2 janvier 2027  
**Statut :** tâche clôturée avec le Sprint 4; validation automatisée finale terminée, recette Android physique complémentaire reportée
**Référence backlog :** [Plan Sprint 4 — tâche 8](../Plan_sprint_04.md)  
**Plan d’exécution :** [Plan de la tâche 8](../Plan_tache_08_recette_android.md)

## 1. Objet

Ce rapport consigne la recette Android du Sprint 4 sur les scénarios exécutés, les tests bloqués ou skippés, les défauts observés, les preuves disponibles et la recommandation de suite.

La tâche 8 n’est pas déclarée comme recette Android complète : les validations automatisées finales sont terminées, mais les formats exacts, TalkBack, la révocation manuelle et les preuves physiques finales restent indisponibles dans cet environnement.

## 2. Version et cible

- Branche : `valy/local`
- Révision applicative finale : `07c495d`
- Commits Sprint 4 validés : `342d64a`, `e3d50b7`, `12b779d`, `6bc121b`, `07c495d`
- Commit du plan validé : `c3984fb`
- Cible Supabase : production `bsbmvexmesmoedhvuoad`, utilisée volontairement comme cible de travail
- Compte test : compte QA utilisé hors dépôt; identifiant non consigné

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

Les observations Android physiques de cette matrice proviennent de la recette initiale et ne constituent pas une relance de `07c495d`. Les corrections finales sont couvertes par les tests et contrôles listés en section 8; leur validation visuelle Android reste à exécuter.

| ID | Scénario | Résultat | Observation |
|---|---|---|---|
| T8-01 | Création compte e-mail manuelle | PASS | Compte `qa20270102t9@example.com` créé; accès au catalogue sans confirmation e-mail |
| T8-01 | Connexion valide | PASS | Connexion avec le compte test; catalogue accessible |
| T8-01 | Erreurs connexion | PASS | Champs vides/invalides/mauvais mot de passe; erreurs compréhensibles, réessai possible |
| T8-01 | Déconnexion normale | PASS | Déconnexion puis redirection vers l’écran de connexion |
| T8-01 | Restauration après fermeture complète | PASS | Après fermeture complète, l’application reprend la dernière notion |
| T8-01 | Réinitialisation mot de passe | BLOCKED | SMTP/retour profond non rejoués dans cet environnement |
| T8-01 | Session expirée/révoquée Supabase | BLOCKED | La déconnexion normale n’est pas une révocation Supabase; méthode exacte non exécutée |
| T8-02 | Catalogue 8 notions | PASS | Les 8 notions sont visibles; aucune réponse attendue visible dans le catalogue |
| T8-02 | Import 8/40/200 | PASS DOCUMENTAIRE | Rapport de publication : 8 notions, 40 leçons, 200 défis, second import idempotent |
| T8-03 | Dernière notion mémorisée | PASS | `Les suites arithmétiques` reprise après réouverture |
| T8-03 | 40 liens leçon/défi | PASS | 40 leçons ouvertes; 40 défis liés ouverts; titre/question correspondants |
| T8-03 | Mini-leçon et sélection d’un défi | CORRIGÉ (non rejoué sur appareil final) | `6bc121b` ouvre le défi sélectionné et retire Passer de la mini-leçon |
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
| T8-06 | Reprise réseau et file FIFO | PASS AUTOMATISÉ | Tests worker/queue ciblés; vérification Android physique non rejouée |
| T8-06 | Déconnexion avec envoi en attente | NON TESTÉ | Non exécuté |
| T8-07 | 360 × 780 dp | PARTIEL | Appareil connecté; taille logique 360 × 780 dp |
| T8-07 | 360 × 640 dp | BLOCKED | Format exact indisponible |
| T8-07 | 412 × 915 dp | BLOCKED | Format exact indisponible |
| T8-07 | 100/130/160/200 % | PASS | 4 niveaux appliqués; contenu utilisable à 200 % sur le parcours observé |
| T8-07 | Clair/sombre | CORRIGÉ (non rejoué sur appareil final) | `07c495d` ajoute Système, Clair et Sombre avec persistance SecureStore |
| T8-07 | Contraste/cibles tactiles | PASS | Vérification manuelle déclarée conforme; aucune preuve fichier |
| T8-07 | TalkBack | SKIPPED | Étape ignorée sur demande |
| T8-08 | Cache hors ligne complet | N/A | Hors périmètre Sprint 4; seule la reprise d’envoi réseau est livrée |

## 5. Défauts observés

### DÉF-01 — Continuer et Passer ont le même comportement — corrigé

- Sévérité : majeur
- Scénario : T8-03 mini-leçon
- Résultat : `CORRIGÉ` dans `6bc121b`; relance Android physique non disponible
- Observation initiale : « Continuer » et « Passer et commencer le défi » ouvraient tous les deux le défi.
- Bonus : aucun bonus attribué après Passer, mais le bonus de leçon n’a pas été vérifié en détail.
- Responsable proposé : responsable tâche 4
- Suite : relancer le parcours sur `07c495d` et vérifier le bonus de leçon.

### DÉF-02 — Option clair/sombre absente — corrigé

- Sévérité : majeur
- Scénario : T8-07
- Résultat : `CORRIGÉ` dans `07c495d`; relance Android physique non disponible
- Observation initiale : aucune option claire/sombre n’était disponible dans Paramètres.
- Responsable proposé : responsable tâche 7
- Suite : relancer les trois options de thème sur Android.

## 6. Tests bloqués ou skippés

| Test | Statut | Décision |
|---|---|---|
| Réinitialisation mot de passe | BLOCKED | SMTP/retour profond non rejoués dans cet environnement |
| Session expirée/révoquée Supabase | BLOCKED | Déconnexion normale seulement; révocation Supabase non exécutée |
| 360 × 640 dp | BLOCKED | Format exact indisponible |
| 412 × 915 dp | BLOCKED | Format exact indisponible |
| TalkBack | SKIPPED | Étape ignorée sur demande |
| Reprise réseau Android | NON TESTÉ | Couverture automatisée validée; preuve physique finale absente |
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

## 8. Preuves de la version finale

Les validations exécutées sur `07c495d` sont :

- `30` tests Deno ciblés réseau/authentification, tous réussis;
- `3` tests de navigation, tous réussis;
- `2` tests de préférence de thème, tous réussis;
- `npm run lint` réussi;
- `npx tsc --noEmit` réussi;
- `npx expo config --type introspect` réussi;
- migrations `20270102130000_progress.sql`, `20270102140000_align_answer_correction.sql` et `20270102141000_revoke_answer_helpers.sql` appliquées sur Supabase production `bsbmvexmesmoedhvuoad`;
- vérification SQL distante en lecture seule des fractions, formes acceptées et privilèges privés réussie.

La commande pgTAP distante n’est pas exécutable sur cette base hébergée : l’extension/fonctions pgTAP ne sont pas disponibles. Aucun résultat pgTAP distant n’est donc présenté comme une preuve `PASS`.

## 9. Recommandation de suite

La validation automatisée et la correction des défauts applicatifs sont terminées. La tâche 8 et le Sprint 4 sont clôturés par décision du responsable du projet; la recette Android d’acceptation physique complémentaire est reportée et ne constitue pas une preuve déjà exécutée.

### Continuer

1. Rejouer sur Android la version `07c495d` avec un compte QA non consigné.
2. Exécuter la révocation Supabase réelle et vérifier la redirection vers la connexion.
3. Exécuter la déconnexion avec envoi en attente et conserver la preuve de suppression confirmée.
4. Exécuter 360 × 640 dp, 360 × 780 dp et 412 × 915 dp.
5. Exécuter TalkBack et les quatre tailles de texte dans les thèmes clair et sombre.
6. Ajouter les captures/logs à `evidence/tache-08` sans données sensibles.

### Décision de production

Ne pas déclarer « prêt pour production » tant que :

- les formats exacts 360 × 640 et 412 × 915 ne sont pas testés ;
- TalkBack n’est pas testé ;
- la révocation Supabase n’est pas testée manuellement ;
- la déconnexion avec une réponse en attente n’est pas testée manuellement ;
- les captures et logs Android finaux ne sont pas disponibles.

## 10. Conclusion

La version finale corrige le parcours des défis, isole la file réseau par utilisateur, aligne la correction serveur avec le client et ajoute le thème persistant. Les validations automatisées, le lint, le typecheck et les migrations Supabase production sont réussis.

La recette Android physique reste à rejouer pour les formats, TalkBack, la révocation et les preuves de déconnexion avec envoi en attente. Ces reports sont repris dans la [clôture et le passage de relais du Sprint 4](../../../decisions/sprint-04-cloture-et-passage-de-relais.md). Le cache hors ligne complet est `N/A` par décision de périmètre.

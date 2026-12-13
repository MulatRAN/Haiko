# Revue du cahier des charges Haiko

**Date de revue :** 7 décembre 2026  
**Documents consultés :** cahier des charges V1.0 (PDF et ODT), backlog technique V1, décision « Cadrage des notions au lancement ».  
**Objet :** revue sous les angles chef de projet, ingénieur et client, avec matrice de traçabilité.

## Synthèse

Le document fournit une base cohérente pour cadrer une application Android d’apprentissage par défis, avec un périmètre initial limité aux comptes, contenus, défis, explications, points et classement. Il distingue aussi correctement les évolutions envisagées (publicité, abonnement, web) du lancement.

La cohérence n’est toutefois pas complète : la sélection des notions est indiquée « à définir » dans le cahier des charges, alors qu’une décision du même jour et le backlog la donnent comme terminée. L’objectif de suivi quotidien de l’engagement apparaît parmi les objectifs, mais sa mesure est reportée « plus tard » au backlog et aucun indicateur n’est défini. Plusieurs exigences ne sont pas encore vérifiables sans décisions additionnelles, notamment la correction des réponses en texte libre, les points et départages, l’étendue des contenus, la confidentialité et la validation par les utilisateurs cibles.

**Avis :** base exploitable pour poursuivre le cadrage; révision ciblée recommandée avant de considérer le document comme référence complète de réalisation et de validation. Aucun blocage technique certain ne peut être conclu avec les informations disponibles, mais plusieurs risques de faisabilité et de périmètre doivent être arbitrés.

## 1. Revue chef de projet

### Points cohérents

- Le public prioritaire, le problème visé, l’objectif général et le mécanisme pédagogique (défis avec explication) sont reliés de façon compréhensible.
- Android est le livrable initial; le web, la publicité et l’abonnement sont explicitement différés.
- Les rôles d’équipe et la capacité de travail sont décrits, et le planning réserve des périodes distinctes au cadrage, au développement, à l’intégration, aux essais et à la livraison.
- Le backlog décline la plupart des exigences en tâches concrètes et fait apparaître les dépendances et questions ouvertes.

### Écarts et risques de pilotage

1. **Notions du lancement — incohérence documentaire.** Le cahier (sections 1 et 5) dit que la liste reste à définir. La décision de cadrage et le backlog déclarent la tâche terminée et retiennent cinq notions : pourcentages et évolutions, équations et systèmes simples, lecture/interprétation de graphiques, suites numériques, dérivation et variations. Mettre le cahier à jour, en précisant le périmètre différencié selon les niveaux et le contrôle d’adéquation aux programmes actuels.
2. **Mesure d’engagement — objectif sans livrable associé en V1.** Le suivi quotidien figure parmi les objectifs, mais les indicateurs sont à définir et la tâche du backlog est classée « plus tard ». Décider si la mesure fait partie de la version d’essai; si oui, définir événements, finalité, consentement/information, durée de conservation et critère de validation. Sinon, reformuler l’objectif comme une intention future.
3. **Quantité et couverture des contenus — manque de dimensionnement.** Le nombre de défis par notion, les niveaux couverts et le standard de qualité pédagogique restent inconnus. Cela empêche d’évaluer la charge de production et de qualifier le livrable LIV-002.
4. **Délai et capacité — hypothèses à confirmer.** 24 heures par semaine et par personne, soit 120 heures d’équipe, est une estimation indicative pendant des activités parallèles. Le calendrier ne montre pas de marges ni de jalons de décision; aucune donnée n’établit encore que toutes les fonctions indispensables et les contenus prévus tiennent dans cette capacité.
5. **Validation — acceptation trop dépendante de l’équipe.** VAL-003 repose sur une validation par l’équipe et ne définit ni participants, ni scénarios complets, ni seuil de réussite. Le besoin cible des lycéens malgaches, mais aucun essai avec ce public n’est explicitement demandé.

### Recommandations projet

- Réconcilier le cahier et la décision de cadrage des notions.
- Valider une liste de contenus V1 chiffrée (notions, niveaux, défis par notion, formats, explications et relecture) et la relier à LIV-002.
- Arbitrer le suivi d’activité pour la V1 ou le retirer des objectifs de cette version.
- Transformer les dates en jalons avec décision de poursuite/réduction du périmètre après le cadrage technique et après un premier parcours fonctionnel.
- Ajouter une validation d’usage avec un petit groupe représentatif des lycéens ciblés, ou consigner explicitement pourquoi elle ne peut pas être menée.

## 2. Revue ingénieur

### Faisabilité et ambiguïtés techniques

- **Réponses mathématiques en texte libre (REQ-007).** « Formes mathématiquement équivalentes prévues » est prudent, mais ne définit pas l’étendue de l’équivalence ni la méthode de correction. Reconnaître quelques formes prévues par défi est faisable; interpréter toute expression algébrique équivalente est un problème beaucoup plus large. Le backlog pose les bonnes questions (fractions, décimaux, puissances, variables, séparateurs), sans décision. Recommander une grammaire limitée par type de défi, des règles de normalisation, des cas acceptés/refusés et des tests de référence.
- **Points et classement (REQ-008/009).** Calcul et égalités sont explicitement ouverts. Sans règles déterministes pour tentatives répétées, réponses incorrectes, doublons réseau, égalités et remise à zéro, l’implémentation et VAL-002 ne sont pas testables. Le backlog mentionne le risque de double comptage; en faire une règle d’acceptation.
- **Authentification et données (REQ-001/002, CT-005).** Supabase et Cloudflare R2 sont retenus (décision du 07/12/2026). Il reste à préciser la récupération de compte, la vérification d’adresse, la durée de session, la liaison entre comptes e-mail/Google, la suppression du compte, les données de profil et les contrôles d’accès. Définir les données collectées, leur finalité et leur conservation avant l’architecture détaillée. Voir `docs/decisions/hebergement-v1.md`.
- **Réseau et disponibilité (REQ-015).** L’exigence autorise l’indisponibilité en panne, sans préciser le comportement utilisateur. Décrire les erreurs, reprise, risque de soumission en double, données conservées localement et limites de consultation hors ligne. Harmoniser avec le backlog qui prévoit des messages d’erreur.
- **Accessibilité et adaptation (REQ-012 à 014).** « Lisible », « différentes tailles » et « contraste suffisant » ne sont pas mesurables. Définir appareils/tailles de référence, comportement au grossissement du texte et référentiel de contraste retenu, puis associer une vérification observable.
- **Performance et compatibilité.** Android API 26+ est défini, mais aucune borne de temps de réponse, de taille de téléchargement, de consommation ou de versions/appareils de test n’est donnée. Ces valeurs devraient être fixées selon les conditions réseau et appareils réellement visés, sans inventer de seuil arbitraire.
- **Déploiement d’essai.** LIV-001 exclut la publication Play Store, mais le canal de remise, la signature, l’installation et la gestion des mises à jour ne sont pas précisés; le backlog identifie ces questions.

### Avis technique

Les fonctions décrites ne sont pas manifestement irréalisables avec React Native. L’incertitude porte plutôt sur le niveau de généralité attendu pour la correction mathématique, les services d’authentification/classement, la qualité des contenus et le temps disponible. Une démonstration technique précoce de l’authentification, de la correction d’un petit échantillon de réponses libres et du classement réduirait le risque avant le développement principal.

## 3. Revue client

### Ce que le besoin exprime clairement

- L’utilisateur ouvre un défi rattaché à une notion, répond à une question unique et reçoit le résultat avec une explication, que sa réponse soit correcte ou non.
- Les notions sont organisées par thème plutôt que par série scolaire; les défis doivent rendre visibles des usages concrets des mathématiques.
- L’expérience vise d’abord Android et nécessite un compte et une connexion Internet.
- Un classement général fait partie de la première version; les mécanismes de monétisation et la version web sont reportés.

### Questions qui affectent l’expérience attendue

1. L’utilisateur choisit-il lui-même une notion et un défi, ou l’application lui en propose-t-elle un? Que voit-il au premier lancement?
2. Que signifie « alternative dédiée » à l’aide par IA : contenus explicatifs préparés par l’équipe seulement, ou une fonction conversationnelle est-elle attendue? Le périmètre actuel ne décrit pas d’IA intégrée.
3. Qu’est-ce qu’une « explication détaillée » pour le public visé? Définir au moins les éléments attendus (raisonnement, étapes, lien avec la situation concrète, vocabulaire adapté).
4. Combien de défis et quels niveaux doivent être disponibles pour qu’un utilisateur considère le lancement utile?
5. Le classement affiche-t-il un pseudonyme, le nom du compte, une position locale ou d’autres données? L’utilisateur peut-il masquer sa présence?
6. Comment les utilisateurs seront-ils informés de l’usage de leurs données et comment pourront-ils demander la suppression du compte?
7. Les essais incluront-ils des élèves de terminale scientifique et des élèves d’autres niveaux, conformément à la cible et aux notions retenues?

Le document expose le constat de l’équipe comme une observation non vérifiée par enquête, ce qui est transparent. Il ne faut donc pas présenter comme prouvé l’impact pédagogique attendu avant une validation auprès d’utilisateurs.

## 4. Matrice de traçabilité

Les besoins (B) synthétisent les besoins explicitement décrits dans le cahier; les critères proposés ci-dessous rendent vérifiable la couverture. Ils sont des recommandations de revue, à valider par l’équipe, et ne remplacent pas les critères officiels VAL existants. « À décider » signale un critère impossible à figer à partir des documents actuels.

| Besoin | Exigence | Critère de validation proposé | État / remarque |
|---|---|---|---|
| B01 — Accéder à l’application avec un compte e-mail | REQ-001 | Créer un compte avec des données valides; vérifier qu’une entrée invalide est refusée avec un message compréhensible; confirmer la reconnexion après fermeture. | Règles de mot de passe, vérification et récupération à définir. |
| B02 — S’inscrire/se connecter facilement avec Google | REQ-002 | Créer un nouveau compte puis ouvrir une session avec Google; vérifier l’annulation/erreur fournisseur et le cas de compte e-mail déjà existant. | Liaison des comptes à décider. |
| B03 — Apprendre par notions et défis | REQ-003 | Pour chaque notion publiée, ouvrir au moins un défi associé et vérifier son rattachement. | Notions décidées dans document séparé; reporter la liste dans le cahier. |
| B04 — Répondre à une question à la fois | REQ-004 | Afficher un défi avec exactement une question; aucun second item de réponse n’apparaît dans le même défi. | Cohérent avec le backlog. |
| B05 — Répondre avec le format prévu | REQ-005 | Soumettre un choix multiple et une réponse texte sur des défis correspondants; vérifier les états de sélection et de saisie. | Formats/notation et gestion des entrées vides à préciser. |
| B06 — Comprendre la correction | REQ-006 | Pour un cas correct et un cas incorrect, afficher le statut attendu et l’explication associée au défi. | Définir les composantes minimales d’une explication détaillée. |
| B07 — Faire reconnaître les réponses équivalentes prévues | REQ-007 | Pour chaque défi libre, vérifier toutes les formes acceptées et refusées consignées dans son jeu de référence. | Domaine limité par défi à spécifier; ne pas interpréter comme équivalence algébrique générale. |
| B08 — Obtenir des points selon sa performance | REQ-008 | Exécuter les cas de réponse et de répétition définis; vérifier les points attendus et l’absence de double comptage. | Bloqué à la définition des règles et cas de répétition. |
| B09 — Consulter un classement général juste | REQ-009 | Avec plusieurs comptes et égalités contrôlées, vérifier l’ordre, le départage et les données affichées. | Règles de points, égalités et confidentialité à décider. VAL-002 couvre partiellement. |
| B10 — Retrouver sa notion en cours | REQ-010 | Ouvrir une notion, fermer puis relancer l’application; vérifier que la dernière notion reste identifiée pour le compte. | Définir l’emplacement visible et le cas de notion retirée. |
| B11 — Utiliser l’application à partir d’Android 8 | REQ-011 | Installer et parcourir les fonctions V1 sur un appareil ou émulateur API 26 et sur les versions Android retenues. | Versions/appareils de test à préciser; VAL-004 ne couvre pas la compatibilité. |
| B12 — Lire et utiliser les contenus sur différents téléphones | REQ-012 | Sur les tailles de référence convenues, vérifier qu’aucun texte ou contrôle essentiel n’est coupé/inaccessible. | Définir les tailles/appareils de référence. |
| B13 — Adapter la taille du texte | REQ-013 | Modifier le réglage au minimum entre deux niveaux définis; vérifier son effet sur les écrans clés et sa persistance selon la règle retenue. | Niveaux et persistance à décider. |
| B14 — Lire avec un contraste suffisant | REQ-014 | Vérifier les écrans clés au regard du référentiel et des seuils retenus; consigner les écarts corrigés. | Référentiel non défini, donc exigence actuelle non mesurable. |
| B15 — Être informé si réseau/service indisponible | REQ-015 | Couper le réseau puis simuler une erreur de service; vérifier un message compréhensible, l’absence de résultat/points incohérents et le comportement de reprise convenu. | Le texte actuel décrit une tolérance, pas un comportement utilisateur; préciser. |
| B16 — Comprendre les mathématiques dans des situations concrètes | Objectif général; REQ-003, REQ-006; LIV-002 | Revue pédagogique d’un échantillon par notion confirmant contexte concret, raisonnement correct et explication adaptée au niveau visé. | Pas de critère formel existant; niveau et volume de couverture à définir. |
| B17 — Revenir et mesurer l’usage quotidien | Objectif spécifique, indicateur envisagé; tâche backlog « Mesurer l’activité quotidienne » | Si inclus V1 : définir événements et indicateurs; vérifier sur comptes de test que les événements convenus sont comptés une fois et documentés. | Contradiction de priorité : objectif déclaré, mais tâche « plus tard ». Décision de périmètre nécessaire. |
| B18 — Recevoir une version installable d’essai et ses contenus | LIV-001, LIV-002; VAL-003/004 | Installer le fichier sur configuration retenue, ouvrir les contenus validés, exécuter les scénarios d’acceptation; aucun bug bloquant selon une définition commune. | VAL-003 trop subjectif; canal, signature et définition de bloquant à documenter. |

## 5. Actions recommandées avant gel du cahier

| Priorité | Action | Référence / dépendance | Responsable |
|---|---|---|---|
| P0 | Reporter dans le cahier les cinq notions retenues, leurs publics/niveaux et la réserve de vérification des programmes. | Décision de cadrage du 07/12/2026 | Équipe projet / responsable du cahier |
| P0 | Décider si le suivi d’activité entre dans la V1; actualiser objectifs, périmètre, exigences et backlog en conséquence. | Objectifs; tâche « Mesurer l’activité quotidienne » | Chef de projet |
| P0 | Définir points, égalités, répétitions et règles de classement visibles par l’utilisateur. | REQ-008/009; tâche backlog correspondante | Chef de projet + équipe |
| P0 | Limiter et documenter les règles de correction des réponses libres, avec exemples acceptés/refusés par format. | REQ-005/007; contenus | Équipe pédagogique + développeurs |
| P0 | Définir les données de compte/classement, leur finalité, leur conservation, la suppression du compte et les exigences de confidentialité pour l’architecture retenue. | CT-005; architecture; REQ-001/002/009; décision d’hébergement du 07/12/2026 | Chef de projet + équipe technique |
| P1 | Chiffrer les contenus V1 et définir une grille de qualité des explications. | LIV-002; production pédagogique | Équipe projet |
| P1 | Rendre mesurables lisibilité, contraste, tailles de référence et performance attendue. | REQ-012 à 015 | Équipe technique |
| P1 | Définir les scénarios d’essai, participants, appareils, définition d’un bug bloquant et preuve d’acceptation. | VAL-001 à 004; backlog essais | Chef de projet + équipe |
| P1 | Faire une démonstration technique précoce de l’authentification, de la correction d’un échantillon et du classement. | Hébergement et architecture, prérequis aux fonctions principales | Équipe technique |

## Conclusion

Le cahier est suffisamment structuré pour servir de base au backlog, mais certaines décisions du backlog et du document de pilotage ne sont pas reflétées dans la V1. Les principaux critères de passage à une spécification stable sont : cohérence de la liste des notions et du suivi d’activité, règles déterministes de correction/points/classement, définition minimale des données et contenus, et validation observable avec des utilisateurs et appareils représentatifs.

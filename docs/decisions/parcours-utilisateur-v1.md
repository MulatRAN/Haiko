# Parcours utilisateur — V1 Haiko

**Tâche du backlog :** Définir le parcours utilisateur  
**Références prises en compte :** cahier des charges V1.2 (7 décembre 2026) et backlog technique actualisé  
**Statut du document :** décisions validées par l’équipe (confirmation du responsable du projet, 17 décembre 2026); les détails d’interface encore ouverts sont listés ci-dessous
**Périmètre :** première ouverture, création de compte/connexion, découverte du catalogue organisé par branche puis par notion, mini-leçon avant chaque défi, réponse, résultat et explication, retour au catalogue.

## Objectif

Décrire le chemin principal d’un utilisateur depuis le lancement de Haiko jusqu’à la consultation de l’explication d’un défi, puis son retour aux notions. Selon REQ-016 et VAL-001, une courte mini-leçon associée à la notion et au défi est présentée avant chaque défi testé. Le parcours couvre aussi le compte, la question unique, la réponse et la correction. Les règles consolidées au sprint 3 sont détaillées dans les références liées ci-dessous. Les choix de profil, d’affichage des points et les reports d’authentification restent ouverts.

## Parcours principal de référence (proposition Sprint 3)

| Étape | Écran ou état | Action de l’utilisateur | Réponse de l’application / transition |
|---|---|---|---|
| 1 | Premier lancement | Ouvre l’application | Présente Haiko et propose de créer un compte ou de se connecter. Aucun contenu de compte n’est encore accessible. |
| 2a | Inscription par e-mail | Saisit son adresse e-mail et son mot de passe, puis valide | Signale les champs invalides de façon compréhensible. Après inscription, affiche l’écran de vérification de l’adresse. Le catalogue reste inaccessible jusqu’à vérification; ensuite, reprend la dernière notion disponible ou ouvre le catalogue. |
| 2b | Inscription/connexion Google | Choisit Google et suit le parcours du fournisseur | Après retour d’authentification réussi, reprend la dernière notion disponible ou ouvre le catalogue. En cas d’annulation ou d’échec, explique la situation et permet de réessayer ou de revenir. |
| 2c | Connexion | Saisit ses identifiants ou choisit Google | En cas de réussite, demande la vérification si l’adresse n’est pas confirmée; après vérification, reprend la dernière notion disponible ou ouvre le catalogue. En cas d’échec, affiche un message et conserve un moyen de réessayer. |
| 3a | Reprise de la dernière notion | Après connexion, si une notion a déjà été ouverte et reste publiée avec du contenu, l’utilisateur arrive sur sa vue | L’application retrouve la notion mémorisée pour le compte, conformément à REQ-010. Depuis cette vue, l’utilisateur peut consulter les défis associés ou revenir au catalogue. |
| 3b | Premier accès au catalogue | Après connexion, si aucune notion n’a encore été consultée, l’utilisateur arrive au catalogue | Le catalogue affiche les branches, puis les notions disponibles dans la branche choisie. Le choix d’une notion ouvre sa vue. |
| 4 | Vue d’une notion | Choisit un défi disponible | Présente la progression des défis terminés / publiés et les mini-leçons dans l’ordre éditorial. Le prochain défi non terminé est proposé; les autres contenus restent accessibles. Le choix mène d’abord à la mini-leçon. |
| 5 | Mini-leçon | Consulte la courte leçon associée à la notion et au défi | Affiche le rappel utile et la piste de démarche, puis permet « Continuer » ou « Passer et commencer le défi ». La leçon est reproposée avant une nouvelle tentative, mais peut être passée. La passer ne fait avancer aucune progression et n’attribue pas le bonus de leçon. |
| 6 | Défi | Lit une question unique et choisit une réponse ou saisit un texte, selon le format | Affiche trois choix pour un QCM ou le champ de réponse selon le mode fixé à l’import. Une sélection QCM seule n’envoie rien. Une seule question est présentée par défi. |
| 7 | Réponse soumise | Valide sa réponse | Envoie uniquement sur « Valider », avec une clé idempotente. Une saisie invalide ne part pas. Si le serveur ne confirme pas, conserver la réponse et proposer un renvoi de la même tentative. |
| 8 | Résultat et explication | Consulte le résultat | Indique si la réponse est correcte ou incorrecte et affiche l’explication détaillée associée au défi. Le score éventuellement affiché suit les règles de [Points et classement V1](points-classement-v1.md); son emplacement dans l’écran reste à décider. |
| 9 | Suite du parcours | Choisit de revenir à la notion | Après réussite, proposer le prochain défi non terminé de la leçon puis de la notion. Après erreur, proposer une nouvelle tentative ou le retour à la notion; ne pas lancer automatiquement un autre défi. |

## États alternatifs à prendre en compte

- **Compte existant :** l’utilisateur peut passer de l’inscription à la connexion. Après connexion, reprendre la dernière notion consultée si elle existe; sinon ouvrir le catalogue.
- **Annulation/échec Google :** rester dans le contexte d’authentification et permettre une nouvelle tentative.
- **Saisie invalide :** indiquer le champ concerné sans effacer inutilement les autres champs.
- **Absence de réseau ou erreur de service :** expliquer que l’action n’a pas abouti et proposer une reprise sûre. La réponse reste conservée et l’envoi confirmé peut être repris avec la même clé idempotente, selon [Saisie et réseau V1](saisie-et-reseau-v1.md).
- **Aucune notion ou aucun défi disponible :** afficher un état vide informatif. Le contenu éditorial de cet état reste à définir.
- **Réponse incorrecte :** montrer tout de même le résultat et l’explication, comme pour une réponse correcte.
- **Nouvelle tentative :** la mini-leçon est reproposée avant la nouvelle tentative et peut être passée.

## Écrans minimaux proposés

1. Accueil d’authentification : créer un compte, se connecter, accès e-mail et Google.
2. Inscription e-mail.
3. Connexion e-mail.
4. Catalogue des branches, puis des notions.
5. Défis d’une notion.
6. Mini-leçon associée au défi.
7. Défi (gabarit choix multiple ou texte).
8. Résultat avec explication.

Les écrans de profil, de récupération de mot de passe, de classement et de paramètres ne sont pas détaillés ici, car leurs comportements et données visibles nécessitent des décisions distinctes. Leur place dans la navigation globale devra être revue lors des maquettes.

## Paramètres à finaliser ou hors périmètre

1. **Compte et profil :** les règles d’authentification proposées sont dans [Authentification et sessions V1](authentification-et-sessions-v1.md). Restent à préciser le nom d’affichage, la place du profil, la liaison Google quand une adresse correspond à un compte existant et les services opérationnels listés dans cette référence.
2. **Entrée dans un défi et progression :** la sélection libre, le défi suivant proposé, la reprise et les retentatives sont décrits dans [Catalogue et navigation pédagogique V1](catalogue-et-navigation-v1.md). Les décisions de navigation ont été validées par l’équipe; les détails de maquette restent à suivre.
3. **Résultat, points et classement :** les transitions juste/faux sont définies dans le parcours du sprint 3. L’emplacement du score et du lien vers le classement reste à décider; les règles de calcul et de classement sont dans [Points et classement V1](points-classement-v1.md).
4. **Réseau et hors ligne :** les envois idempotents, reprises et contenus conservés sont décrits dans [Saisie et réseau V1](saisie-et-reseau-v1.md). Les choix sont validés; les paramètres de reprise se vérifient lors de l’implémentation.
5. **Mini-leçon :** son contenu et sa structure restent liés à la référence [Format des mini-leçons V1](format-mini-lecons-v1.md). Le parcours du sprint 3 précise quand la proposer, comment la passer et quand la reproposer.
6. **Accueil et profil public :** la nécessité d’un écran distinct après connexion, les commandes visibles au profil et les champs affichés au classement restent hors du périmètre décidé ici.

## Dépendances et critères de relecture

**Dépendances connues :** cadrage des notions au lancement (terminé; décision du 7 décembre 2026); règles des défis et équivalences des réponses; format des mini-leçons; références de Sprint 3 sur l’authentification, la navigation et le réseau, validées par l’équipe le 17 décembre 2026.

**Critères de relecture :**

- Après connexion, le parcours ouvre la dernière notion consultée si elle existe; sinon il ouvre le catalogue.
- Le catalogue suit la hiérarchie branche → notion → mini-leçon → défi. Le parcours va ensuite de la notion au choix d’un défi, puis à sa mini-leçon, à la réponse, au résultat/explication et au retour au catalogue.
- Les deux méthodes de compte du cahier (e-mail/mot de passe et Google) figurent dans le parcours.
- La mini-leçon associée précède chaque défi et peut être passée; son contenu éditorial suit la référence de format dédiée.
- Les états d’erreur importants sont visibles et ne supposent pas de règles non décidées.
- Les décisions de parcours ont été confirmées par l’équipe le 17 décembre 2026; les détails et reports restants sont suivis comme paramètres d’implémentation.

## Références fonctionnelles issues du sprint 3

Les décisions validées sur les comptes, la navigation et le réseau sont détaillées dans les références suivantes :

- [Authentification et sessions V1](authentification-et-sessions-v1.md)
- [Catalogue et navigation pédagogique V1](catalogue-et-navigation-v1.md)
- [Saisie et réseau V1](saisie-et-reseau-v1.md)
- [Parcours d’écran et scénarios d’acceptation V1](../maquettes/parcours-ecrans-acceptation-v1.md)

## Sources projet

- Cahier des charges Haiko V1.2 (7 décembre 2026) : REQ-001 à REQ-010, REQ-015, REQ-016, VAL-001 et calendrier de cadrage.
- `docs/decisions/cadrage-notions-lancement.md` : notions retenues et périmètre pédagogique.
- [Authentification et sessions V1](authentification-et-sessions-v1.md), [Catalogue et navigation V1](catalogue-et-navigation-v1.md), [Saisie et réseau V1](saisie-et-reseau-v1.md).
- [Parcours d’écran et scénarios d’acceptation V1](../maquettes/parcours-ecrans-acceptation-v1.md).
- `docs/backlog_tech.xlsx` : tâche « Définir le parcours utilisateur », mise à jour pour inclure la mini-leçon avant le défi; tâche distincte « Définir le format des mini-leçons » et ses dépendances/questions.

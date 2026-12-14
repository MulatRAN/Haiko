# Parcours utilisateur — V1 Haiko

**Tâche du backlog :** Définir le parcours utilisateur  
**Références prises en compte :** cahier des charges V1.2 (7 décembre 2026) et backlog technique actualisé  
**Statut du document :** Proposition de travail à relire et valider par l’équipe  
**Périmètre :** première ouverture, création de compte/connexion, découverte du catalogue organisé par branche puis par notion, mini-leçon avant chaque défi, réponse, résultat et explication, retour au catalogue.

## Objectif

Décrire le chemin principal d’un utilisateur depuis le lancement de Haiko jusqu’à la consultation de l’explication d’un défi, puis son retour aux notions. Selon REQ-016 et VAL-001, une courte mini-leçon associée à la notion et au défi est présentée avant chaque défi testé. Le parcours couvre aussi le compte, la question unique, la réponse et la correction. Il ne fixe pas les règles de points, de classement, de mini-leçon, de récupération de compte ou de profil qui restent à décider.

## Parcours principal proposé

| Étape | Écran ou état | Action de l’utilisateur | Réponse de l’application / transition |
|---|---|---|---|
| 1 | Premier lancement | Ouvre l’application | Présente Haiko et propose de créer un compte ou de se connecter. Aucun contenu de compte n’est encore accessible. |
| 2a | Inscription par e-mail | Saisit son adresse e-mail et son mot de passe, puis valide | Signale les champs invalides de façon compréhensible. En cas de réussite, reprend la dernière notion consultée si elle existe; sinon ouvre le catalogue des notions. |
| 2b | Inscription/connexion Google | Choisit Google et suit le parcours du fournisseur | En cas de réussite, reprend la dernière notion consultée si elle existe; sinon ouvre le catalogue. En cas d’annulation ou d’échec, explique la situation et permet de réessayer ou de revenir. |
| 2c | Connexion | Saisit ses identifiants ou choisit Google | En cas de réussite, reprend la dernière notion consultée si elle existe; sinon ouvre le catalogue. En cas d’échec, affiche un message et conserve un moyen de réessayer. |
| 3a | Reprise de la dernière notion | Après connexion, si une notion a déjà été consultée, l’utilisateur arrive sur la vue de cette dernière notion | L’application retrouve la notion mémorisée pour le compte, conformément à REQ-010. Depuis cette vue, l’utilisateur peut consulter les défis associés ou revenir au catalogue. |
| 3b | Premier accès au catalogue | Après connexion, si aucune notion n’a encore été consultée, l’utilisateur arrive au catalogue | Le catalogue affiche les branches, puis les notions disponibles dans la branche choisie. Le choix d’une notion ouvre sa vue. |
| 4 | Vue d’une notion | Choisit un défi disponible | Présente les défis associés à la notion, sans présumer du volume ni d’un ordre de progression. Le choix du défi mène d’abord à sa mini-leçon. |
| 5 | Mini-leçon | Consulte la courte leçon associée à la notion et au défi | Rappelle des éléments utiles pour la question, puis donne accès au défi. Son format, sa longueur, la possibilité de la passer et son affichage lors d’une nouvelle tentative restent à définir. La leçon ne doit pas donner directement la réponse, selon le critère du backlog. |
| 6 | Défi | Lit une question unique et choisit une réponse ou saisit un texte, selon le format | Affiche les choix ou le champ de réponse ainsi qu’une action pour soumettre. Une seule question est présentée par défi. |
| 7 | Réponse soumise | Valide sa réponse | Transmet la réponse pour correction. Si la réponse est vide ou si le service est indisponible, affiche une indication et permet une reprise sans double soumission. |
| 8 | Résultat et explication | Consulte le résultat | Indique si la réponse est correcte ou incorrecte et affiche l’explication détaillée associée au défi. Les points éventuels suivent les règles restant à approuver. |
| 9 | Suite du parcours | Choisit de revenir à la notion | Retourne à la vue de la notion afin de choisir un autre défi ou de parcourir le catalogue. |

## États alternatifs à prendre en compte

- **Compte existant :** l’utilisateur peut passer de l’inscription à la connexion. Après connexion, reprendre la dernière notion consultée si elle existe; sinon ouvrir le catalogue.
- **Annulation/échec Google :** rester dans le contexte d’authentification et permettre une nouvelle tentative.
- **Saisie invalide :** indiquer le champ concerné sans effacer inutilement les autres champs.
- **Absence de réseau ou erreur de service :** expliquer que l’action n’a pas abouti et proposer une reprise sûre. Le comportement exact de reprise et la conservation d’une réponse sont à préciser avec l’architecture.
- **Aucune notion ou aucun défi disponible :** afficher un état vide informatif. Le contenu éditorial de cet état reste à définir.
- **Réponse incorrecte :** montrer tout de même le résultat et l’explication, comme pour une réponse correcte.
- **Nouvelle tentative :** la règle d’affichage de la mini-leçon avant une nouvelle tentative n’est pas décidée; la conserver comme point à arbitrer.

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

## Décisions à obtenir pour validation

1. **Accueil et profil :** confirmer si un écran d’accueil distinct est attendu après connexion, et quelles informations/commandes un profil doit contenir.
2. **Entrée dans un défi :** confirmer si l’utilisateur sélectionne un défi dans une liste ou si l’application en lance un automatiquement depuis la notion.
3. **Suite après explication :** confirmer les actions attendues (retour à la notion, défi suivant, autre notion). Le retour à la notion est la proposition provisoire.
4. **Compte :** préciser vérification d’adresse, récupération de mot de passe, annulation d’inscription et comportement si l’adresse existe déjà.
5. **Points et classement :** définir si le résultat affiche immédiatement les points et un accès au classement; règles de points et d’égalité sont une dépendance distincte.
6. **Profil public :** définir le nom affiché dans le classement et les options de visibilité avant de concevoir cet écran.
7. **Réseau :** préciser les messages et règles de reprise après une perte de connexion pendant la soumission.
8. **Mini-leçon :** coordonner ce parcours avec la tâche distincte du backlog « Définir le format des mini-leçons » : structure, longueur, possibilité de passer, réaffichage lors d’une nouvelle tentative et exemple validé. Le critère actuel exige une leçon courte qui prépare sans révéler directement la réponse.

## Dépendances et critères de relecture

**Dépendances connues :** cadrage des notions au lancement (terminé; décision du 7 décembre 2026); définition des règles des défis (backlog); format des mini-leçons (tâche distincte, À faire); décisions d’authentification et d’hébergement pour les comportements de compte et d’erreur.

**Critères de relecture :**

- Après connexion, le parcours ouvre la dernière notion consultée si elle existe; sinon il ouvre le catalogue.
- Le catalogue suit la hiérarchie branche → notion → mini-leçon → défi. Le parcours va ensuite de la notion au choix d’un défi, puis à sa mini-leçon, à la réponse, au résultat/explication et au retour au catalogue.
- Les deux méthodes de compte du cahier (e-mail/mot de passe et Google) figurent dans le parcours.
- Le défi est accessible depuis sa mini-leçon, conformément à VAL-001; le parcours ne présume pas les choix pédagogiques encore ouverts sur le format de cette leçon.
- Les états d’erreur importants sont visibles et ne supposent pas de règles non décidées.
- L’équipe répond aux décisions ouvertes ci-dessus ou les accepte explicitement comme hors périmètre avant de marquer la tâche terminée.

## Sources projet

- Cahier des charges Haiko V1.2 (7 décembre 2026) : REQ-001 à REQ-010, REQ-015, REQ-016, VAL-001 et calendrier de cadrage.
- `docs/decisions/cadrage-notions-lancement.md` : notions retenues et périmètre pédagogique.
- `docs/backlog_tech.xlsx` : tâche « Définir le parcours utilisateur », mise à jour pour inclure la mini-leçon avant le défi; tâche distincte « Définir le format des mini-leçons » et ses dépendances/questions.

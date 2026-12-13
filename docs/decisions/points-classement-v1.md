# Points et classement — proposition V1

**Tâche du backlog :** Définir le calcul et le départage des points  
**Statut :** Règles V1 validées par le responsable du projet  
**Références :** REQ-008, REQ-009, VAL-002 et règles des défis V1

## Points de base

| Difficulté | Points de base si la réponse est correcte |
|---|---:|
| Facile | 5 |
| Moyenne | 10 |
| Difficile | 15 |

Une réponse incorrecte rapporte 0 point. Après un échec, le défi peut être retenté. Si l’utilisateur finit par réussir, les points ne sont attribués qu’à la première réussite; les autres retentatives, y compris après une réussite, rapportent 0 point. La reprise réseau du même envoi ne crée pas de tentative ni d’attribution supplémentaire.

Décisions du responsable du projet (11 décembre 2026) : la première réussite après un ou plusieurs échecs est pénalisée de **20 % par tentative échouée antérieure**, de façon cumulative, avec un plancher à zéro. La pénalité s’applique au total des points de cette réussite (points de base + bonus de rapidité). Formule : `points de la première réussite = (points de base + bonus de rapidité) × max(0, 1 − 0,20 × nombre d’échecs antérieurs)`. Le bonus de mini-leçon est distinct : il suit sa règle d’achèvement et n’est pas diminué par cette pénalité. Les retentatives après réussite ne rapportent aucun point.

## Bonus

- **Bonus de rapidité validé :** plus une réponse correcte est rapide, plus le bonus est élevé; il est plafonné à 50 % des points de base et décroît jusqu’à 0 au temps cible du défi. Une réponse lente conserve ses points de base; elle n’entraîne pas de pénalité de rapidité. Il ne peut être accordé qu’avec les points de la première réussite; le montant obtenu est réduit par la pénalité de 20 % par échec antérieur.

  Formule linéaire validée : `bonus = 0,5 × points de base × max(0, 1 − temps de réponse / temps cible)`. Chaque défi aura son propre temps cible, à fixer lors de la définition de ce défi.
- **Bonus de mini-leçon validé :** lorsque tous les défis associés à une mini-leçon sont terminés, l’utilisateur reçoit une fois un bonus égal à 20 % de la somme des points de base de ces défis. Un défi est terminé après soumission et affichage du résultat, même si la réponse est incorrecte. Cela correspond à la règle de progression déjà validée.

## Classement

Le classement trie les utilisateurs par total de points, du plus élevé au plus faible. Les utilisateurs à égalité partagent le même rang. Le score total comprend les points de base et les bonus. Une même réponse ou un même achèvement ne peut pas rapporter plusieurs fois des points.

## Paramètre à renseigner pour chaque défi

Le temps cible propre au défi est renseigné lors de la création de son contenu. Les formules du bonus de rapidité et de la pénalité par échec antérieur sont définies; il n’y a plus de décision ouverte sur le calcul de l’attribution à la première réussite.

Le nom et les autres informations visibles dans le classement restent à décider dans la tâche d’hébergement et de données (VAL-002).

## Répartition technique de la correction et des points

Décision du responsable du projet (11 décembre 2026) : l’application reçoit la réponse attendue avec le défi et effectue la correction après la réponse de l’utilisateur. Cette réponse est masquée uniquement dans l’interface avant la soumission; elle n’est pas secrète une fois envoyée au téléphone. Le serveur reste seul responsable du calcul et de l’enregistrement des points. Le responsable a aussi confirmé que le serveur revérifie la réponse brute uniquement pour décider si les points sont dus; la correction et son affichage restent côté application.

Pour empêcher qu’une requête modifiée attribue des points indus, l’application envoie la réponse brute au serveur, qui revérifie sa justesse uniquement pour autoriser l’attribution. Ce contrôle d’intégrité côté serveur ne remplace pas la correction ni son affichage dans l’application. Le serveur ignore tout indicateur de justesse ou montant de points fourni par le client.

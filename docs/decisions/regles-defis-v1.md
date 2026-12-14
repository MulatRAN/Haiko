# Règles des défis — V1

**Statut :** Validé par le responsable du projet; recommandations de contextualisation et de variété ludique ajoutées le 14 décembre 2026

## Création d’un défi

Chaque défi contient : un identifiant, une notion, une mini-leçon associée, une question unique, un format de réponse, une réponse attendue et une explication. Il n’y a pas d’étape obligatoire de relecture à la création.

**Contextualisation :** choisir pour chaque défi le cadre qui éclaire le mieux la notion. Une situation familière (achats, déplacements, sport ou activités scolaires) convient souvent aux pourcentages et aux suites simples. Pour les notions avancées, un contexte scientifique ou technique (mouvement, température, croissance biologique, mesure ou énergie) peut être plus naturel. Un exercice abstrait reste acceptable si le contexte ajouterait des détails artificiels. Dans tous les cas, les nombres, les unités et les hypothèses doivent rester cohérents et le scénario compréhensible pour l’élève.

**Approche ludique et variété :** rendre les défis plaisants et stimulants avec un ton vivant, des choix concrets, des petites missions ou des situations à résoudre. Varier les façons d’interroger la notion (calculer, comparer, prédire, choisir une démarche ou repérer une erreur) au lieu de répéter le même exercice en changeant seulement les nombres. Le jeu et le décor doivent soutenir le raisonnement, rester compréhensibles et adaptés aux élèves, sans introduire d’informations inutiles ni rendre la réponse ambiguë.

La mini-leçon précède la question. Elle peut être passée. Son format et sa progression sont définis dans [format-mini-lecons-v1.md](format-mini-lecons-v1.md).

## Réponses et correction

- **Choix multiple :** trois choix, une seule bonne réponse. L’ordre peut varier et l’utilisateur peut modifier son choix avant l’envoi.
- **Saisie de texte :** réponse vide refusée. Les formes acceptées et refusées sont indiquées pour chaque défi. Les espaces en début/fin sont ignorés; virgule et point décimal sont acceptés; les fractions de même valeur et les zéros finaux sont équivalents. Les variantes algébriques doivent être listées explicitement. L’unité et la précision requises sont indiquées par défi.
- Après l’envoi, l’application indique si la réponse est correcte et affiche une explication concise qui permet de comprendre le résultat. La correction n’est pas révélée avant l’envoi.
- Après une réponse incorrecte, l’utilisateur peut retenter le défi.
- Après une réponse correcte, l’utilisateur peut refaire le défi, mais cette réussite et ses retentatives ultérieures ne donnent pas de nouveaux points.
- Si l’utilisateur finit par réussir après un ou plusieurs échecs, les points ne sont attribués qu’à cette première réussite. Ses points de base et son bonus de rapidité sont diminués de 20 % par échec antérieur, de façon cumulative, avec un plancher à zéro. Le bonus de mini-leçon suit sa règle distincte et n’est pas réduit par cette pénalité.
- Chaque envoi constitue une tentative distincte. Une reprise réseau du même envoi retourne son résultat existant et ne crée pas une nouvelle tentative.

Les listes de réponses par défi sont suivies dans [equivalences-reponses-v1.md](equivalences-reponses-v1.md).

## Points

Les points suivent [points-classement-v1.md](points-classement-v1.md) : une tentative incorrecte donne 0 point; une seule attribution est possible, à la première réussite; les points de cette réussite sont pénalisés selon le nombre d’échecs antérieurs, selon une formule encore à décider. Les points de base et bonus de rapidité restent soumis aux règles du défi, plus le bonus de mini-leçon lorsque tous ses défis sont terminés.

**Mise à jour validée par le responsable du projet le 11 décembre 2026 :** les tentatives sont permises après un échec et après une réussite; les points ne sont attribués qu’à la première réussite et sont diminués de 20 % par échec antérieur, de façon cumulative, avec un plancher à zéro.

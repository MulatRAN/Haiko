# Équivalences des réponses libres — V1

**Tâche du backlog :** Définir les équivalences de réponses  
**Statut :** Règles générales validées; équivalences des 22 défis texte du lot initial complétées et validées le 15/12/2026
**Références :** REQ-007 du cahier des charges V1.2 et règles des défis V1

## Règles communes

- Ignorer les espaces au début et à la fin.
- Accepter la virgule ou le point comme séparateur décimal.
- Accepter une fraction si elle a exactement la même valeur que la réponse attendue.
- Ignorer les zéros finaux après la virgule.
- Respecter l’unité et la précision indiquées dans chaque défi.
- Pour les expressions algébriques, accepter uniquement les formes explicitement listées pour le défi. Aucune équivalence algébrique générale n’est supposée.

## Exemple

**Question :** Calculer `3/4 + 1/4`.  
**Réponse attendue :** `1`.

- **Acceptées :** `1`, `1,0`, `1.0`, `2/2`.
- **Refusées :** `1/2`, `0,75`, réponse vide.

## Lot pilote

Les 47 défis à réponse texte du lot pilote précisent leurs formes acceptées et des exemples plausibles de réponses refusées. La saisie vide reste interdite. Les unités et précisions sont renseignées lorsqu’elles s’appliquent. Ces listes figurent avec chaque défi dans l’onglet « Défis » du [classeur de contenus pilote](../contenues/Classeur_contenus_pilote.xlsx). La validation du 15 décembre concerne le premier lot. Les 25 nouvelles réponses numériques restent en relecture.

Pour tout nouveau défi texte, conserver les règles communes ci-dessus et renseigner les mêmes champs dans son classeur de contenu.

## Source

- `docs/decisions/regles-defis-v1.md` : règles approuvées de saisie, unités, arrondis et formes algébriques.
- `docs/backlog_tech.xlsx` : tâche « Définir les équivalences de réponses ».

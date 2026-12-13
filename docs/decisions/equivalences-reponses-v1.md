# Équivalences des réponses libres — V1

**Tâche du backlog :** Définir les équivalences de réponses  
**Statut :** Règles générales validées; listes par défi à compléter avec les contenus  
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

## Liste à renseigner pour chaque défi texte

| ID du défi | Réponse attendue et unité | Acceptées | Refusées |
|---|---|---|---|
| À attribuer | À renseigner | Lister les formes valides selon les règles ci-dessus | Donner au moins un exemple plausible mais incorrect et une réponse vide si applicable |

Les règles communes sont établies. Le critère du backlog demandant une liste d’exemples acceptés et refusés pour **chaque** défi texte sera atteint lorsque les défis de contenu seront définis et que ces listes auront été complétées et validées par l’équipe pédagogique.

## Source

- `docs/decisions/regles-defis-v1.md` : règles approuvées de saisie, unités, arrondis et formes algébriques.
- `docs/backlog_tech.xlsx` : tâche « Définir les équivalences de réponses ».

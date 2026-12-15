---
applyTo: "src/**/*.{ts,tsx,css}"
---

# Règles d’interface mobile Haiko

- Lire `docs/maquettes/accessibilite-visuelle-v1.md` avant de modifier une interface. Cette fiche est marquée « proposition, à valider » : appliquer ses critères comme référence documentée, mais signaler les arbitrages encore ouverts au lieu de les présenter comme décisions d’équipe.
- Cibler Android/API 26+ et les tailles portrait de référence : 360 × 640 dp, 360 × 780 dp et 412 × 915 dp. Le contenu doit rester lisible à la taille de texte maximale et sur les petits écrans.
- Contraste visé : 4,5:1 pour le texte courant, 3:1 pour le grand texte et les éléments porteurs d’information. Ne jamais distinguer un état uniquement par sa couleur; ajouter un libellé ou une icône.
- Garder `allowFontScaling` actif. La proposition prévoit un corps de 16 sp, un secondaire de 13 sp, un minimum de 12 sp et des réglages 100 %, 130 %, 160 % et 200 %, plafonnés à 200 % au total.
- Laisser le contenu défiler verticalement; éviter le défilement horizontal, le texte tronqué et les hauteurs fixes pour les contrôles. Préférer `minHeight`; viser au moins 48 × 48 dp pour les cibles tactiles. Garder l’action principale accessible pendant le défilement.
- Centraliser les couleurs de l’interface dans `src/constants/theme.ts` ou le thème déjà utilisé, plutôt que de disperser des valeurs dans les écrans.
- Vérifier les écrans touchés avec les tailles et grossissements ci-dessus; signaler les vérifications appareil/lecteur d’écran qui n’ont pas pu être effectuées.

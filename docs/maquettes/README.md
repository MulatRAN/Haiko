# Maquettes Haiko

Ce dossier contient la référence visuelle des écrans Haiko et les documents qui permettent de l'utiliser pour l'implémentation mobile.

## Référence principale

La référence visuelle canonique est [haiko-maquettes.html](./haiko-maquettes.html).

Le fichier est volontairement autonome : il embarque ses styles, ses SVG et sa police afin de pouvoir être ouvert ou partagé sans dépendance externe. Il regroupe les écrans en thème clair, leurs variantes d'accessibilité et leurs équivalents en mode nuit.

## Comment l'utiliser pour une implémentation

1. Consulter [manifest.md](./manifest.md) pour trouver l'écran, son identifiant et ses variantes.
2. Rechercher le `data-name` de l'écran dans `haiko-maquettes.html`.
3. Utiliser le document [parcours-ecrans-acceptation-v1.md](./parcours-ecrans-acceptation-v1.md) pour les comportements, transitions, états réseau et règles de progression.
4. Utiliser [accessibilite-visuelle-v1.md](./accessibilite-visuelle-v1.md) pour les tailles d'écran, le texte agrandi, les cibles tactiles, le contraste et TalkBack.

La maquette décrit l'intention visuelle. Elle ne doit pas être copiée telle quelle dans l'application React Native : les styles inline, les SVG de démonstration et le JavaScript de présentation servent uniquement à rendre la planche consultable.

## Règle de priorité

En cas de divergence :

1. les décisions fonctionnelles et scénarios d'acceptation définissent le comportement ;
2. les règles d'accessibilité définissent les contraintes minimales ;
3. `haiko-maquettes.html` définit le rendu visuel et la hiérarchie de l'interface ;
4. le `manifest.md` sert d'index et de lien entre ces références.

Si une implémentation nécessite un choix absent de ces documents, le signaler avant de créer un nouveau comportement ou un nouvel écran.

## Organisation de la maquette

| Groupe | Écrans |
|---|---|
| Identité | `00` |
| Authentification et accueil | `01` à `05` |
| Parcours pédagogique | `06` à `10` |
| Classement et réseau | `11` à `12` |
| Accessibilité | `13` à `16` |
| Leçon pas à pas | `17` à `21` |
| Mode nuit | `N00` à `N21` |

Les écrans `14`, `15`, `16`, `N14` et `N15` sont créés par le script présent à la fin du HTML à partir d'autres écrans. Ils restent des références visuelles à part entière, mais ne possèdent pas de bloc source indépendant dans le fichier.


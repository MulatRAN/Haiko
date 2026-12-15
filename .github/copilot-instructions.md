# Consignes pour l’agent VS Code

## Comprendre le dépôt avant d’agir

- Commencer par `AGENTS.md`, `README.md`, puis les décisions pertinentes dans `docs/`. L’architecture consolidée du 11 décembre 2026 et les décisions V1 les plus récentes priment sur les anciennes maquettes et fiches de revue.
- Vérifier le statut des documents : `docs/decisions/parcours-utilisateur-v1.md` est une proposition à valider; `docs/maquettes/accessibilite-visuelle-v1.md` est explicitement une proposition. Ne pas présenter ces points comme des décisions approuvées.
- En cas de divergence, suivre les règles consolidées de `docs/architecture/architecture-haiko-v1.md` et les décisions correspondantes. Par exemple, les médias R2 sont privés et les retentatives sont permises; des documents antérieurs peuvent encore décrire l’ancien comportement.
- Le dépôt contient actuellement le squelette Expo de démarrage. `src/app/` contient les routes Expo Router; `src/components/`, `src/hooks/` et `src/constants/` contiennent les éléments partagés. Examiner l’arborescence et les usages avant d’ajouter ou de déplacer des fichiers.
- L’architecture Supabase, Edge Function, PostgreSQL et Cloudflare R2 est la cible documentée, pas la preuve que ces services ou dossiers sont déjà implémentés. Ne pas inventer une API, un schéma ou une convention absente du code et des décisions.

## Technologies et commandes disponibles

- Application React Native/Expo avec Expo Router et TypeScript strict (`expo` 58, `react-native` 0.88); Android est la plateforme prioritaire. Le dépôt utilise `package-lock.json`, pas Bun.
- Installer les dépendances selon le `README.md` : `npm install`. Pour une dépendance Expo, utiliser `npx expo install <package>` et vérifier les docs Expo versionnées correspondant au major de `package.json` (`https://docs.expo.dev/versions/v58.0.0/`). Pour les autres corrections documentaires, consulter `https://docs.expo.dev/llms.txt` et les pages liées.
- Démarrer : `npx expo start` ou `npm start`. Raccourcis existants : `npm run android`, `npm run ios`, `npm run web`.
- Lint : `npm run lint` (`expo lint`). Vérification TypeScript : `npx tsc --noEmit`.
- Aucun script de test, formateur ou build local n’est défini dans `package.json`. Ne prétendre ni qu’ils existent ni les ajouter sans besoin. Si des tests existent ou sont ajoutés dans le cadre de la tâche, exécuter les tests ciblés avec l’outil déjà présent.
- Les consignes `AGENTS.md` documentent les builds et livraisons EAS avec `npx eas-cli@latest build`, `npx eas-cli@latest submit` et `npx eas-cli@latest update`; vérifier la configuration et le profil requis avant de lancer une commande. Aucun `eas.json` n’est présent actuellement.

## Architecture et règles produit à respecter

- Ajouter les écrans comme routes dans `src/app/`; garder composants, hooks et utilitaires hors de ce dossier. Réutiliser les composants et le thème existants (`src/components/`, `src/hooks/`, `src/constants/theme.ts`) lorsqu’ils conviennent. Respecter l’alias TypeScript `@/*` vers `src/*`.
- Concevoir d’abord pour mobile et Android 8 (API 26) ou ultérieur; préserver la compatibilité des autres plateformes déjà configurées lorsqu’une modification les touche.
- Chaque défi contient une question, un format, une réponse attendue et une explication; un QCM a trois choix et une seule bonne réponse. Pour les réponses texte, respecter les formes prévues par défi : espaces périphériques ignorés, virgule ou point décimal, fractions de même valeur et zéros finaux; unité, précision et variantes algébriques sont définies par défi. Ne pas supposer une équivalence algébrique générale. Référence : `docs/decisions/regles-defis-v1.md` et `docs/decisions/equivalences-reponses-v1.md`.
- Une mini-leçon associée précède le défi. Elle comprend titre, rappel et piste de démarche en 30 à 60 mots (hors titre et formules), sans révéler la réponse. Respecter REQ-016; la possibilité de passer la leçon ne justifie pas de supprimer son affichage préalable.
- Les points sont attribués côté serveur : seule la première réussite peut rapporter des points; une pénalité cumulative de 20 % par échec antérieur s’applique aux points de base et au bonus de rapidité, avec plancher à zéro. Les retentatives après réussite ne rapportent rien. Le bonus de mini-leçon est distinct et unique. Référence : `docs/decisions/points-classement-v1.md`.
- Le parcours de connexion, catalogue, notion, mini-leçon, défi, résultat et retour est décrit dans les documents produit; vérifier le statut de chaque choix avant de figer un comportement.

## Ajouter une fonctionnalité ou corriger un bug

1. Vérifier `git status --short`, lire les fichiers concernés et retrouver la règle produit ou l’architecture correspondante avant de modifier.
2. Identifier si le changement touche une route, un composant partagé, un hook ou le thème; suivre les conventions et la structure déjà présentes.
3. Implémenter le plus petit changement cohérent. Pour un bug, couvrir le scénario fautif et ses cas limites par un test ciblé si un environnement de test existe.
4. Si une règle de produit, de sécurité ou d’architecture nécessaire manque ou se contredit, ne pas en inventer une : demander une décision ou exposer clairement l’hypothèse avant de l’implémenter.
5. Ne pas lancer `npm run reset-project` : le script peut déplacer ou supprimer `src/` et `scripts/`.

## Sécurité et données

- Ne jamais embarquer de clé Supabase secrète/privilégiée, secret R2 ou secret de service dans l’application. Utiliser uniquement la clé publique prévue côté client; conserver les jetons de session dans un stockage sécurisé adapté à Android.
- Appliquer RLS à toute table exposée et vérifier les accès autorisés et refusés pour les utilisateurs authentifiés et non authentifiés. Retourner uniquement les champs nécessaires; ne pas inclure les réponses des autres défis dans le catalogue.
- La correction affichée est locale après soumission. Pour attribuer les points, le client transmet la réponse brute, jamais un booléen `correct` ni un score faisant autorité; le serveur vérifie le JWT, détermine l’utilisateur depuis le jeton et enregistre tentative et points de façon transactionnelle et idempotente.
- Garder R2 privé. Le Worker doit vérifier le JWT et l’autorisation du média avant lecture; il ne doit ni lister, ni écrire, ni supprimer des objets. Sur une route protégée, ne jamais servir une réponse mise en cache avant la vérification d’accès.
- Le classement ne révèle que le pseudonyme public et, éventuellement, l’avatar des utilisateurs ayant plus de zéro point. Ne jamais exposer e-mail, identifiant Auth, progression privée ou détails de tentative.
- Ne pas ajouter de suivi d’activité : il est hors périmètre V1. Ne pas modifier les règles de conservation ou de suppression sans tâche et décision explicites.

## Git, fichiers sensibles et périmètre

- Aucune convention de branche, de commit ou de message Git n’est documentée : n’en inventer aucune. Ne pas créer de commit sans demande explicite.
- Préserver les changements déjà présents; ne jamais réinitialiser ou écraser des modifications de l’utilisateur. Vérifier le diff final.
- Ne pas modifier les dépendances, `app.json`, `tsconfig.json`, les documents existants ou les fichiers de plateforme générés sans nécessité directe à la tâche.
- Les dossiers `ios/` et `android/` sont générés et ignorés par Git; ne pas les créer ni les modifier à la main. Configurer un comportement natif via `app.json` ou un config plugin lorsqu’une tâche le demande.
- Ne jamais ajouter de secret, fichier `.env` local, clé ou matériel de signature au dépôt. Respecter les exclusions de `.gitignore` (`.expo/`, `dist/`, `web-build/`, fichiers locaux et artefacts natifs).

## Vérification et réponse finale

- Exécuter `npm run lint` et `npx tsc --noEmit` après les changements de code; lancer aussi les tests ciblés disponibles. Pour un changement de documentation uniquement, vérifier le diff et l’absence de modifications hors périmètre; signaler si l’environnement ne permet pas une commande demandée.
- Relire `git diff --check` et `git status --short`; confirmer que seuls les fichiers requis ont changé.
- Dans la réponse, résumer brièvement le résultat, lister les fichiers modifiés et indiquer les commandes réellement exécutées avec leur résultat. Mentionner explicitement les validations impossibles ou échouées; ne pas les présenter comme réussies.

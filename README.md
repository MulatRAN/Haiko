# Haiko

## Liens de travail

- [Tableau Trello de Haiko](https://trello.com/b/AlLYcSJI/haiko) pour consulter les tâches et suivre leur avancement.
- [Classeur Google Sheets de Haiko](https://docs.google.com/spreadsheets/d/16nETCYpmLvjgsmA5kUd3N7zoH6-fqwXaLC1yWCJ88aA/edit?gid=1534684771#gid=1534684771) pour ouvrir directement l’onglet partagé.

## Application mobile

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

### Configuration locale Supabase

Copiez `.env.example` vers `.env.local`, puis renseignez l'URL du projet et sa clé
publique `anon` depuis le dashboard Supabase :

```bash
cp .env.example .env.local
```

Ne jamais ajouter la clé `service_role` dans une variable `EXPO_PUBLIC_*` : elle
serait visible dans le bundle de l'application. `.env.local` est ignoré par Git.

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **src/app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Configuration Supabase avec `npx`

Le dépôt contient déjà une configuration locale dans `supabase/config.toml`. Si le dossier `supabase/` existe déjà dans le dépôt, **ne pas lancer `npx supabase init`** : cette commande est destinée à créer une configuration initiale, pas à relier un dépôt déjà configuré.

Lancez `npx supabase init` uniquement lorsqu'il s'agit d'un nouveau dépôt qui ne contient pas encore `supabase/config.toml`, ou après la suppression volontaire de cette configuration :

```bash
npx supabase init
```

Cette commande crée le dossier `supabase/` et sa configuration. Ne pas utiliser `--force` sur une configuration existante : cette option remplace la configuration actuelle.

### Connecter le dépôt au projet hébergé

1. Authentifiez-vous auprès de Supabase. La commande ouvre le navigateur pour obtenir un jeton d'accès :

   ```bash
   npx supabase login
   ```

2. Listez les projets auxquels votre compte peut accéder et repérez le `Reference ID` du projet hébergé :

   ```bash
   npx supabase projects list
   ```

   Le `Reference ID` est aussi visible dans l'URL du projet sur le dashboard Supabase :
   `https://supabase.com/dashboard/project/<PROJECT_REF>`.

3. Depuis la racine du dépôt, liez la CLI au projet distant :

   ```bash
   npx supabase link --project-ref <PROJECT_REF>
   ```

   La commande demande le mot de passe de la base PostgreSQL du projet. Ce mot de passe est distinct du jeton d'accès Supabase et ne doit pas être ajouté au dépôt.

La liaison est enregistrée localement dans `supabase/.temp/`, qui est ignoré par Git. Pour vérifier le compte connecté, utilisez `npx supabase whoami`. Pour supprimer la liaison locale, utilisez `npx supabase unlink`.

Cette liaison concerne la CLI Supabase : elle permet notamment de gérer les migrations et les autres ressources du projet hébergé. Elle ne fournit pas automatiquement les identifiants nécessaires au client Supabase de l'application.

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **example** directory and create a blank **src/app** directory where you can start developing.

### Other setup steps

- To set up ESLint for linting, run `npx expo lint`, or follow our guide on ["Using ESLint and Prettier"](https://docs.expo.dev/guides/using-eslint/)
- If you'd like to set up unit testing, follow our guide on ["Unit Testing with Jest"](https://docs.expo.dev/develop/unit-testing/)
- Learn more about the TypeScript setup in this template in our guide on ["Using TypeScript"](https://docs.expo.dev/guides/typescript/)

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.

# Suivi Tâche 3 — Authentification e-mail et restauration de session

**Responsable :** à renseigner
**Estimation :** à renseigner
**Statut :** à revalider sur la version courante

## 1. Préparation et prérequis (Dépendance Tâche 2)
- [X] Accès au projet Supabase de développement récupérés (URL + clé publique)
- [X] Règles de validation lues dans `decisions/authentification-et-sessions-v1.md`
- [X] Stockage sécurisé configuré sur l'application mobile
- [X] Lien de retour (*deep link*) configuré pour la réinitialisation de mot de passe

## 2. Développement
- [X] Écran d'inscription (`Sign Up`) avec validation locale des champs
- [X] Accès immédiat au catalogue après inscription (sans confirmation e-mail)
- [X] Écran de connexion (`Login`) fonctionnel
- [X] Affichage des messages d'erreur clairs (champ invalide, mauvais mot de passe, réseau)
- [X] Logique de restauration automatique de la session au redémarrage de l'application
- [x] Bouton de déconnexion (`Logout`) fonctionnel

## 3. Vérifications techniques (fin de Tâche 2) et tests Android
- [X] Compte de test créé depuis l'application : adresse non conservée dans le dépôt
- [X] Test fermeture complète de l'app -> réouverture : session restaurée OK
- [X] Test déconnexion -> redirection vers écran de connexion OK
- [ ] Test lien de récupération de mot de passe vers l'application à rejouer sur la version courante
- [x] **Appareil utilisé pour les tests :** [itel S18 Pro (via Expo Go) + developpement sur Asus]

## Mise à jour du 2 janvier 2027

La recette doit être rejouée sur la cible Supabase de production volontairement utilisée par l’équipe. Le compte de test, le lien de récupération, la session révoquée et la restauration après fermeture seront validés dans la matrice T8; ce suivi ne constitue pas une preuve indépendante.

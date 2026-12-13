# Hébergement V1

**Décision validée le 07/12/2026 : Supabase et Cloudflare R2.** Région Supabase choisie par le responsable le 11/12/2026 : **South Asia (Mumbai), `ap-south-1`**, pour rapprocher la base des utilisateurs principalement situés à Madagascar. Ce choix concerne la région du projet Supabase; l’emplacement de R2 est distinct.

## Répartition

- **Supabase** : authentification, profils, défis, tentatives, points et données nécessaires au classement.
- **Cloudflare R2** : images et vidéos pédagogiques. La base Supabase conserve leurs références et métadonnées, pas les fichiers eux-mêmes.

## Coûts et limites à surveiller

- **Supabase Free** convient au prototypage : 500 Mo de base, 5 Go de transfert sortant et 50 000 utilisateurs actifs mensuels. Un projet peu actif peut être mis en pause après 7 jours; les sauvegardes automatiques ne sont pas incluses. Évaluer une offre payante avant la mise en production.
- **R2 Standard** inclut chaque mois 10 Go-stockage, 1 million d’opérations d’écriture et 10 millions de lectures; le transfert sortant est gratuit. Au-delà, le stockage coûte 0,015 $/Go-mois, les écritures 4,50 $/million et les lectures 0,36 $/million.
- Suivre le volume de stockage et les opérations de lecture, notamment pour les vidéos.

## À préciser avant mise en production

- **Conservation validée le 11/12/2026 :** conserver indéfiniment les données tant que l’utilisateur n’a pas demandé la suppression de son compte. L’inactivité ne supprime pas le compte ni ses données; l’utilisateur peut revenir plus tard et retrouver sa progression. Après confirmation d’une suppression, garder le compte et ses données pendant 30 jours; durant ce délai, l’utilisateur peut se reconnecter, annuler la suppression et continuer à utiliser l’application avec ses données. À l’échéance, supprimer définitivement ses données de la base active. Les copies de sauvegarde peuvent les conserver jusqu’à leur expiration normale selon la stratégie et le forfait choisis. Toute restauration doit réappliquer les suppressions arrivées à échéance.
- **Sauvegardes reportées pour la phase de test** (décision du responsable le 11/12/2026). Avant production, choisir et tester une stratégie de sauvegarde/restauration Supabase. Les sauvegardes de la base ne contiennent pas les objets médias conservés séparément dans R2; prévoir la conservation d’une copie source et/ou une protection propre à R2.
- La région Supabase est fixée à Mumbai. L’emplacement R2 reste distinct et R2 ne garantit pas une région précise avec ses indications de localisation.

Références : [offres Supabase](https://supabase.com/docs/guides/platform/billing-on-supabase), [sauvegardes et restauration Supabase](https://supabase.com/docs/guides/platform/backups), [pause des projets gratuits](https://supabase.com/docs/guides/platform/free-project-pausing), [tarifs R2](https://developers.cloudflare.com/r2/pricing/), [localisation R2](https://developers.cloudflare.com/r2/reference/data-location/).

## Mise à jour décidée le 11/12/2026

Les médias ne sont pas ouverts au public. Le bucket R2 doit rester privé; seuls les utilisateurs authentifiés de l’application Haiko peuvent lire les médias. Cette décision remplace toute mention précédente d’accès public.

L’architecture recommande un Cloudflare Worker comme passerelle : il vérifie le jeton utilisateur Supabase puis lit l’objet dans R2. Le Worker, ses contrôles et ses règles de cache/débit restent à définir lors de l’implémentation. La base conserve une clé d’objet et ses métadonnées, pas une URL publique.

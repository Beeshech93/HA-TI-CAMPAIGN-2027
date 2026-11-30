# HAÏTI CAMPAIGN 2027

Plateforme web de gestion opérationnelle de campagne et de communication officielle, conçue pour des équipes en Haïti, avec une interface française et une future localisation en kreyòl.

## État actuel

Cette branche initialise la fondation Next.js et une première maquette du Social Media Center. Les données affichées sont des exemples d'interface, pas des données réelles.

## Stack

- Next.js 15 + React 19 + TypeScript
- Tailwind CSS
- lucide-react
- Prévu : Supabase Auth, PostgreSQL, Row Level Security et Storage
- Prévu : PWA/offline-first et connecteurs sociaux autorisés

## Démarrage local

```bash
npm install
npm run dev
```

Ouvrir http://localhost:3000.

## Vérifications

```bash
npm run typecheck
npm run build
```

## Routes initiales

- `/` : accueil et navigation des modules
- `/dashboard/social` : aperçu Social Media Center

## Sécurité et limites

- Les comptes sociaux ne sont pas encore connectés.
- La publication automatique n'est pas activée.
- Les contenus nécessiteront une approbation humaine avant publication.
- Les intégrations seront implémentées uniquement via les API et autorisations officielles des plateformes.
- Les identifiants OAuth et clés de service devront rester côté serveur, chiffrés et isolés par campagne.
- Les statistiques doivent rester agrégées ; aucun profilage individuel d'opinions politiques ou ciblage politique personnalisé n'est prévu.

## Prochaine étape

Configurer Supabase, l'authentification et le modèle multi-campagne avec des politiques RLS testées avant de connecter les comptes sociaux.

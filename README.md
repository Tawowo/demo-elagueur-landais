# Démo — Landais Cordiste & Élagueur

Site vitrine de démonstration pour un élagueur-cordiste à La Flèche (72).
Stack : **Next.js 14 (App Router) · TypeScript · Tailwind CSS · Framer Motion**.

## Lancer en local

```bash
npm install
npm run dev
# → http://localhost:3000
```

## Photos Unsplash

Toutes les images sont centralisées dans **`lib/data.ts`** (objet `IMAGES`).
Les URLs actuelles sont des photos nature/forêt fiables du CDN Unsplash ;
chaque entrée porte en commentaire la **recherche Unsplash exacte** pour la
remplacer par une photo encore plus "métier" (cordiste en grimpe, broyeur,
tronçonneuse) :

1. Ouvrir unsplash.com et lancer la recherche indiquée en commentaire
   (ex. `arborist tree climbing rope professional` pour le hero).
2. Ouvrir la photo → clic droit → copier l'adresse de l'image
   (`https://images.unsplash.com/photo-…`).
3. Coller l'ID dans `lib/data.ts`. Rien d'autre à toucher : toutes les
   sections consomment cet objet.

## Formulaire de devis

Le formulaire est en mode démo (état de succès simulé, aucun envoi réel).
Pour la version production : brancher une route API Next.js + Resend,
ou un service type Formspree, dans `components/Contact.tsx` (`handleSubmit`).

## Déploiement GitHub + Vercel

```bash
# 1. Repo GitHub (nécessite gh CLI authentifié)
git init && git add -A && git commit -m "Demo Landais Cordiste & Élagueur"
gh repo create demo-elagueur-landais --public --source=. --push

# 2. Vercel (nécessite vercel CLI authentifié : npm i -g vercel)
vercel --prod
# → l'URL finale s'affiche en sortie (ex. https://demo-elagueur-landais.vercel.app)
```

Ou via l'interface : vercel.com → *Add New Project* → importer le repo →
framework détecté automatiquement (Next.js) → *Deploy*.

## Avant la mise en ligne réelle (pas la démo)

- Remplacer les **témoignages fictifs** par de vrais avis clients
  (obligation légale : la DGCCRF sanctionne les faux avis sur un site
  commercial en production — OK pour une démo interne, pas pour le site final).
- Vérifier les mentions certifications/assurance avec le client (CS arbo, RC Pro).
- Ajouter de vraies photos de ses chantiers (bien plus vendeur qu'Unsplash).
- Créer la page Mentions légales (SIRET, hébergeur, RGPD pour le formulaire).

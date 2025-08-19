# Générateur de Timecode Professionnel

Un générateur de timecode moderne et élégant développé avec Next.js 15, React 19 et TypeScript.

## Fonctionnalités

- ⏱️ **Génération de timecode précis** - Formats HH:MM:SS et HH:MM:SS:FF
- 🎬 **Support multi-framerate** - 24, 25, 30, 50, 60 fps
- ⏰ **Temps de départ personnalisable** - Définissez votre point de départ
- 🌓 **Mode sombre/clair** - Interface adaptative avec basculement automatique
- 📱 **Design responsive** - Optimisé pour desktop et mobile
- ⚡ **Performance optimale** - Mise à jour en temps réel toutes les 10ms

## Technologies

- **Next.js 15** - Framework React avec App Router
- **React 19** - Bibliothèque UI moderne
- **TypeScript** - Typage statique pour plus de robustesse
- **Tailwind CSS** - Styling utilitaire moderne
- **Shadcn/UI** - Composants UI élégants et accessibles
- **next-themes** - Gestion des thèmes sombre/clair

## Installation et développement

```bash
# Installation des dépendances
npm install
# ou
pnpm install

# Lancement en mode développement
npm run dev
# ou
pnpm dev
```

Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur.

## Déploiement

### Render

1. Connectez votre repository GitHub à Render
2. Configurez les paramètres de build :
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm start`
   - **Node Version**: 18+

### Autres plateformes

Le projet est compatible avec :
- Vercel
- Netlify
- Railway
- DigitalOcean App Platform

## Scripts disponibles

- `npm run dev` - Lancement en mode développement
- `npm run build` - Build de production
- `npm run start` - Lancement du serveur de production
- `npm run lint` - Vérification du code

## Structure du projet

```
src/
├── app/                 # Pages et layout (App Router)
├── components/          # Composants réutilisables
│   ├── ui/             # Composants UI de base
│   ├── theme-provider.tsx
│   └── theme-toggle.tsx
├── lib/                # Utilitaires
└── styles/             # Styles globaux
```

## License

MIT - Libre d'utilisation pour projets personnels et commerciaux.

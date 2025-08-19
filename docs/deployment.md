# 🚀 Guide de Déploiement Complet

Ce guide vous accompagne dans le déploiement de votre Générateur de Timecode sur différentes plateformes.

## 📋 Prérequis

- ✅ Code source du projet
- ✅ Repository Git (GitHub, GitLab, etc.)
- ✅ Node.js 18+ installé localement
- ✅ Compte sur la plateforme de déploiement

## 🎯 Render (Recommandé)

### Configuration Automatique

Le projet inclut un fichier `render.yaml` pour un déploiement automatisé :

```yaml
services:
  - type: web
    name: timecode-generator
    env: node
    buildCommand: npm install && npm run build
    startCommand: npm start
    envVars:
      - key: NODE_VERSION
        value: 18
      - key: NPM_CONFIG_PRODUCTION
        value: false
```

### Étapes de Déploiement

1. **Préparer le Repository**
   ```bash
   git add .
   git commit -m "Prêt pour déploiement"
   git push origin main
   ```

2. **Créer le Service sur Render**
   - Allez sur [render.com](https://render.com)
   - Cliquez sur "New +" → "Web Service"
   - Connectez votre repository GitHub/GitLab

3. **Configuration Automatique**
   - Render détectera automatiquement le `render.yaml`
   - Les paramètres seront pré-configurés
   - Cliquez sur "Create Web Service"

4. **Variables d'Environnement** (Optionnel)
   ```
   NODE_ENV=production
   NEXT_TELEMETRY_DISABLED=1
   ```

### Configuration Manuelle

Si vous préférez configurer manuellement :

```bash
# Build Command
npm install && npm run build

# Start Command  
npm start

# Environment Variables
NODE_VERSION=18
NPM_CONFIG_PRODUCTION=false
```

## ☁️ Vercel

### Déploiement en Une Commande

```bash
npx vercel --prod
```

### Configuration via Interface

1. **Importer le Projet**
   - Visitez [vercel.com](https://vercel.com)
   - Cliquez "New Project"
   - Importez depuis GitHub

2. **Configuration Automatique**
   - Vercel détecte automatiquement Next.js
   - Framework Preset : `Next.js`
   - Build Command : `npm run build`
   - Output Directory : `.next`

3. **Variables d'Environnement**
   ```
   NEXT_TELEMETRY_DISABLED=1
   ```

### Fichier de Configuration (vercel.json)

```json
{
  "version": 2,
  "name": "timecode-generator",
  "builds": [
    {
      "src": "package.json",
      "use": "@vercel/next"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "/"
    }
  ]
}
```

## 🌊 Netlify

### Déploiement Git

1. **Configuration du Site**
   ```bash
   # Build Command
   npm run build && npm run export
   
   # Publish Directory
   out
   ```

2. **Fichier netlify.toml**
   ```toml
   [build]
     command = "npm run build"
     publish = ".next"
   
   [build.environment]
     NODE_VERSION = "18"
   
   [[redirects]]
     from = "/*"
     to = "/index.html"
     status = 200
   ```

### Configuration Next.js pour Netlify

Modifiez `next.config.mjs` :

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true
  }
}

export default nextConfig
```

## 🚂 Railway

### Déploiement

1. **Connecter le Repository**
   - Allez sur [railway.app](https://railway.app)
   - "New Project" → "Deploy from GitHub repo"

2. **Configuration Automatique**
   - Railway détecte automatiquement Node.js
   - Build Command : `npm install && npm run build`
   - Start Command : `npm start`

3. **Variables d'Environnement**
   ```
   NODE_ENV=production
   PORT=3000
   ```

## 🌊 DigitalOcean App Platform

### Configuration

```yaml
name: timecode-generator
services:
- name: web
  source_dir: /
  github:
    repo: votre-username/votre-repo
    branch: main
  run_command: npm start
  build_command: npm install && npm run build
  environment_slug: node-js
  instance_count: 1
  instance_size_slug: basic-xxs
  routes:
  - path: /
```

## 🐳 Docker (Avancé)

### Dockerfile

```dockerfile
# Dockerfile
FROM node:18-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:18-alpine AS runner
WORKDIR /app
ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs
EXPOSE 3000
ENV PORT 3000

CMD ["node", "server.js"]
```

### Docker Compose

```yaml
version: '3.8'
services:
  timecode-generator:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
    restart: unless-stopped
```

## 🔍 Vérification du Déploiement

### Checklist Post-Déploiement

- [ ] ✅ L'application se charge correctement
- [ ] ✅ Le timecode fonctionne en temps réel
- [ ] ✅ Le basculement de thème fonctionne
- [ ] ✅ L'interface est responsive
- [ ] ✅ Pas d'erreurs dans la console
- [ ] ✅ Les performances sont optimales

### Tests de Performance

```bash
# Test de charge locale
npm run build
npm start

# Lighthouse CI
npx lighthouse https://votre-app.render.com --output json
```

## 🔧 Dépannage

### Problèmes Courants

**Erreur de build TypeScript**
```bash
# Solution
npm run build -- --no-type-check
```

**Problème de mémoire**
```bash
# Augmenter la limite de mémoire
NODE_OPTIONS="--max-old-space-size=4096" npm run build
```

**Erreur Hydration**
```bash
# Vérifier les composants client/server
# Ajouter suppressHydrationWarning si nécessaire
```

### Logs et Monitoring

```bash
# Vercel
vercel logs [deployment-url]

# Render
# Accessible via le dashboard Render

# Railway
railway logs
```

## 📊 Optimisations de Production

### Configuration Next.js Optimisée

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  compress: true,
  poweredByHeader: false,
  generateEtags: false,
  swcMinify: true,
  experimental: {
    optimizeCss: true
  }
}
```

### Variables d'Environnement de Production

```bash
NODE_ENV=production
NEXT_TELEMETRY_DISABLED=1
NEXT_PRIVATE_STANDALONE=true
```

---

🎉 **Félicitations !** Votre Générateur de Timecode est maintenant en ligne et accessible au monde entier !



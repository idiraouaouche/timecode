# 🔧 Guide de Configuration

Guide complet pour configurer et personnaliser le Générateur de Timecode selon vos besoins spécifiques.

## ⚙️ Configuration Générale

### Fichiers de Configuration

```
proto/
├── next.config.mjs      # Configuration Next.js
├── tailwind.config.js   # Configuration Tailwind CSS
├── tsconfig.json        # Configuration TypeScript
├── components.json      # Configuration Shadcn/UI
├── package.json         # Dépendances et scripts
└── render.yaml          # Configuration déploiement Render
```

### Next.js Configuration

```javascript
// next.config.mjs
/** @type {import('next').NextConfig} */
const nextConfig = {
  // Optimisations de production
  compress: true,
  poweredByHeader: false,
  generateEtags: false,
  
  // Optimisations de build
  swcMinify: true,
  
  // Configuration d'images
  images: {
    unoptimized: true,  // Pour déploiement statique
    domains: [],        // Domaines d'images externes
  },
  
  // Gestion des erreurs en développement
  eslint: {
    ignoreDuringBuilds: true,  // Pour le prototypage
  },
  typescript: {
    ignoreBuildErrors: true,   // Pour le prototypage
  },
  
  // Optimisations expérimentales
  experimental: {
    optimizeCss: true,
    optimizePackageImports: ['lucide-react'],
  },
}

export default nextConfig
```

### Configuration TypeScript

```json
// tsconfig.json
{
  "compilerOptions": {
    "lib": ["dom", "dom.iterable", "es6"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "baseUrl": ".",
    "paths": {
      "@/*": ["./*"]
    }
  },
  "include": [
    "next-env.d.ts",
    "**/*.ts",
    "**/*.tsx",
    ".next/types/**/*.ts"
  ],
  "exclude": ["node_modules"]
}
```

## 🎨 Configuration des Thèmes

### Shadcn/UI Configuration

```json
// components.json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "default",
  "rsc": true,
  "tsx": true,
  "tailwind": {
    "config": "tailwind.config.js",
    "css": "app/globals.css",
    "baseColor": "slate",
    "cssVariables": true,
    "prefix": ""
  },
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils"
  }
}
```

### Variables CSS Personnalisables

```css
/* app/globals.css - Variables configurables */
:root {
  /* Couleurs primaires */
  --primary-hue: 221.2;
  --primary-saturation: 83.2%;
  --primary-lightness: 53.3%;
  --primary: var(--primary-hue) var(--primary-saturation) var(--primary-lightness);
  
  /* Rayons de bordure */
  --radius-sm: 0.25rem;
  --radius: 0.5rem;
  --radius-lg: 1rem;
  
  /* Timecode personnalisable */
  --timecode-font-size: 6rem;
  --timecode-font-weight: 700;
  --timecode-letter-spacing: 0.05em;
  
  /* Animations */
  --transition-duration: 200ms;
  --transition-timing: cubic-bezier(0.4, 0, 0.2, 1);
}

/* Responsive breakpoints personnalisables */
:root {
  --mobile-breakpoint: 768px;
  --tablet-breakpoint: 1024px;
  --desktop-breakpoint: 1280px;
}
```

### Thèmes Personnalisés

```css
/* Thème "Cinema" personnalisé */
[data-theme="cinema"] {
  --background: 15 23% 8%;           /* Noir cinéma */
  --foreground: 45 100% 85%;         /* Or pâle */
  --primary: 45 93% 47%;             /* Or cinéma */
  --primary-foreground: 15 23% 8%;   /* Noir sur or */
  --accent: 0 72% 51%;               /* Rouge accent */
}

/* Thème "Studio" personnalisé */
[data-theme="studio"] {
  --background: 240 10% 4%;          /* Noir studio */
  --foreground: 0 0% 95%;            /* Blanc studio */
  --primary: 142 71% 45%;            /* Vert studio */
  --primary-foreground: 240 10% 4%;  /* Noir sur vert */
}
```

## 📐 Configuration de l'Interface

### Paramètres du Timecode

```typescript
// lib/timecode-config.ts
export interface TimecodeConfig {
  // Formats supportés
  formats: TimecodeFormat[]
  defaultFormat: TimecodeFormat
  
  // Framerates supportés
  frameRates: number[]
  defaultFrameRate: number
  
  // Intervalles de mise à jour
  updateInterval: number        // en millisecondes
  
  // Limites
  maxHours: number
  maxMinutes: number
  maxSeconds: number
  
  // Affichage
  fontSize: {
    desktop: string
    tablet: string
    mobile: string
  }
  
  // Précision
  precision: 'milliseconds' | 'frames'
}

export const defaultTimecodeConfig: TimecodeConfig = {
  formats: ['HH:MM:SS', 'HH:MM:SS:FF'],
  defaultFormat: 'HH:MM:SS',
  
  frameRates: [24, 25, 30, 50, 60],
  defaultFrameRate: 25,
  
  updateInterval: 10,
  
  maxHours: 23,
  maxMinutes: 59,
  maxSeconds: 59,
  
  fontSize: {
    desktop: '6rem',
    tablet: '4rem',
    mobile: '3rem'
  },
  
  precision: 'milliseconds'
}
```

### Configuration des Contrôles

```typescript
// lib/controls-config.ts
export interface ControlsConfig {
  // Boutons disponibles
  buttons: {
    play: boolean
    pause: boolean
    stop: boolean
    reset: boolean
  }
  
  // Raccourcis clavier
  shortcuts: {
    play: string
    pause: string
    stop: string
    reset: string
  }
  
  // Tailles des boutons
  buttonSize: 'sm' | 'lg' | 'xl'
  
  // Disposition
  layout: 'horizontal' | 'vertical' | 'grid'
}

export const defaultControlsConfig: ControlsConfig = {
  buttons: {
    play: true,
    pause: true,
    stop: true,
    reset: true
  },
  
  shortcuts: {
    play: 'Space',
    pause: 'Space',
    stop: 'Escape',
    reset: 'r'
  },
  
  buttonSize: 'lg',
  layout: 'horizontal'
}
```

## 🌐 Configuration de Déploiement

### Variables d'Environnement

```bash
# .env.local (développement)
NEXT_PUBLIC_APP_NAME="Générateur de Timecode"
NEXT_PUBLIC_VERSION="1.0.0"
NEXT_TELEMETRY_DISABLED=1

# Analytics (optionnel)
NEXT_PUBLIC_ANALYTICS_ID=""
NEXT_PUBLIC_ENABLE_ANALYTICS=false

# Mode debug
NEXT_PUBLIC_DEBUG_MODE=true
NODE_ENV=development
```

```bash
# .env.production (production)
NEXT_PUBLIC_APP_NAME="Générateur de Timecode"
NEXT_PUBLIC_VERSION="1.0.0"
NEXT_TELEMETRY_DISABLED=1

# Performance
NODE_ENV=production
NEXT_PUBLIC_DEBUG_MODE=false

# CDN (optionnel)
NEXT_PUBLIC_CDN_URL=""
```

### Configuration Render

```yaml
# render.yaml
services:
  - type: web
    name: timecode-generator
    env: node
    plan: free                    # Plan gratuit
    
    # Commandes de build
    buildCommand: npm install && npm run build
    startCommand: npm start
    
    # Variables d'environnement
    envVars:
      - key: NODE_VERSION
        value: 18
      - key: NPM_CONFIG_PRODUCTION
        value: false
      - key: NEXT_TELEMETRY_DISABLED
        value: 1
        
    # Configuration réseau
    healthCheckPath: /
    
    # Auto-déploiement
    autoDeploy: true
    
    # Domaine personnalisé (optionnel)
    # domains:
    #   - timecode.votre-domaine.com
```

### Configuration Vercel

```json
// vercel.json
{
  "version": 2,
  "name": "timecode-generator",
  "alias": ["timecode.vercel.app"],
  
  "build": {
    "env": {
      "NEXT_TELEMETRY_DISABLED": "1"
    }
  },
  
  "env": {
    "NODE_ENV": "production"
  },
  
  "functions": {
    "app/**/*.tsx": {
      "maxDuration": 10
    }
  },
  
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        },
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        }
      ]
    }
  ]
}
```

## 📱 Configuration Responsive

### Breakpoints Personnalisés

```javascript
// tailwind.config.js
module.exports = {
  theme: {
    screens: {
      'xs': '475px',          // Petit mobile
      'sm': '640px',          // Mobile
      'md': '768px',          // Tablette
      'lg': '1024px',         // Desktop
      'xl': '1280px',         // Large desktop
      '2xl': '1536px',        // Extra large
      
      // Breakpoints personnalisés
      'mobile': {'max': '767px'},
      'tablet': {'min': '768px', 'max': '1023px'},
      'desktop': {'min': '1024px'},
    }
  }
}
```

### Configuration Mobile

```typescript
// lib/mobile-config.ts
export interface MobileConfig {
  // Détection d'appareil
  enableTouchDetection: boolean
  
  // Interface tactile
  touchButtonSize: number
  touchPadding: number
  
  // Orientation
  supportLandscape: boolean
  supportPortrait: boolean
  
  // Performance
  reducedAnimations: boolean
  optimizedRendering: boolean
}

export const defaultMobileConfig: MobileConfig = {
  enableTouchDetection: true,
  touchButtonSize: 48,      // 48px minimum pour accessibilité
  touchPadding: 16,
  supportLandscape: true,
  supportPortrait: true,
  reducedAnimations: true,  // Économie batterie
  optimizedRendering: true
}
```

## 🎯 Configuration Avancée

### Personnalisation des Formats

```typescript
// lib/custom-formats.ts
export interface CustomTimecodeFormat {
  id: string
  name: string
  pattern: string
  separator: string
  includeFrames: boolean
  frameRateDependent: boolean
}

export const customFormats: CustomTimecodeFormat[] = [
  {
    id: 'broadcast',
    name: 'Broadcast SMPTE',
    pattern: 'HH:MM:SS:FF',
    separator: ':',
    includeFrames: true,
    frameRateDependent: true
  },
  {
    id: 'simple',
    name: 'Simple Time',
    pattern: 'MM:SS',
    separator: ':',
    includeFrames: false,
    frameRateDependent: false
  },
  {
    id: 'milliseconds',
    name: 'High Precision',
    pattern: 'HH:MM:SS.mmm',
    separator: '.',
    includeFrames: false,
    frameRateDependent: false
  }
]
```

### Configuration des Exports

```typescript
// lib/export-config.ts
export interface ExportConfig {
  formats: {
    srt: boolean      // Sous-titres
    xml: boolean      // Final Cut Pro
    json: boolean     // Format JSON
    csv: boolean      // Tableur
    txt: boolean      // Texte simple
  }
  
  defaultFormat: 'srt' | 'xml' | 'json' | 'csv' | 'txt'
  
  options: {
    includeMetadata: boolean
    includeTimestamp: boolean
    encoding: 'utf8' | 'utf16'
  }
}
```

## 🔒 Configuration de Sécurité

### Headers de Sécurité

```javascript
// next.config.mjs - Headers de sécurité
const nextConfig = {
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin'
          },
          {
            key: 'Permissions-Policy',
            value: 'microphone=(), camera=(), geolocation=()'
          }
        ]
      }
    ]
  }
}
```

### CSP (Content Security Policy)

```javascript
// Configuration CSP
const ContentSecurityPolicy = `
  default-src 'self';
  script-src 'self' 'unsafe-eval' 'unsafe-inline';
  style-src 'self' 'unsafe-inline';
  img-src 'self' data: blob:;
  font-src 'self';
  connect-src 'self';
  frame-src 'none';
`

const securityHeaders = [
  {
    key: 'Content-Security-Policy',
    value: ContentSecurityPolicy.replace(/\s{2,}/g, ' ').trim()
  }
]
```

## 📊 Configuration de Performance

### Bundle Analyzer

```javascript
// Configuration d'analyse des bundles
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true'
})

module.exports = withBundleAnalyzer({
  // Configuration Next.js
})
```

### Optimisations de Build

```javascript
// next.config.mjs - Optimisations
const nextConfig = {
  // Compression
  compress: true,
  
  // Minification
  swcMinify: true,
  
  // Tree shaking
  experimental: {
    optimizePackageImports: [
      'lucide-react',
      '@radix-ui/react-icons'
    ]
  },
  
  // Code splitting
  splitBuildChunks: true,
  
  // Preload
  optimizeFonts: true
}
```

## 🛠️ Configuration de Développement

### Scripts Personnalisés

```json
// package.json - Scripts étendus
{
  "scripts": {
    "dev": "next dev",
    "dev:turbo": "next dev --turbo",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "lint:fix": "next lint --fix",
    "type-check": "tsc --noEmit",
    "analyze": "ANALYZE=true npm run build",
    "clean": "rm -rf .next node_modules/.cache",
    "update-deps": "npx npm-check-updates -u"
  }
}
```

### Configuration ESLint

```json
// .eslintrc.json
{
  "extends": [
    "next/core-web-vitals",
    "@typescript-eslint/recommended"
  ],
  "rules": {
    "prefer-const": "error",
    "no-unused-vars": "warn",
    "@typescript-eslint/no-explicit-any": "warn",
    "react-hooks/exhaustive-deps": "warn"
  },
  "overrides": [
    {
      "files": ["*.ts", "*.tsx"],
      "rules": {
        "@typescript-eslint/explicit-function-return-type": "off"
      }
    }
  ]
}
```

---

⚙️ **Configuration parfaite** : Votre générateur de timecode est maintenant optimisé pour tous les environnements !



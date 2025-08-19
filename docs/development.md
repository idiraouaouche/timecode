# 🛠️ Guide de Développement

Guide complet pour contribuer au développement du Générateur de Timecode Professionnel.

## 🏗️ Architecture du Projet

### Structure des Dossiers

```
proto/
├── app/                    # Next.js App Router
│   ├── globals.css        # Styles globaux
│   ├── layout.tsx         # Layout principal avec ThemeProvider
│   └── page.tsx           # Page principale du générateur
├── components/            # Composants React
│   ├── ui/               # Composants de base (Shadcn/UI)
│   ├── theme-provider.tsx # Provider de thème
│   └── theme-toggle.tsx   # Bouton de basculement thème
├── hooks/                # Custom hooks React
├── lib/                  # Utilitaires et helpers
├── styles/              # Styles CSS additionnels
├── public/              # Assets statiques
├── docs/                # Documentation complète
└── package.json         # Dépendances et scripts
```

### Stack Technologique

| Couche | Technologie | Version | Rôle |
|--------|-------------|---------|------|
| **Framework** | Next.js | 15.2.4 | SSR/SSG, App Router |
| **UI Library** | React | 19 | Interface utilisateur |
| **Langage** | TypeScript | 5+ | Typage statique |
| **Styling** | Tailwind CSS | 4.1.9 | Styles utilitaires |
| **Components** | Shadcn/UI | Latest | Composants pré-conçus |
| **Themes** | next-themes | 0.4.6 | Gestion mode sombre/clair |
| **Icons** | Lucide React | 0.454.0 | Icônes SVG |

## 🚀 Configuration de Développement

### Prérequis

- **Node.js** 18+ (recommandé: 20+)
- **npm** ou **pnpm** (recommandé: pnpm)
- **Git** pour versioning
- **IDE** recommandé: VS Code

### Installation

```bash
# Cloner le repository
git clone [url-du-repo]
cd proto

# Installer les dépendances
npm install
# ou
pnpm install

# Lancer en mode développement
npm run dev
# ou
pnpm dev
```

### Scripts Disponibles

```json
{
  "scripts": {
    "dev": "next dev",           // Développement local
    "build": "next build",       // Build production
    "start": "next start",       // Serveur production
    "lint": "next lint",         // Vérification code
    "type-check": "tsc --noEmit" // Vérification types
  }
}
```

### Configuration VS Code

**.vscode/settings.json**
```json
{
  "typescript.preferences.importModuleSpecifier": "relative",
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "tailwindCSS.experimental.classRegex": [
    ["cn\\(([^)]*)\\)", "'([^']*)'"]
  ]
}
```

**.vscode/extensions.json**
```json
{
  "recommendations": [
    "bradlc.vscode-tailwindcss",
    "ms-vscode.vscode-typescript-next",
    "esbenp.prettier-vscode",
    "ms-vscode.vscode-eslint"
  ]
}
```

## 🧩 Architecture des Composants

### Composant Principal: TimecodeGenerator

```typescript
// app/page.tsx - Structure principale
export default function TimecodeGenerator() {
  // 1. États du composant
  const [isRunning, setIsRunning] = useState(false)
  const [time, setTime] = useState(0)
  const [format, setFormat] = useState<TimecodeFormat>("HH:MM:SS")
  const [frameRate, setFrameRate] = useState(25)
  const [startTime, setStartTime] = useState({ hours: 0, minutes: 0, seconds: 0 })

  // 2. Logique métier
  useEffect(() => {
    // Gestion de l'intervalle
  }, [isRunning])

  // 3. Fonctions utilitaires
  const formatTimecode = (milliseconds: number): string => { }
  const handleStart = () => { }
  const handlePause = () => { }

  // 4. Rendu JSX
  return ( /* Interface utilisateur */ )
}
```

### Composant ThemeToggle

```typescript
// components/theme-toggle.tsx
export function ThemeToggle() {
  const { setTheme, theme } = useTheme()
  
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon">
          {/* Icônes animées selon le thème */}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        {/* Options de thème */}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
```

### Types TypeScript

```typescript
// types/timecode.ts
type TimecodeFormat = "HH:MM:SS" | "HH:MM:SS:FF"

interface TimecodeState {
  isRunning: boolean
  time: number
  format: TimecodeFormat
  frameRate: number
  startTime: {
    hours: number
    minutes: number
    seconds: number
  }
}

interface TimecodeControls {
  onStart: () => void
  onPause: () => void
  onStop: () => void
  onReset: () => void
}
```

## 🎨 Système de Design

### Variables CSS (Thèmes)

```css
/* app/globals.css */
:root {
  --background: 0 0% 100%;
  --foreground: 222.2 84% 4.9%;
  --primary: 221.2 83.2% 53.3%;
  --primary-foreground: 210 40% 98%;
  /* ... autres variables */
}

[data-theme="dark"] {
  --background: 222.2 84% 4.9%;
  --foreground: 210 40% 98%;
  /* ... variables mode sombre */
}
```

### Composants Shadcn/UI

**Installation nouveau composant :**
```bash
npx shadcn-ui@latest add [component-name]
```

**Personnalisation composant :**
```typescript
// components/ui/button.tsx
const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-md text-sm font-medium",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        // ... autres variantes
      }
    }
  }
)
```

### Conventions CSS

```typescript
// Utilisation de cn() pour classes conditionnelles
import { cn } from "@/lib/utils"

<div className={cn(
  "base-classes",
  isActive && "active-classes",
  variant === "special" && "special-classes"
)} />
```

## ⚡ Logique Métier

### Gestion du Temps

```typescript
// Logique de timing précise
useEffect(() => {
  let intervalId: NodeJS.Timeout | null = null
  
  if (isRunning) {
    intervalId = setInterval(() => {
      setTime(prevTime => prevTime + 10) // Increment de 10ms
    }, 10)
  }
  
  return () => {
    if (intervalId) clearInterval(intervalId)
  }
}, [isRunning])
```

### Calcul du Timecode

```typescript
const formatTimecode = (milliseconds: number): string => {
  // Calcul des composantes temporelles
  const totalSeconds = Math.floor(milliseconds / 1000)
  const hours = Math.floor(totalSeconds / 3600) + startTime.hours
  const minutes = Math.floor((totalSeconds % 3600) / 60) + startTime.minutes
  const seconds = (totalSeconds % 60) + startTime.seconds
  
  if (format === "HH:MM:SS") {
    return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`
  } else {
    // Calcul des frames
    const frames = Math.floor((milliseconds % 1000) / (1000 / frameRate))
    return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}:${pad(frames)}`
  }
}

const pad = (num: number): string => num.toString().padStart(2, "0")
```

### Gestion des États

```typescript
// Fonctions de contrôle claires et prévisibles
const handleStart = () => setIsRunning(true)
const handlePause = () => setIsRunning(false)
const handleStop = () => {
  setIsRunning(false)
  setTime(0)
}
const handleReset = () => {
  setIsRunning(false)
  setTime(0)
  setStartTime({ hours: 0, minutes: 0, seconds: 0 })
}
```

## 🧪 Tests et Qualité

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
    "no-unused-vars": "error",
    "@typescript-eslint/no-explicit-any": "warn"
  }
}
```

### Tests Unitaires (à implémenter)

```typescript
// __tests__/timecode.test.ts
import { formatTimecode } from '../lib/timecode'

describe('formatTimecode', () => {
  it('should format HH:MM:SS correctly', () => {
    expect(formatTimecode(3661000)).toBe('01:01:01')
  })
  
  it('should handle frames correctly', () => {
    expect(formatTimecode(3661250, 25)).toBe('01:01:01:06')
  })
})
```

### Performance Monitoring

```typescript
// lib/performance.ts
export const measureTimecodePerformance = () => {
  const start = performance.now()
  
  return () => {
    const end = performance.now()
    console.log(`Timecode update took ${end - start}ms`)
  }
}
```

## 🚀 Optimisations

### Performance React

```typescript
// Optimisation avec React.memo pour composants purs
const TimecodeDisplay = React.memo(({ time, format }: {
  time: number
  format: TimecodeFormat
}) => {
  return <div>{formatTimecode(time, format)}</div>
})

// useCallback pour fonctions stables
const handleStart = useCallback(() => {
  setIsRunning(true)
}, [])
```

### Optimisations CSS

```css
/* Optimisations GPU pour animations */
.timecode-display {
  will-change: transform;
  transform: translateZ(0); /* Force GPU layer */
}

/* Optimisation des transitions */
.theme-transition {
  transition: background-color 0.3s ease, color 0.3s ease;
}
```

### Bundle Size

```javascript
// next.config.mjs - Optimisations
const nextConfig = {
  experimental: {
    optimizeCss: true,
    optimizePackageImports: ['lucide-react']
  },
  swcMinify: true,
  compress: true
}
```

## 🔧 Nouvelles Fonctionnalités

### Template pour Nouvelle Feature

```typescript
// 1. Créer le type
interface NewFeature {
  id: string
  enabled: boolean
  config: NewFeatureConfig
}

// 2. Ajouter l'état
const [newFeature, setNewFeature] = useState<NewFeature>({
  id: 'feature-name',
  enabled: false,
  config: {}
})

// 3. Implémenter la logique
const handleNewFeature = useCallback(() => {
  // Logique de la nouvelle fonctionnalité
}, [dependencies])

// 4. Ajouter à l'interface
<NewFeatureComponent 
  feature={newFeature}
  onChange={handleNewFeature}
/>
```

### Fonctionnalités à Développer

#### 🎯 Priorité Haute
- [ ] **Export de timecodes** (SRT, XML, JSON)
- [ ] **Raccourcis clavier** (Spacebar = Play/Pause)
- [ ] **Presets de configuration** (sauvegarde/chargement)
- [ ] **Timeline visuelle** avec marqueurs

#### 🎯 Priorité Moyenne
- [ ] **Multi-timecodes** (plusieurs instances)
- [ ] **Sync externe** (MIDI, OSC, SMPTE)
- [ ] **Templates de format** personnalisés
- [ ] **Mode plein écran** pour affichage

#### 🎯 Priorité Basse
- [ ] **Intégration cloud** (sauvegarde en ligne)
- [ ] **Collaboration** (partage en temps réel)
- [ ] **Analytics** (utilisation, performance)
- [ ] **API REST** pour intégration externe

## 📚 Ressources et Références

### Documentation Externe

- [Next.js Documentation](https://nextjs.org/docs)
- [React 19 Features](https://react.dev/blog/2024/04/25/react-19)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Shadcn/UI Components](https://ui.shadcn.com/)
- [next-themes](https://github.com/pacocoursey/next-themes)

### Standards Timecode

- **SMPTE Timecode** : Standard professionnel
- **Drop Frame vs Non-Drop** : Gestion 29.97 fps
- **LTC/VITC** : Linear/Vertical Interval Timecode
- **Broadcast Standards** : PAL/NTSC considerations

### Outils de Développement

```json
// package.json - Outils recommandés
{
  "devDependencies": {
    "@types/node": "^22",
    "@types/react": "^19",
    "eslint": "^8",
    "prettier": "^3",
    "typescript": "^5"
  }
}
```

## 🤝 Contribution

### Processus de Contribution

1. **Fork** le repository
2. **Créer** une branche feature : `git checkout -b feature/nouvelle-fonctionnalite`
3. **Développer** avec tests appropriés
4. **Commit** avec messages clairs : `feat: ajouter export timecode`
5. **Push** et créer une **Pull Request**

### Standards de Code

```typescript
// Conventions de nommage
const myVariable = "camelCase for variables"
const MyComponent = () => {} // PascalCase for components
const MY_CONSTANT = "SCREAMING_SNAKE_CASE for constants"

// Structure des imports
import React from 'react'           // External libraries
import { Button } from '@/components/ui/button'  // Internal components
import { cn } from '@/lib/utils'    // Utilities
import './styles.css'               // Styles
```

---

💻 **Happy Coding!** N'hésitez pas à contribuer et améliorer le générateur de timecode !



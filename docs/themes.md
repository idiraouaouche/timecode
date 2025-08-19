# 🎨 Guide des Thèmes

Guide complet du système de thèmes du Générateur de Timecode, utilisant `next-themes` pour une expérience utilisateur optimale.

## 🌓 Vue d'Ensemble

Le générateur de timecode offre trois modes de thème :
- **🌞 Mode Clair** : Interface lumineuse pour environnements éclairés
- **🌙 Mode Sombre** : Interface sombre pour réduire la fatigue oculaire
- **💻 Mode Système** : Suit automatiquement les préférences du système d'exploitation

## 🏗️ Architecture du Système

### ThemeProvider

```typescript
// components/theme-provider.tsx
import { ThemeProvider as NextThemesProvider } from 'next-themes'

export function ThemeProvider({ children, ...props }) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>
}
```

### Configuration dans Layout

```typescript
// app/layout.tsx
export default function RootLayout({ children }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"          // Utilise classes CSS
          defaultTheme="system"      // Thème par défaut
          enableSystem              // Active détection système
          disableTransitionOnChange // Évite les flickers
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
```

## 🎨 Variables CSS et Couleurs

### Palette de Couleurs

```css
/* app/globals.css */

/* Mode Clair (défaut) */
:root {
  --background: 0 0% 100%;              /* Blanc pur */
  --foreground: 222.2 84% 4.9%;         /* Texte principal sombre */
  
  --card: 0 0% 100%;                    /* Fond des cartes */
  --card-foreground: 222.2 84% 4.9%;   /* Texte des cartes */
  
  --popover: 0 0% 100%;                 /* Fond popovers */
  --popover-foreground: 222.2 84% 4.9%; /* Texte popovers */
  
  --primary: 221.2 83.2% 53.3%;         /* Bleu principal */
  --primary-foreground: 210 40% 98%;    /* Texte sur primaire */
  
  --secondary: 210 40% 96%;             /* Gris clair secondaire */
  --secondary-foreground: 222.2 84% 4.9%; /* Texte secondaire */
  
  --muted: 210 40% 96%;                 /* Éléments atténués */
  --muted-foreground: 215.4 16.3% 46.9%; /* Texte atténué */
  
  --accent: 210 40% 96%;                /* Couleur d'accent */
  --accent-foreground: 222.2 84% 4.9%;  /* Texte accent */
  
  --destructive: 0 84.2% 60.2%;         /* Rouge erreur */
  --destructive-foreground: 210 40% 98%; /* Texte erreur */
  
  --border: 214.3 31.8% 91.4%;          /* Bordures */
  --input: 214.3 31.8% 91.4%;           /* Champs input */
  --ring: 221.2 83.2% 53.3%;            /* Focus ring */
  
  --radius: 0.5rem;                     /* Rayon bordures */
}
```

### Mode Sombre

```css
/* Mode Sombre */
.dark {
  --background: 222.2 84% 4.9%;         /* Fond principal sombre */
  --foreground: 210 40% 98%;            /* Texte principal clair */
  
  --card: 222.2 84% 4.9%;               /* Cartes sombres */
  --card-foreground: 210 40% 98%;       /* Texte cartes clair */
  
  --popover: 222.2 84% 4.9%;            /* Popovers sombres */
  --popover-foreground: 210 40% 98%;    /* Texte popovers clair */
  
  --primary: 217.2 91.2% 59.8%;         /* Bleu plus vif */
  --primary-foreground: 222.2 84% 4.9%; /* Texte primaire sombre */
  
  --secondary: 217.2 32.6% 17.5%;       /* Gris foncé secondaire */
  --secondary-foreground: 210 40% 98%;   /* Texte secondaire clair */
  
  --muted: 217.2 32.6% 17.5%;           /* Éléments atténués sombres */
  --muted-foreground: 215 20.2% 65.1%;  /* Texte atténué gris */
  
  --accent: 217.2 32.6% 17.5%;          /* Accent sombre */
  --accent-foreground: 210 40% 98%;      /* Texte accent clair */
  
  --destructive: 0 62.8% 30.6%;         /* Rouge sombre */
  --destructive-foreground: 210 40% 98%; /* Texte erreur clair */
  
  --border: 217.2 32.6% 17.5%;          /* Bordures sombres */
  --input: 217.2 32.6% 17.5%;           /* Inputs sombres */
  --ring: 224.3 76.3% 94.1%;            /* Focus ring clair */
}
```

## 🔘 Composant ThemeToggle

### Structure du Composant

```typescript
// components/theme-toggle.tsx
export function ThemeToggle() {
  const { setTheme, theme } = useTheme()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon" className="relative">
          {/* Icône Soleil (mode clair) */}
          <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          
          {/* Icône Lune (mode sombre) */}
          <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          
          <span className="sr-only">Basculer le thème</span>
        </Button>
      </DropdownMenuTrigger>
      
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => setTheme("light")}>
          <Sun className="mr-2 h-4 w-4" />
          <span>Clair</span>
        </DropdownMenuItem>
        
        <DropdownMenuItem onClick={() => setTheme("dark")}>
          <Moon className="mr-2 h-4 w-4" />
          <span>Sombre</span>
        </DropdownMenuItem>
        
        <DropdownMenuItem onClick={() => setTheme("system")}>
          <span className="mr-2">💻</span>
          <span>Système</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
```

### Animations des Icônes

```css
/* Transitions fluides entre icônes */
.icon-transition {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Animation du soleil */
.sun-icon {
  rotate: 0deg;
  scale: 1;
}

.dark .sun-icon {
  rotate: -90deg;
  scale: 0;
}

/* Animation de la lune */
.moon-icon {
  rotate: 90deg;
  scale: 0;
}

.dark .moon-icon {
  rotate: 0deg;
  scale: 1;
}
```

## 🎯 Utilisation dans les Composants

### Classes Tailwind Adaptatives

```typescript
// Utilisation des classes conditionnelles
<div className="bg-background text-foreground">
  <Card className="border-border bg-card">
    <CardContent className="text-card-foreground">
      {/* Contenu adaptatif */}
    </CardContent>
  </Card>
</div>
```

### Styles Spécifiques au Thème

```typescript
// Composant avec styles adaptatifs
<div className={cn(
  "transition-colors duration-300",
  "bg-background border-border",
  "hover:bg-accent hover:text-accent-foreground"
)}>
  <h1 className="text-foreground font-bold">
    Générateur de Timecode
  </h1>
  
  <div className="text-muted-foreground">
    Outil professionnel
  </div>
</div>
```

### Timecode avec Gradient

```typescript
// Affichage timecode avec effet visuel
<div className="text-6xl font-mono font-bold tracking-wider bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
  {formatTimecode(time)}
</div>
```

## 🌟 Optimisations Visuelles

### Ombres Adaptatives

```css
/* Ombres qui s'adaptent au thème */
.card-shadow {
  box-shadow: 
    0 1px 3px 0 rgb(0 0 0 / 0.1),
    0 1px 2px -1px rgb(0 0 0 / 0.1);
}

.dark .card-shadow {
  box-shadow: 
    0 1px 3px 0 rgb(0 0 0 / 0.3),
    0 1px 2px -1px rgb(0 0 0 / 0.3);
}
```

### Indicateurs d'État

```typescript
// Indicateur visuel adaptatif
<div className={`w-2 h-2 rounded-full ${
  isRunning 
    ? 'bg-green-500 animate-pulse' 
    : 'bg-gray-400 dark:bg-gray-600'
}`}>
</div>
```

### Transitions Globales

```css
/* Transitions fluides pour tous les éléments */
* {
  transition-property: background-color, border-color, color, fill, stroke;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 200ms;
}
```

## 📱 Responsive et Thèmes

### Adaptations Mobile

```css
/* Styles mobile avec support thème */
@media (max-width: 768px) {
  .timecode-mobile {
    font-size: 3rem;
    color: hsl(var(--primary));
  }
  
  .dark .timecode-mobile {
    text-shadow: 0 0 20px hsl(var(--primary) / 0.3);
  }
}
```

### Tests de Contraste

```css
/* Vérification de l'accessibilité */
:root {
  --text-contrast-ratio: 4.5; /* WCAG AA minimum */
}

/* Couleurs avec contraste garanti */
.high-contrast {
  color: hsl(var(--foreground));
  background: hsl(var(--background));
}
```

## 🔧 Personnalisation Avancée

### Thèmes Personnalisés

```typescript
// Création d'un thème custom
const customTheme = {
  name: 'cinema',
  colors: {
    primary: '45 93% 47%',      // Orange cinéma
    background: '224 71% 4%',   // Bleu très sombre
    foreground: '213 31% 91%',  // Blanc cassé
  }
}
```

### Hook Personnalisé

```typescript
// hooks/use-theme-colors.ts
export const useThemeColors = () => {
  const { theme } = useTheme()
  
  return {
    primaryColor: theme === 'dark' ? '#3b82f6' : '#2563eb',
    backgroundColor: theme === 'dark' ? '#0f172a' : '#ffffff',
    textColor: theme === 'dark' ? '#f8fafc' : '#0f172a'
  }
}
```

### Préférences Utilisateur

```typescript
// Sauvegarde des préférences
const saveThemePreference = (theme: string) => {
  localStorage.setItem('timecode-theme', theme)
  
  // Analytics (optionnel)
  analytics.track('theme_changed', { theme })
}
```

## 🎮 Intégration avec l'Application

### Application du Thème aux Cartes

```typescript
// Cards avec styles adaptatifs
<Card className="shadow-md dark:shadow-lg border-l-4 border-l-primary">
  <CardHeader>
    <CardTitle className="flex items-center gap-2">
      <span>⚙️</span>
      Format
    </CardTitle>
  </CardHeader>
  <CardContent>
    {/* Contenu adaptatif */}
  </CardContent>
</Card>
```

### Boutons avec États Visuels

```typescript
// Boutons avec feedback visuel
<Button 
  onClick={handleStart} 
  size="lg" 
  className={cn(
    "gap-2 transition-all duration-200",
    isRunning && "bg-green-600 hover:bg-green-700"
  )}
>
  <Play className="h-5 w-5" />
  Démarrer
</Button>
```

## 🐛 Dépannage

### Problèmes Courants

**Flash de contenu non stylé (FOUC)**
```typescript
// Solution : suppressHydrationWarning
<html suppressHydrationWarning>
```

**Thème non persistant**
```typescript
// Vérifier la configuration du provider
<ThemeProvider
  attribute="class"
  defaultTheme="system"
  enableSystem
  storageKey="timecode-theme" // Clé de stockage explicite
>
```

**Couleurs non appliquées**
```css
/* Vérifier les variables CSS */
:root {
  --primary: 221.2 83.2% 53.3%; /* Format HSL correct */
}
```

### Debug du Thème

```typescript
// Hook de debug
const useThemeDebug = () => {
  const { theme, systemTheme, resolvedTheme } = useTheme()
  
  useEffect(() => {
    console.log({
      theme,           // Thème sélectionné
      systemTheme,     // Thème système détecté  
      resolvedTheme    // Thème final appliqué
    })
  }, [theme, systemTheme, resolvedTheme])
}
```

## 📊 Performance

### Optimisations CSS

```css
/* Optimisation des transitions */
.theme-optimized {
  transition: background-color 0.2s ease;
  will-change: background-color;
}

/* Éviter les transitions sur tous les éléments */
.no-transition * {
  transition: none !important;
}
```

### Lazy Loading des Thèmes

```typescript
// Chargement conditionnel des styles
const loadThemeStyles = async (theme: string) => {
  if (theme === 'dark') {
    await import('../styles/dark-theme.css')
  }
}
```

---

🎨 **Thème parfait** : L'expérience utilisateur est optimisée pour tous les environnements de travail !



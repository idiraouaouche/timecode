# 📖 Guide d'Utilisation Complet

Ce guide vous accompagne dans l'utilisation de tous les aspects du Générateur de Timecode Professionnel.

## 🚀 Premiers Pas

### 1. Accès à l'Application

**En local :**
```bash
npm run dev
# Ouvrir http://localhost:3000
```

**En production :**
- Visitez votre URL de déploiement
- L'application se charge instantanément
- Aucune installation requise

### 2. Interface Principale

```
┌─────────────────────────────────────┐
│  🕐 Générateur de Timecode      🌓  │ ← Titre + Bouton thème
├─────────────────────────────────────┤
│                                     │
│           01:23:45:12               │ ← Affichage timecode
│                                     │
│     ▶️ Démarrer  ⏹️ Stop  🔄 Reset   │ ← Contrôles
│                                     │
├─────────────────────────────────────┤
│  ⚙️ Format        ⏰ Temps de départ │ ← Configuration
├─────────────────────────────────────┤
│  🟢 En cours | Format: HH:MM:SS:FF  │ ← Statut
└─────────────────────────────────────┘
```

## ⏱️ Utilisation du Timecode

### Démarrer une Session

1. **Configuration initiale** (optionnel)
   - Choisir le format : `HH:MM:SS` ou `HH:MM:SS:FF`
   - Sélectionner le framerate si nécessaire
   - Définir un temps de départ personnalisé

2. **Lancement du timecode**
   ```
   Clic sur ▶️ "Démarrer"
   → Le timecode commence à défiler
   → L'indicateur passe au vert
   → Statut : "En cours"
   ```

3. **Lecture en cours**
   - Le timecode s'incrémente automatiquement
   - Mise à jour toutes les 10ms
   - Précision garantie sur de longues durées

### Contrôles de Base

#### ▶️ Démarrer / ⏸️ Pause
```
État arrêté + Clic Démarrer → Lance le timecode
État en cours + Clic Pause → Met en pause
État en pause + Clic Démarrer → Reprend la lecture
```

#### ⏹️ Stop
```
Depuis n'importe quel état → Arrête et remet au temps de départ
```

#### 🔄 Reset
```
Depuis n'importe quel état → Remet tout à zéro (temps ET configuration)
```

### Cas d'Usage Pratiques

#### 🎬 Montage Vidéo
```
1. Configurer le framerate projet (ex: 25 fps)
2. Définir le timecode de début (ex: 01:00:00:00)
3. Démarrer la lecture
4. Noter les timecodes des points d'entrée/sortie
```

#### 🎵 Enregistrement Audio
```
1. Format HH:MM:SS (pas de frames nécessaires)
2. Démarrer à 00:00:00
3. Marquer les événements importants
4. Utiliser pour la sync en post-production
```

#### 📺 Streaming Live
```
1. Format HH:MM:SS:FF pour précision maximale
2. Framerate adapté au flux (ex: 30 fps)
3. Démarrage synchronisé avec le début d'émission
4. Référence temporelle pour la régie
```

## ⚙️ Configuration Détaillée

### Sélection du Format

#### Format HH:MM:SS
```
Affichage : 01:23:45
Usage : 
  ✅ Contenu web
  ✅ Documentaires
  ✅ Podcasts audio
  ✅ Formations en ligne
```

#### Format HH:MM:SS:FF (avec frames)
```
Affichage : 01:23:45:12
Usage :
  ✅ Production cinéma
  ✅ Télévision broadcast
  ✅ Post-production professionnelle
  ✅ Synchronisation multi-caméras
```

### Configuration du Framerate

| Framerate | Quand l'utiliser | Exemples |
|-----------|------------------|----------|
| **24 fps** | Cinéma, look "film" | Longs métrages, documentaires artistiques |
| **25 fps** | Standard européen TV | Productions PAL, télé européenne |
| **30 fps** | Standard US, web | Productions NTSC, contenu YouTube |
| **50 fps** | Slow motion, sport | Événements sportifs, analyses techniques |
| **60 fps** | Gaming, très fluide | Streams gaming, contenu haute fluidité |

### Temps de Départ Personnalisé

#### Configuration Simple
```
Heures : 01    (pour commencer à 1h)
Minutes : 30   (pour commencer à 1h30)
Secondes : 00  (pour commencer à 1h30m00s)

Résultat : Le timecode démarrera à 01:30:00
```

#### Cas d'Usage Avancés

**Continuation de session :**
```
Vous avez arrêté à 02:15:30
→ Configurer le départ à 02:15:30
→ Reprendre exactement où vous étiez
```

**Synchronisation avec source externe :**
```
Film commence à 00:58:30:00
→ Configurer le départ à 00:58:30
→ Suivre la timeline du film
```

**Offset de production :**
```
Émission TV à 20h = 20:00:00
→ Démarrer le timecode à 20:00:00
→ Correspondance temps réel/timecode
```

## 🌓 Gestion des Thèmes

### Basculement de Thème

#### Méthode 1 : Menu Déroulant
```
1. Clic sur l'icône 🌓 (coin supérieur droit)
2. Sélectionner :
   ☀️ Clair - Interface lumineuse
   🌙 Sombre - Interface sombre  
   💻 Système - Suit les préférences OS
```

#### Méthode 2 : Détection Automatique
```
Mode "Système" activé :
→ Jour : Interface claire automatiquement
→ Nuit : Interface sombre automatiquement
→ Changement : Transition fluide
```

### Avantages par Mode

#### Mode Clair ☀️
- **Environnement** : Bureaux éclairés, extérieur
- **Avantages** : Contraste élevé, lecture facile
- **Usage** : Travail de jour, présentations

#### Mode Sombre 🌙
- **Environnement** : Studios sombres, travail nocturne
- **Avantages** : Réduit fatigue oculaire, économie batterie
- **Usage** : Sessions longues, environnements tamisés

## 📱 Utilisation Mobile

### Interface Tactile

**Adaptations automatiques :**
- Boutons plus grands pour les doigts
- Espacement optimisé pour le tactile
- Texte redimensionné pour la lisibilité
- Navigation simplifiée

### Gestes Tactiles

```
Tap simple : Activation des boutons
Tap long : (à venir) Menu contextuel
Pinch : Zoom sur le timecode (à venir)
Swipe : (à venir) Navigation rapide
```

### Orientation

#### Portrait 📱
```
Layout vertical :
- Timecode centré en haut
- Contrôles empilés
- Configuration en bas
```

#### Paysage 📱↩️
```
Layout horizontal :
- Timecode centré
- Contrôles à gauche
- Configuration à droite
```

## 🎯 Workflows Professionnels

### Workflow Post-Production

```
1. 📋 Préparation
   - Identifier le framerate projet
   - Noter le timecode de début requis
   - Préparer feuille de notation

2. ⚙️ Configuration
   - Format : HH:MM:SS:FF
   - Framerate : Selon projet (ex: 25 fps)
   - Départ : Timecode début programme

3. 🎬 Utilisation
   - Démarrer synchronisé avec lecture source
   - Noter IN/OUT points
   - Utiliser Pause pour marques précises
   - Reset pour nouveaux segments

4. 📝 Documentation
   - Exporter liste timecodes (manuel)
   - Organiser par séquences
   - Partager avec équipe montage
```

### Workflow Live/Streaming

```
1. 🎥 Préparation
   - Synchroniser avec horloge diffusion
   - Configurer framerate diffusion
   - Tester avant direct

2. 📡 Direct
   - Démarrer exact début émission
   - Surveiller continuité timecode
   - Noter événements importants
   - Coordination régie/production

3. 📊 Post-Direct
   - Arrêter fin émission
   - Documenter timeline
   - Archiver timecodes segments
```

### Workflow Formation/Éducation

```
1. 🎓 Préparation Cours
   - Format simple HH:MM:SS
   - Départ à 00:00:00
   - Prévoir pauses/chapitres

2. 📚 Pendant Cours
   - Démarrer début session
   - Marquer chapitres/sections
   - Pause pour questions
   - Noter moments clés

3. ✏️ Post-Formation
   - Créer index temporel
   - Découper en segments
   - Faciliter navigation replay
```

## 🔧 Conseils et Astuces

### Précision Maximale

```
✅ Utiliser format FF quand nécessaire
✅ Configurer framerate exact
✅ Démarrer synchronisé avec source
✅ Éviter navigateur en arrière-plan (performance)
✅ Fermer onglets inutiles (ressources)
```

### Performances Optimales

```
✅ Navigateur moderne (Chrome, Firefox, Safari récents)
✅ Connexion stable (pas d'interruptions réseau)
✅ RAM suffisante (4GB+ recommandé)
✅ Processeur décent (éviter très anciens PC)
```

### Compatibilité

#### Navigateurs Supportés
- ✅ **Chrome** 90+ (recommandé)
- ✅ **Firefox** 88+
- ✅ **Safari** 14+
- ✅ **Edge** 90+
- ⚠️ **Internet Explorer** non supporté

#### Systèmes Supportés
- ✅ **Windows** 10/11
- ✅ **macOS** 10.15+
- ✅ **Linux** (distributions récentes)
- ✅ **iOS** 14+
- ✅ **Android** 8+

## ❓ FAQ

### Questions Fréquentes

**Q: Le timecode dérive-t-il sur de longues sessions ?**
R: Non, le calcul est basé sur timestamp système, garantissant la précision.

**Q: Peut-on utiliser plusieurs timecodes simultanément ?**
R: Actuellement non, une seule instance par navigateur. Ouvrir plusieurs onglets pour plusieurs timecodes.

**Q: L'application fonctionne-t-elle hors ligne ?**
R: Partiellement. Une fois chargée, elle fonctionne sans réseau. Le thème peut nécessiter rechargement.

**Q: Comment exporter les timecodes notés ?**
R: Actuellement manuel. Fonctionnalité d'export prévue dans futures versions.

**Q: Le framerate affecte-t-il la performance ?**
R: Non, le calcul des frames est optimisé et n'impacte pas les performances.

---

🎯 **Astuce Pro** : Bookmarquez cette page pour référence rapide pendant vos sessions !



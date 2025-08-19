# ⚡ Guide de Référence Rapide

Référence express pour une utilisation immédiate du Générateur de Timecode.

## 🚀 Démarrage Ultra-Rapide

### Installation & Lancement (2 minutes)
```bash
# Cloner et installer
git clone [votre-repo] && cd proto
npm install

# Lancer en local
npm run dev
# → http://localhost:3000
```

### Déploiement Render (5 minutes)
```bash
# 1. Push sur GitHub
git add . && git commit -m "ready" && git push

# 2. Sur render.com
- "New Web Service" → Connecter repo
- Configuration automatique via render.yaml
- Déployer ✅
```

## ⏱️ Utilisation Express

### Contrôles Essentiels
```
▶️ DÉMARRER → Lance le timecode
⏸️ PAUSE   → Met en pause (reprend où arrêté)
⏹️ STOP    → Arrête et remet au temps de départ  
🔄 RESET   → Remet tout à zéro
```

### Formats Rapides
```
HH:MM:SS     → Simple (web, audio)
HH:MM:SS:FF  → Avec frames (vidéo pro)
```

### Framerates Courants
```
24 fps → Cinéma
25 fps → TV Europe (PAL)
30 fps → TV USA (NTSC)
60 fps → Gaming/Smooth
```

## 🌓 Thèmes Express

### Basculement Rapide
```
Clic icône 🌓 (coin supérieur droit)
→ ☀️ Clair | 🌙 Sombre | 💻 Système
```

### Raccourcis Visuels
- **Mode jour** : Interface claire, contraste élevé
- **Mode nuit** : Interface sombre, réduit fatigue
- **Mode auto** : Suit l'heure système

## 🎯 Cas d'Usage Express

### 🎬 Montage Vidéo
```
1. Format: HH:MM:SS:FF
2. FPS: Selon projet (25/30 fps usually)
3. Départ: Timecode début programme
4. ▶️ Démarrer avec lecture source
5. Noter IN/OUT points
```

### 🎵 Audio/Podcast
```
1. Format: HH:MM:SS (simple)
2. Départ: 00:00:00
3. ▶️ Démarrer avec enregistrement
4. Marquer chapitres/événements
```

### 📺 Live/Streaming
```
1. Format: HH:MM:SS:FF
2. FPS: 30 fps (streaming)
3. Départ: Heure diffusion
4. ▶️ Sync avec début émission
```

## 🔧 Configuration Rapide

### Temps de Départ Personnalisé
```
Heures: [01] Minutes: [30] Secondes: [00]
→ Démarre à 01:30:00
```

### Validation Auto
- Heures: 0-∞
- Minutes: 0-59 (auto-correction)
- Secondes: 0-59 (auto-correction)

## 📱 Mobile/Tablette

### Interface Adaptée
- ✅ Boutons tactiles agrandis
- ✅ Timecode redimensionné auto
- ✅ Layout responsive
- ✅ Même fonctionnalités

### Orientations
- **Portrait** : Layout vertical
- **Paysage** : Layout horizontal optimisé

## 🚨 Dépannage Express

### Problèmes Courants
```
❌ Timecode ne démarre pas
→ Vérifier bouton ▶️ cliqué

❌ Dérive temporelle
→ Rafraîchir page (F5)

❌ Thème ne change pas
→ Vider cache navigateur

❌ Interface cassée mobile
→ Utiliser navigateur récent
```

### Performance
```
✅ Chrome/Firefox/Safari récents
✅ 4GB+ RAM recommandé
✅ Éviter trop d'onglets ouverts
✅ Connexion stable
```

## 🌐 Compatibilité Express

### Navigateurs ✅
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### Systèmes ✅
- Windows 10/11
- macOS 10.15+
- Linux récent
- iOS 14+ / Android 8+

## 🔗 Liens Utiles

### Documentation
- **[Guide Complet](./index.md)** - Navigation complète
- **[Utilisation](./usage.md)** - Guide détaillé
- **[Déploiement](./deployment.md)** - Toutes plateformes

### Développement
- **[Architecture](./development.md)** - Code et contribution
- **[Thèmes](./themes.md)** - Personnalisation
- **[Config](./configuration.md)** - Paramètres avancés

## 📊 Mémo Technique

### Stack
```
Next.js 15 + React 19 + TypeScript
Tailwind CSS + Shadcn/UI
next-themes pour mode sombre
```

### Structure
```
proto/
├── app/           # Pages Next.js
├── components/    # Composants React  
├── docs/         # Documentation
└── public/       # Assets statiques
```

### Scripts NPM
```bash
npm run dev     # Développement
npm run build   # Build production
npm run start   # Serveur production
npm run lint    # Vérification code
```

## ⚡ Raccourcis Clavier (Futur)

### Prévus v1.1
```
ESPACE    → Play/Pause
ÉCHAP     → Stop
R         → Reset
T         → Toggle theme
F         → Fullscreen
```

## 📈 Features Prioritaires

### Version 1.1 (Prochaine)
- [ ] Raccourcis clavier
- [ ] Export timecodes (SRT, XML)
- [ ] Presets sauvegardés
- [ ] Mode plein écran

### Version 1.2
- [ ] Multi-timecodes
- [ ] Timeline visuelle
- [ ] Sync externe (MIDI)
- [ ] Templates custom

## 🎯 Tips Pro

### Précision Maximale
```
✅ Format HH:MM:SS:FF pour vidéo
✅ FPS exact du projet
✅ Sync précis au démarrage
✅ Éviter pause/reprises fréquentes
```

### Workflow Optimal
```
1. Config AVANT démarrage
2. Démarrer sync avec source
3. Noter points sans pauser
4. Reset pour nouvelles sections
```

### Performance
```
✅ Fermer onglets inutiles
✅ Navigateur à jour
✅ Éviter arrière-plan pendant usage
✅ Recharger si ralentissement
```

---

⚡ **Référence Ultra-Rapide** : Bookmark cette page pour un accès instantané à l'essentiel !



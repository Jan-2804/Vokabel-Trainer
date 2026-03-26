# 🧠 Anti-Optik Vokabel-Trainer

Latein-Vokabeltrainer mit Chaos-Formatierung für Lektion 14, 15 und die 4. Arbeit.

---

## 🚀 KOSTENLOS AUF VERCEL VERÖFFENTLICHEN

### Schritt 1: GitHub Repository erstellen

1. Gehe zu **github.com** und logge dich ein
2. Klicke auf **"New Repository"** (grüner Button)
3. Name: `vokabel-trainer`
4. Wähle **"Public"**
5. Klicke **"Create repository"**

### Schritt 2: Code hochladen

**Option A - Per Browser (einfachste):**
1. Entpacke die ZIP-Datei auf deinem PC
2. Gehe zu deinem neuen GitHub Repository
3. Klicke auf **"uploading an existing file"**
4. Ziehe alle Ordner und Dateien hinein (src, public, prisma, db, package.json, etc.)
5. Klicke **"Commit changes"**

**Option B - Per Git (falls installiert):**
```bash
# Entpacke die ZIP, dann im Ordner:
git init
git add .
git commit -m "Vokabel-Trainer"
git branch -M main
git remote add origin https://github.com/DEIN-USERNAME/vokabel-trainer.git
git push -u origin main
```

### Schritt 3: Auf Vercel deployen

1. Gehe zu **vercel.com**
2. Klicke **"Sign Up"** → wähle **"Continue with GitHub"**
3. Erlaube Vercel Zugriff auf deine GitHub Repositories
4. Klicke auf **"Add New..."** → **"Project"**
5. Wähle dein `vokabel-trainer` Repository
6. Klicke **"Deploy"** (nichts ändern!)
7. Warte ~2 Minuten
8. **FERTIG!** 🎉

Du erhältst einen Link wie: `https://vokabel-trainer.vercel.app`

---

## 💻 LOKAL AUSFÜHREN (ohne Internet)

```bash
# 1. Entpacke die ZIP
# 2. Öffne Terminal im Ordner
# 3. Installiere Dependencies:
npm install

# 4. Starte die App:
npm run dev

# 5. Öffne im Browser:
# http://localhost:3000
```

---

## 📚 Enthaltene Vokabeln

| Lektion | Theme | Anzahl |
|---------|-------|--------|
| 🏛️ Lektion 14 | Sturm & Action | 27 Vokabeln |
| 💰 Lektion 15 | Besitz & Meinung | 29 Vokabeln |
| ⚔️ 4. Arbeit | Die "Endgegner" | 21 Vokabeln |

**Gesamt: 77 Vokabeln + 22 Perfekt-Fallen**

---

## 🎮 Features

- **Anti-Optik Formatierung**: Jede Vokabel erscheint in zufälligem Design
- **BABO-CHECK**: Lösung auf Knopfdruck
- **Stammformen**: Perfekt/Genitiv direkt unter der Bedeutung
- **Perfekt-Fallen**: 15% Chance auf eine Überraschungsfalle
- **Statistik**: Verfolge deinen Erfolg

---

## ❓ Du willst die Vokabeln ändern?

Bearbeite die Datei `src/lib/vokabeln.ts` - dort sind alle Vokabeln definiert.

---

Viel Erfolg beim Lernen! 🧠🔥

#!/bin/bash

# ============================================
# 🚀 VOABEL-TRAINER AUF GITHUB PUSHEN
# ============================================
# Repository: https://github.com/Jan-2804/Vokabel-Trainer.git
# ============================================

echo "📁 Entpacke die ZIP-Datei 'vokabel-trainer.zip' in einen Ordner"
echo ""
echo "Dann öffne Terminal in diesem Ordner und führe diese Befehle aus:"
echo ""
echo "============================================"
echo ""

# Befehle anzeigen
cat << 'EOF'

# 1. Git initialisieren
git init

# 2. Alle Dateien hinzufügen
git add .

# 3. Ersten Commit erstellen
git commit -m "🎉 Anti-Optik Vokabel-Trainer - Lektion 14, 15 & 4. Arbeit"

# 4. Branch auf 'main' setzen
git branch -M main

# 5. Remote Repository hinzufügen
git remote add origin https://github.com/Jan-2804/Vokabel-Trainer.git

# 6. Auf GitHub pushen
git push -u origin main

EOF

echo ""
echo "============================================"
echo ""
echo "✅ Danach auf vercel.com gehen:"
echo "   1. 'Sign Up with GitHub'"
echo "   2. 'Add New Project'"
echo "   3. Repository 'Vokabel-Trainer' wählen"
echo "   4. 'Deploy' klicken"
echo ""
echo "🎉 FERTIG!"

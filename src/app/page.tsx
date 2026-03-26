'use client'

import { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { vokabeln, lektionen, perfektFallen, type Vokabel, type Lektion, type PerfektFalle } from '@/lib/vokabeln';
import { Shuffle, RotateCcw, Check, X, Skull, BookOpen, Zap, Target, AlertTriangle, ChevronRight, Sparkles } from 'lucide-react';

type SpielModus = 'menu' | 'training' | 'falle';

interface SpielZustand {
  modus: SpielModus;
  aktuelleVokabel: Vokabel | null;
  aktuelleFalle: PerfektFalle | null;
  angezeigteBedeutung: boolean;
  formatierungsIndex: number;
  beantwortet: boolean;
  letzteAntwortKorrekt: boolean | null;
  korrekt: number;
  falsch: number;
}

// Zufällige Formatierungs-Stile für Anti-Optik
const formatierungsStile = [
  { 
    stil: 'normal',
    css: 'text-4xl font-bold text-foreground',
    praefix: '',
    suffix: ''
  },
  { 
    stil: 'kursiv',
    css: 'text-4xl italic text-purple-600',
    praefix: '',
    suffix: ''
  },
  { 
    stil: 'gross',
    css: 'text-3xl font-black uppercase tracking-wider text-red-600',
    praefix: '',
    suffix: ''
  },
  { 
    stil: 'sonderzeichen',
    css: 'text-4xl font-bold text-orange-500',
    praefix: '~*',
    suffix: '*~'
  },
  { 
    stil: 'unterstrichen',
    css: 'text-4xl font-bold underline decoration-wavy decoration-green-500 text-green-600',
    praefix: '',
    suffix: ''
  },
  { 
    stil: 'durchgestrichen-shadow',
    css: 'text-4xl font-bold line-through text-blue-600 opacity-80',
    praefix: '»',
    suffix: '«'
  },
  { 
    stil: 'emoji-boost',
    css: 'text-4xl font-extrabold text-pink-500',
    praefix: '⚡',
    suffix: '⚡'
  },
  { 
    stil: 'code-style',
    css: 'text-3xl font-mono bg-gray-800 text-green-400 px-4 py-2 rounded-lg',
    praefix: '>',
    suffix: '<'
  },
  { 
    stil: 'spooky',
    css: 'text-4xl font-bold text-gray-700 tracking-[0.3em]',
    praefix: '☠️ ',
    suffix: ' ☠️'
  },
  { 
    stil: 'sparkle',
    css: 'text-4xl font-black text-yellow-500 drop-shadow-lg',
    praefix: '✨ ',
    suffix: ' ✨'
  },
  { 
    stil: 'boxed',
    css: 'text-3xl font-bold text-white bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-3 rounded-xl',
    praefix: '[',
    suffix: ']'
  },
  { 
    stil: 'messy',
    css: 'text-4xl font-bold text-red-500 rotate-1',
    praefix: '¿',
    suffix: '?'
  }
];

// Zufällige Motivations-Nachrichten
const motivationsNachrichten = [
  "🔥 STARK! Weiter so!",
  "💪 BOOM! Du rockst das!",
  "🎯 VOLLTREFFER!",
  "🚀 ABSOLUT RICHTIG!",
  "⭐ PERFEKT!",
  "🏆 MEISTERHAFT!",
  "💫 GENAU RICHTIG!",
  "🧠 KLUG KOPF!"
];

const fehlerNachrichten = [
  "😅 Nicht schlimm, versuch's nochmal!",
  "🔄 Fast! Näher dran!",
  "💡 Tipp: merk dir die Stammformen!",
  "🎓 Übung macht den Meister!",
  "🤔 War das ein Tippfehler?"
];

export default function VokabelTrainerApp() {
  const [ausgewaehlteLektionen, setAusgewaehlteLektionen] = useState<string[]>(['L14', 'L15', 'ARBEIT4']);
  const [zustand, setZustand] = useState<SpielZustand>({
    modus: 'menu',
    aktuelleVokabel: null,
    aktuelleFalle: null,
    angezeigteBedeutung: false,
    formatierungsIndex: 0,
    beantwortet: false,
    letzteAntwortKorrekt: null,
    korrekt: 0,
    falsch: 0
  });

  // Gefilterte Vokabeln basierend auf Auswahl
  const gefilterteVokabeln = vokabeln.filter(v => ausgewaehlteLektionen.includes(v.lektion));
  const gefilterteFallen = perfektFallen.filter(f => ausgewaehlteLektionen.includes(f.lektion));

  // Zufällige Formatierung wählen
  const waehleZufaelligeFormatierung = useCallback(() => {
    return Math.floor(Math.random() * formatierungsStile.length);
  }, []);

  // Neue Vokabel ziehen
  const zieheNeueVokabel = useCallback(() => {
    if (gefilterteVokabeln.length === 0) return;
    
    // 15% Chance auf eine Falle
    const istFalle = Math.random() < 0.15;
    
    if (istFalle && gefilterteFallen.length > 0) {
      const zufaelligeFalle = gefilterteFallen[Math.floor(Math.random() * gefilterteFallen.length)];
      setZustand(prev => ({
        ...prev,
        modus: 'falle',
        aktuelleFalle: zufaelligeFalle,
        aktuelleVokabel: null,
        angezeigteBedeutung: false,
        formatierungsIndex: waehleZufaelligeFormatierung(),
        beantwortet: false,
        letzteAntwortKorrekt: null
      }));
    } else {
      const zufaelligeVokabel = gefilterteVokabeln[Math.floor(Math.random() * gefilterteVokabeln.length)];
      setZustand(prev => ({
        ...prev,
        modus: 'training',
        aktuelleVokabel: zufaelligeVokabel,
        aktuelleFalle: null,
        angezeigteBedeutung: false,
        formatierungsIndex: waehleZufaelligeFormatierung(),
        beantwortet: false,
        letzteAntwortKorrekt: null
      }));
    }
  }, [gefilterteVokabeln, gefilterteFallen, waehleZufaelligeFormatierung]);

  // Training starten
  const starteTraining = () => {
    if (ausgewaehlteLektionen.length === 0) return;
    setZustand(prev => ({
      ...prev,
      modus: 'training',
      korrekt: 0,
      falsch: 0
    }));
    zieheNeueVokabel();
  };

  // Zurück zum Menü
  const zurueckZumMenue = () => {
    setZustand({
      modus: 'menu',
      aktuelleVokabel: null,
      aktuelleFalle: null,
      angezeigteBedeutung: false,
      formatierungsIndex: 0,
      beantwortet: false,
      letzteAntwortKorrekt: null,
      korrekt: 0,
      falsch: 0
    });
  };

  // Lösung anzeigen
  const zeigeLoesung = () => {
    setZustand(prev => ({ ...prev, angezeigteBedeutung: true }));
  };

  // Antwort bewerten
  const bewerteAntwort = (istKorrekt: boolean) => {
    setZustand(prev => ({
      ...prev,
      beantwortet: true,
      letzteAntwortKorrekt: istKorrekt,
      korrekt: istKorrekt ? prev.korrekt + 1 : prev.korrekt,
      falsch: istKorrekt ? prev.falsch : prev.falsch + 1
    }));
    
    // Nach 1.5 Sekunden nächste Vokabel
    setTimeout(() => {
      zieheNeueVokabel();
    }, 1500);
  };

  // Lektion umschalten
  const toggleLektion = (lektionId: string) => {
    setAusgewaehlteLektionen(prev => 
      prev.includes(lektionId) 
        ? prev.filter(id => id !== lektionId)
        : [...prev, lektionId]
    );
  };

  // Aktuelle Formatierung
  const aktuelleFormatierung = formatierungsStile[zustand.formatierungsIndex];
  const gesamtAntworten = zustand.korrekt + zustand.falsch;
  const erfolgsquote = gesamtAntworten > 0 ? Math.round((zustand.korrekt / gesamtAntworten) * 100) : 0;

  // MENÜ ANSICHT
  if (zustand.modus === 'menu') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex flex-col">
        <div className="flex-1 flex items-center justify-center p-4">
          <Card className="w-full max-w-lg bg-white/10 backdrop-blur-lg border-white/20 shadow-2xl">
            <CardHeader className="text-center space-y-4">
              <div className="flex justify-center">
                <div className="p-4 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl shadow-lg">
                  <Skull className="w-12 h-12 text-white" />
                </div>
              </div>
              <CardTitle className="text-4xl font-black text-white tracking-tight">
                ANTI-OPTIK
              </CardTitle>
              <CardDescription className="text-xl text-purple-200 font-medium">
                Vokabel-Trainer mit Chaos-Garantie
              </CardDescription>
            </CardHeader>
            
            <CardContent className="space-y-6">
              {/* Lektions-Auswahl */}
              <div className="space-y-3">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-purple-400" />
                  Wähle deine Lektionen
                </h3>
                <div className="grid gap-3">
                  {lektionen.map((lektion: Lektion) => (
                    <div
                      key={lektion.id}
                      className={`flex items-center space-x-3 p-4 rounded-xl transition-all cursor-pointer ${
                        ausgewaehlteLektionen.includes(lektion.id)
                          ? 'bg-purple-600/40 border-2 border-purple-400'
                          : 'bg-white/5 border-2 border-transparent hover:bg-white/10'
                      }`}
                      onClick={() => toggleLektion(lektion.id)}
                    >
                      <Checkbox
                        id={lektion.id}
                        checked={ausgewaehlteLektionen.includes(lektion.id)}
                        onCheckedChange={() => toggleLektion(lektion.id)}
                        className="border-white/50 data-[state=checked]:bg-purple-500"
                      />
                      <Label htmlFor={lektion.id} className="cursor-pointer flex-1">
                        <span className="text-white font-semibold">{lektion.emoji} {lektion.name}</span>
                        <span className="text-purple-300 text-sm block">{lektion.beschreibung}</span>
                      </Label>
                      <Badge variant="secondary" className="bg-white/10 text-white">
                        {vokabeln.filter(v => v.lektion === lektion.id).length} Vok.
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>

              {/* Statistik */}
              {gefilterteVokabeln.length > 0 && (
                <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                  <span className="text-purple-200">Gewählte Vokabeln:</span>
                  <Badge className="bg-green-500/20 text-green-300 text-lg px-3 py-1">
                    {gefilterteVokabeln.length}
                  </Badge>
                </div>
              )}

              {/* Start Button */}
              <Button
                onClick={starteTraining}
                disabled={ausgewaehlteLektionen.length === 0}
                className="w-full py-6 text-xl font-bold bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 hover:from-orange-600 hover:via-red-600 hover:to-pink-600 text-white shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-[1.02]"
                size="lg"
              >
                <Zap className="w-6 h-6 mr-2" />
                TRAINING STARTEN
                <ChevronRight className="w-6 h-6 ml-2" />
              </Button>

              {/* Regeln */}
              <div className="text-center text-purple-300 text-sm space-y-1 pt-4 border-t border-white/10">
                <p className="font-semibold">🎮 Anti-Optik Regeln:</p>
                <p>• Zufällige Formatierung zerstört visuelles Gedächtnis</p>
                <p>• Fallen mit Perfekt-Formen überraschen dich</p>
                <p>• Lerne die BEDEUTUNG, nicht das Aussehen!</p>
              </div>
            </CardContent>
          </Card>
        </div>
        
        <footer className="p-4 text-center text-purple-400 text-sm">
          Marti-Fischer Style Vokabel-Trainer | L14, L15 & 4. Arbeit
        </footer>
      </div>
    );
  }

  // TRAINING ANSICHT
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex flex-col">
      {/* Header mit Statistik */}
      <header className="p-4 bg-black/30 backdrop-blur-sm">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <Button
            onClick={zurueckZumMenue}
            variant="ghost"
            className="text-white hover:bg-white/10"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Menü
          </Button>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Target className="w-5 h-5 text-green-400" />
              <span className="text-green-400 font-bold">{zustand.korrekt}</span>
            </div>
            <div className="flex items-center gap-2">
              <X className="w-5 h-5 text-red-400" />
              <span className="text-red-400 font-bold">{zustand.falsch}</span>
            </div>
            {gesamtAntworten > 0 && (
              <Badge className={`${erfolgsquote >= 70 ? 'bg-green-500' : erfolgsquote >= 50 ? 'bg-yellow-500' : 'bg-red-500'} text-white`}>
                {erfolgsquote}%
              </Badge>
            )}
          </div>
        </div>
        
        {gesamtAntworten > 0 && (
          <div className="max-w-2xl mx-auto mt-2">
            <Progress value={erfolgsquote} className="h-1" />
          </div>
        )}
      </header>

      {/* Hauptbereich */}
      <main className="flex-1 flex items-center justify-center p-4">
        <Card className="w-full max-w-xl bg-white/10 backdrop-blur-lg border-white/20 shadow-2xl overflow-hidden">
          <CardContent className="p-8 space-y-8">
            
            {/* FALLE MODUS */}
            {zustand.modus === 'falle' && zustand.aktuelleFalle && (
              <div className="text-center space-y-6">
                <div className="flex justify-center">
                  <div className="p-3 bg-red-500/20 rounded-full animate-pulse">
                    <AlertTriangle className="w-8 h-8 text-red-400" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Badge className="bg-red-500/30 text-red-200 border-red-500/50">
                    ⚠️ FALLE! Perfekt-Form erkannt!
                  </Badge>
                </div>

                {/* Perfekt-Form anzeigen */}
                <div className={aktuelleFormatierung.css}>
                  {aktuelleFormatierung.praefix}
                  {zustand.aktuelleFalle.perfekt}
                  {aktuelleFormatierung.suffix}
                </div>

                <p className="text-purple-300 text-lg">
                  Von welcher Grundform kommt dieses Perfekt?
                </p>

                {/* Lösung */}
                {zustand.angezeigteBedeutung && (
                  <div className="space-y-4 animate-in fade-in duration-300">
                    <div className="p-6 bg-gradient-to-r from-red-600 to-orange-600 rounded-xl">
                      <p className="text-white/70 text-sm mb-1">Grundform:</p>
                      <p className="text-4xl font-black text-white">
                        {zustand.aktuelleFalle.grundform}
                      </p>
                    </div>
                    <div className="p-4 bg-white/10 rounded-lg">
                      <p className="text-purple-200">
                        <span className="font-semibold">Bedeutung:</span> {zustand.aktuelleFalle.deutsch}
                      </p>
                    </div>
                  </div>
                )}

                {/* Buttons */}
                {!zustand.angezeigteBedeutung ? (
                  <Button
                    onClick={zeigeLoesung}
                    className="w-full py-4 text-lg font-bold bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600"
                  >
                    <Sparkles className="w-5 h-5 mr-2" />
                    Lösung zeigen
                  </Button>
                ) : (
                  <div className="grid grid-cols-2 gap-4">
                    <Button
                      onClick={() => bewerteAntwort(true)}
                      className="py-4 text-lg font-bold bg-green-600 hover:bg-green-700"
                    >
                      <Check className="w-5 h-5 mr-2" />
                      Richtig!
                    </Button>
                    <Button
                      onClick={() => bewerteAntwort(false)}
                      className="py-4 text-lg font-bold bg-red-600 hover:bg-red-700"
                    >
                      <X className="w-5 h-5 mr-2" />
                      Falsch
                    </Button>
                  </div>
                )}
              </div>
            )}

            {/* NORMALER TRAINING MODUS */}
            {zustand.modus === 'training' && zustand.aktuelleVokabel && (
              <div className="text-center space-y-6">
                {/* Lektions-Badge */}
                <div className="flex justify-center">
                  <Badge className="bg-purple-500/30 text-purple-200 border-purple-500/50">
                    {lektionen.find(l => l.id === zustand.aktuelleVokabel?.lektion)?.emoji} {lektionen.find(l => l.id === zustand.aktuelleVokabel?.lektion)?.name}
                  </Badge>
                </div>

                {/* Lateinisches Wort mit Anti-Optik Formatierung */}
                <div className="py-4">
                  <p className="text-purple-300 text-sm mb-2 uppercase tracking-wider">Lateinisch</p>
                  <div className={aktuelleFormatierung.css}>
                    {aktuelleFormatierung.praefix}
                    {zustand.aktuelleVokabel.latein}
                    {aktuelleFormatierung.suffix}
                  </div>
                  <p className="text-purple-400 text-sm mt-2">
                    ({zustand.aktuelleVokabel.typ})
                  </p>
                </div>

                {/* Deutsche Bedeutung (Babo-Check) */}
                {zustand.angezeigteBedeutung && (
                  <div className="space-y-4 animate-in fade-in duration-300">
                    <div className="p-6 bg-gradient-to-r from-green-600 to-teal-600 rounded-xl shadow-lg">
                      <p className="text-white/70 text-sm mb-1 uppercase tracking-wider">Deutsche Bedeutung</p>
                      <p className="text-4xl font-black text-white">
                        {zustand.aktuelleVokabel.deutsch}
                      </p>
                    </div>
                    
                    {/* Formen-Pflicht */}
                    <div className="p-4 bg-white/10 rounded-lg border border-white/20">
                      <p className="text-purple-300 text-sm uppercase tracking-wider mb-2">
                        📝 Stammformen
                      </p>
                      <p className="text-2xl font-bold text-yellow-300">
                        {zustand.aktuelleVokabel.formen}
                      </p>
                    </div>
                  </div>
                )}

                {/* Buttons */}
                {!zustand.angezeigteBedeutung ? (
                  <Button
                    onClick={zeigeLoesung}
                    className="w-full py-4 text-lg font-bold bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                  >
                    <Sparkles className="w-5 h-5 mr-2" />
                    BABO-CHECK! Lösung zeigen
                  </Button>
                ) : (
                  <div className="space-y-4">
                    {/* Feedback-Nachricht */}
                    {zustand.beantwortet && zustand.letzteAntwortKorrekt !== null && (
                      <div className={`p-3 rounded-lg ${zustand.letzteAntwortKorrekt ? 'bg-green-500/20 text-green-300' : 'bg-red-500/20 text-red-300'} animate-in fade-in`}>
                        {zustand.letzteAntwortKorrekt 
                          ? motivationsNachrichten[Math.floor(Math.random() * motivationsNachrichten.length)]
                          : fehlerNachrichten[Math.floor(Math.random() * fehlerNachrichten.length)]
                        }
                      </div>
                    )}
                    
                    {!zustand.beantwortet && (
                      <div className="grid grid-cols-2 gap-4">
                        <Button
                          onClick={() => bewerteAntwort(true)}
                          className="py-6 text-lg font-bold bg-green-600 hover:bg-green-700 shadow-lg"
                        >
                          <Check className="w-6 h-6 mr-2" />
                          RICHTIG!
                        </Button>
                        <Button
                          onClick={() => bewerteAntwort(false)}
                          className="py-6 text-lg font-bold bg-red-600 hover:bg-red-700 shadow-lg"
                        >
                          <X className="w-6 h-6 mr-2" />
                          FALSCH
                        </Button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Shuffle Button */}
            <div className="flex justify-center pt-4 border-t border-white/10">
              <Button
                onClick={zieheNeueVokabel}
                variant="outline"
                className="bg-white/5 border-white/20 text-white hover:bg-white/10"
              >
                <Shuffle className="w-4 h-4 mr-2" />
                Überspringen
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
      
      <footer className="p-4 text-center text-purple-400 text-sm">
        Anti-Optik Prinzip: Zerstöre das visuelle Gedächtnis, lerne die Bedeutung!
      </footer>
    </div>
  );
}

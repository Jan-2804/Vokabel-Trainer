// Vokabel-Daten für Lektion 14, 15 und 4. Arbeit
// "Anti-Optik" Vokabel-Trainer

export interface Vokabel {
  id: string;
  latein: string;
  deutsch: string;
  formen: string; // Perfekt bei Verben, Genitiv/Geschlecht bei Nomen
  typ: 'verb' | 'nomen' | 'adjektiv' | 'sonstig';
  lektion: string;
}

export interface Lektion {
  id: string;
  name: string;
  beschreibung: string;
  emoji: string;
}

export const lektionen: Lektion[] = [
  { id: 'L14', name: 'Lektion 14', beschreibung: 'Sturm & Action', emoji: '🏛️' },
  { id: 'L15', name: 'Lektion 15', beschreibung: 'Besitz & Meinung', emoji: '💰' },
  { id: 'ARBEIT4', name: '4. Arbeit', beschreibung: 'Die "Endgegner"', emoji: '⚔️' },
];

export const vokabeln: Vokabel[] = [
  // ============ LEKTION 14: Sturm & Action ============
  { id: 'L14-1', latein: 'tempestās', deutsch: 'der Sturm; das Wetter; die Zeit', formen: 'Gen: tempestātis, f.', typ: 'nomen', lektion: 'L14' },
  { id: 'L14-2', latein: 'caelum', deutsch: 'der Himmel; das Klima', formen: 'Gen: caelī, n.', typ: 'nomen', lektion: 'L14' },
  { id: 'L14-3', latein: 'cadere', deutsch: 'fallen; sinken', formen: 'Perf: cecidī', typ: 'verb', lektion: 'L14' },
  { id: 'L14-4', latein: 'hōra', deutsch: 'die Stunde', formen: 'Gen: hōrae, f.', typ: 'nomen', lektion: 'L14' },
  { id: 'L14-5', latein: '-que', deutsch: 'und (wird angehängt)', formen: '—', typ: 'sonstig', lektion: 'L14' },
  { id: 'L14-6', latein: 'oppidum', deutsch: 'die Stadt', formen: 'Gen: oppidī, n.', typ: 'nomen', lektion: 'L14' },
  { id: 'L14-7', latein: 'iter', deutsch: 'der Weg; die Reise; der Marsch', formen: 'Gen: itineris, n.', typ: 'nomen', lektion: 'L14' },
  { id: 'L14-8', latein: 'longus', deutsch: 'lang; lang andauernd', formen: 'longa, longum', typ: 'adjektiv', lektion: 'L14' },
  { id: 'L14-9', latein: 'parātus', deutsch: 'bereit', formen: 'parāta, parātum', typ: 'adjektiv', lektion: 'L14' },
  { id: 'L14-10', latein: 'cōnsistere', deutsch: 'stehen bleiben; sich hinstellen', formen: 'Perf: cōnstitī', typ: 'verb', lektion: 'L14' },
  { id: 'L14-11', latein: 'arbor', deutsch: 'der Baum', formen: 'Gen: arboris, f.', typ: 'nomen', lektion: 'L14' },
  { id: 'L14-12', latein: 'via', deutsch: 'der Weg; die Straße', formen: 'Gen: viae, f.', typ: 'nomen', lektion: 'L14' },
  { id: 'L14-13', latein: 'frangere', deutsch: '(zer)brechen', formen: 'Perf: frēgī', typ: 'verb', lektion: 'L14' },
  { id: 'L14-14', latein: 'offendere', deutsch: 'beleidigen; anstoßen', formen: 'Perf: offendī', typ: 'verb', lektion: 'L14' },
  { id: 'L14-15', latein: 'tollere', deutsch: 'hochheben; beseitigen; vernichten', formen: 'Perf: sustulī', typ: 'verb', lektion: 'L14' },
  { id: 'L14-16', latein: 'pōnere', deutsch: 'setzen; stellen; legen', formen: 'Perf: posuī', typ: 'verb', lektion: 'L14' },
  { id: 'L14-17', latein: 'nūllus', deutsch: 'kein', formen: 'nūlla, nūllum', typ: 'adjektiv', lektion: 'L14' },
  { id: 'L14-18', latein: 'membrum', deutsch: 'das (Mit-)Glied; der Körperteil', formen: 'Gen: membrī, n.', typ: 'nomen', lektion: 'L14' },
  { id: 'L14-19', latein: 'aperīre', deutsch: 'öffnen; aufdecken', formen: 'Perf: aperuī', typ: 'verb', lektion: 'L14' },
  { id: 'L14-20', latein: 'surgere', deutsch: 'aufstehen; sich erheben', formen: 'Perf: surrēxī', typ: 'verb', lektion: 'L14' },
  { id: 'L14-21', latein: 'sentīre', deutsch: 'fühlen; merken; meinen', formen: 'Perf: sēnsī', typ: 'verb', lektion: 'L14' },
  { id: 'L14-22', latein: 'mox', deutsch: 'bald', formen: '—', typ: 'sonstig', lektion: 'L14' },
  { id: 'L14-23', latein: 'haud', deutsch: 'nicht; ganz und gar nicht', formen: '—', typ: 'sonstig', lektion: 'L14' },
  { id: 'L14-24', latein: 'advenīre', deutsch: 'ankommen', formen: 'Perf: advēnī', typ: 'verb', lektion: 'L14' },
  { id: 'L14-25', latein: 'priusquam', deutsch: 'bevor', formen: '—', typ: 'sonstig', lektion: 'L14' },
  { id: 'L14-26', latein: 'tempus', deutsch: 'die Zeit; der Zeitpunkt', formen: 'Gen: temporis, n.', typ: 'nomen', lektion: 'L14' },
  { id: 'L14-27', latein: 'cibus', deutsch: 'die Speise; die Nahrung', formen: 'Gen: cibī, m.', typ: 'nomen', lektion: 'L14' },

  // ============ LEKTION 15: Besitz & Meinung ============
  { id: 'L15-1', latein: 'vester', deutsch: 'euer', formen: 'vestra, vestrum', typ: 'adjektiv', lektion: 'L15' },
  { id: 'L15-2', latein: 'noster', deutsch: 'unser', formen: 'nostra, nostrum', typ: 'adjektiv', lektion: 'L15' },
  { id: 'L15-3', latein: 'gravis', deutsch: 'schwer; wichtig; ernst', formen: 'gravis, grave', typ: 'adjektiv', lektion: 'L15' },
  { id: 'L15-4', latein: 'tuus', deutsch: 'dein', formen: 'tua, tuum', typ: 'adjektiv', lektion: 'L15' },
  { id: 'L15-5', latein: 'opīniō', deutsch: 'die Meinung; die Ansicht', formen: 'Gen: opīniōnis, f.', typ: 'nomen', lektion: 'L15' },
  { id: 'L15-6', latein: 'sē', deutsch: 'sich; mit sich; bei sich', formen: '—', typ: 'sonstig', lektion: 'L15' },
  { id: 'L15-7', latein: 'ācer', deutsch: 'heftig; hart; scharf', formen: 'ācris, ācre', typ: 'adjektiv', lektion: 'L15' },
  { id: 'L15-8', latein: 'facilis', deutsch: 'leicht; umgänglich', formen: 'facile', typ: 'adjektiv', lektion: 'L15' },
  { id: 'L15-9', latein: 'arcessere', deutsch: 'herbeirufen; holen; anklagen', formen: 'Perf: arcessīvī', typ: 'verb', lektion: 'L15' },
  { id: 'L15-10', latein: 'brevis', deutsch: 'kurz', formen: 'breve', typ: 'adjektiv', lektion: 'L15' },
  { id: 'L15-11', latein: 'vix', deutsch: 'kaum; mit Mühe', formen: '—', typ: 'sonstig', lektion: 'L15' },
  { id: 'L15-12', latein: 'fēlīx', deutsch: 'glücklich; erfolgreich', formen: 'Gen: fēlīcis', typ: 'adjektiv', lektion: 'L15' },
  { id: 'L15-13', latein: 'suus', deutsch: 'sein; ihr', formen: 'sua, suum', typ: 'adjektiv', lektion: 'L15' },
  { id: 'L15-14', latein: 'pro', deutsch: 'vor; für; anstelle von', formen: '—', typ: 'sonstig', lektion: 'L15' },
  { id: 'L15-15', latein: 'certus', deutsch: 'sicher; gewiss; zuverlässig', formen: 'certa, certum', typ: 'adjektiv', lektion: 'L15' },
  { id: 'L15-16', latein: 'pro certo habere', deutsch: 'sich sicher sein', formen: '—', typ: 'sonstig', lektion: 'L15' },
  { id: 'L15-17', latein: 'ambō', deutsch: 'beide', formen: 'ambae, ambō', typ: 'adjektiv', lektion: 'L15' },
  { id: 'L15-18', latein: 'meus', deutsch: 'mein', formen: 'mea, meum', typ: 'adjektiv', lektion: 'L15' },
  { id: 'L15-19', latein: 'grandis', deutsch: 'groß; bedeutend; großartig', formen: 'grande', typ: 'adjektiv', lektion: 'L15' },
  { id: 'L15-20', latein: 'praetereā', deutsch: 'außerdem', formen: '—', typ: 'sonstig', lektion: 'L15' },
  { id: 'L15-21', latein: 'clārus', deutsch: 'hell; klar; berühmt', formen: 'clāra, clārum', typ: 'adjektiv', lektion: 'L15' },
  { id: 'L15-22', latein: 'omnis', deutsch: 'jeder; ganz; (Pl.) alle', formen: 'omne', typ: 'adjektiv', lektion: 'L15' },
  { id: 'L15-23', latein: 'umerus', deutsch: 'die Schulter; der Oberarm', formen: 'Gen: umerī, m.', typ: 'nomen', lektion: 'L15' },
  { id: 'L15-24', latein: 'invenīre', deutsch: '(auf)finden; erfinden; entdecken', formen: 'Perf: invēnī', typ: 'verb', lektion: 'L15' },
  { id: 'L15-25', latein: 'aureus', deutsch: 'golden; aus Gold', formen: 'aurea, aureum', typ: 'adjektiv', lektion: 'L15' },
  { id: 'L15-26', latein: 'dolus', deutsch: 'die List', formen: 'Gen: dolī, m.', typ: 'nomen', lektion: 'L15' },
  { id: 'L15-27', latein: 'simulāre', deutsch: 'vortäuschen; so tun als ob', formen: 'Perf: simulāvī', typ: 'verb', lektion: 'L15' },
  { id: 'L15-28', latein: 'pōscere', deutsch: 'fordern; verlangen', formen: 'Perf: popōscī', typ: 'verb', lektion: 'L15' },
  { id: 'L15-29', latein: 'discēdere', deutsch: 'weggehen; verschwinden', formen: 'Perf: discessī', typ: 'verb', lektion: 'L15' },

  // ============ 4. ARBEIT: Die "Endgegner" ============
  { id: 'ARBEIT4-1', latein: 'periculum', deutsch: 'die Gefahr', formen: 'Gen: periculī, n.', typ: 'nomen', lektion: 'ARBEIT4' },
  { id: 'ARBEIT4-2', latein: 'scire', deutsch: 'wissen', formen: 'Perf: scivī', typ: 'verb', lektion: 'ARBEIT4' },
  { id: 'ARBEIT4-3', latein: 'reus', deutsch: 'der Angeklagte', formen: 'Gen: reī, m.', typ: 'nomen', lektion: 'ARBEIT4' },
  { id: 'ARBEIT4-4', latein: 'altus', deutsch: 'hoch; tief', formen: 'alta, altum', typ: 'adjektiv', lektion: 'ARBEIT4' },
  { id: 'ARBEIT4-5', latein: 'debere', deutsch: 'müssen; schulden', formen: 'Perf: debuī', typ: 'verb', lektion: 'ARBEIT4' },
  { id: 'ARBEIT4-6', latein: 'caput', deutsch: 'der Kopf', formen: 'Gen: capitis, n.', typ: 'nomen', lektion: 'ARBEIT4' },
  { id: 'ARBEIT4-7', latein: 'pulcher', deutsch: 'schön; hübsch', formen: 'pulchra, pulchrum', typ: 'adjektiv', lektion: 'ARBEIT4' },
  { id: 'ARBEIT4-8', latein: 'legere', deutsch: 'lesen', formen: 'Perf: lēgī', typ: 'verb', lektion: 'ARBEIT4' },
  { id: 'ARBEIT4-9', latein: 'cura', deutsch: 'die Sorge', formen: 'Gen: curae, f.', typ: 'nomen', lektion: 'ARBEIT4' },
  { id: 'ARBEIT4-10', latein: 'robustus', deutsch: 'stark', formen: 'robusta, robustum', typ: 'adjektiv', lektion: 'ARBEIT4' },
  { id: 'ARBEIT4-11', latein: 'mons', deutsch: 'der Berg', formen: 'Gen: montis, m.', typ: 'nomen', lektion: 'ARBEIT4' },
  { id: 'ARBEIT4-12', latein: 'parere', deutsch: 'gehorchen', formen: 'Perf: paruī', typ: 'verb', lektion: 'ARBEIT4' },
  { id: 'ARBEIT4-13', latein: 'urbs', deutsch: 'die Stadt', formen: 'Gen: urbis, f.', typ: 'nomen', lektion: 'ARBEIT4' },
  { id: 'ARBEIT4-14', latein: 'petere', deutsch: 'angreifen', formen: 'Perf: petīvī', typ: 'verb', lektion: 'ARBEIT4' },
  { id: 'ARBEIT4-15', latein: 'tempus', deutsch: 'die Zeit', formen: 'Gen: temporis, n.', typ: 'nomen', lektion: 'ARBEIT4' },
  { id: 'ARBEIT4-16', latein: 'opprimere', deutsch: 'überwältigen', formen: 'Perf: oppressī', typ: 'verb', lektion: 'ARBEIT4' },
  { id: 'ARBEIT4-17', latein: 'imponere', deutsch: 'auferlegen', formen: 'Perf: imposuī', typ: 'verb', lektion: 'ARBEIT4' },
  { id: 'ARBEIT4-18', latein: 'iterum', deutsch: 'wieder', formen: '—', typ: 'sonstig', lektion: 'ARBEIT4' },
  { id: 'ARBEIT4-19', latein: 'labor', deutsch: 'die Arbeit', formen: 'Gen: laboris, m.', typ: 'nomen', lektion: 'ARBEIT4' },
  { id: 'ARBEIT4-20', latein: 'vīs', deutsch: 'die Kraft', formen: 'Akk: vim / Abl: vī / Nom.Pl: virēs, f.', typ: 'nomen', lektion: 'ARBEIT4' },
  { id: 'ARBEIT4-21', latein: 'vir', deutsch: 'der Mann', formen: 'Gen: virī, m.', typ: 'nomen', lektion: 'ARBEIT4' },
];

// Perfekt-Formen für die "Fallen"
export interface PerfektFalle {
  perfekt: string;
  grundform: string;
  deutsch: string;
  lektion: string;
}

export const perfektFallen: PerfektFalle[] = [
  // Lektion 14
  { perfekt: 'cecidī', grundform: 'cadere', deutsch: 'fallen; sinken', lektion: 'L14' },
  { perfekt: 'cōnstitī', grundform: 'cōnsistere', deutsch: 'stehen bleiben; sich hinstellen', lektion: 'L14' },
  { perfekt: 'frēgī', grundform: 'frangere', deutsch: '(zer)brechen', lektion: 'L14' },
  { perfekt: 'offendī', grundform: 'offendere', deutsch: 'beleidigen; anstoßen', lektion: 'L14' },
  { perfekt: 'sustulī', grundform: 'tollere', deutsch: 'hochheben; beseitigen; vernichten', lektion: 'L14' },
  { perfekt: 'posuī', grundform: 'pōnere', deutsch: 'setzen; stellen; legen', lektion: 'L14' },
  { perfekt: 'aperuī', grundform: 'aperīre', deutsch: 'öffnen; aufdecken', lektion: 'L14' },
  { perfekt: 'surrēxī', grundform: 'surgere', deutsch: 'aufstehen; sich erheben', lektion: 'L14' },
  { perfekt: 'sēnsī', grundform: 'sentīre', deutsch: 'fühlen; merken; meinen', lektion: 'L14' },
  { perfekt: 'advēnī', grundform: 'advenīre', deutsch: 'ankommen', lektion: 'L14' },
  
  // Lektion 15
  { perfekt: 'arcessīvī', grundform: 'arcessere', deutsch: 'herbeirufen; holen; anklagen', lektion: 'L15' },
  { perfekt: 'invēnī', grundform: 'invenīre', deutsch: '(auf)finden; erfinden; entdecken', lektion: 'L15' },
  { perfekt: 'simulāvī', grundform: 'simulāre', deutsch: 'vortäuschen; so tun als ob', lektion: 'L15' },
  { perfekt: 'popōscī', grundform: 'pōscere', deutsch: 'fordern; verlangen', lektion: 'L15' },
  { perfekt: 'discessī', grundform: 'discēdere', deutsch: 'weggehen; verschwinden', lektion: 'L15' },
  
  // 4. Arbeit
  { perfekt: 'scivī', grundform: 'scire', deutsch: 'wissen', lektion: 'ARBEIT4' },
  { perfekt: 'debuī', grundform: 'debere', deutsch: 'müssen; schulden', lektion: 'ARBEIT4' },
  { perfekt: 'lēgī', grundform: 'legere', deutsch: 'lesen', lektion: 'ARBEIT4' },
  { perfekt: 'paruī', grundform: 'parere', deutsch: 'gehorchen', lektion: 'ARBEIT4' },
  { perfekt: 'petīvī', grundform: 'petere', deutsch: 'angreifen', lektion: 'ARBEIT4' },
  { perfekt: 'oppressī', grundform: 'opprimere', deutsch: 'überwältigen', lektion: 'ARBEIT4' },
  { perfekt: 'imposuī', grundform: 'imponere', deutsch: 'auferlegen', lektion: 'ARBEIT4' },
];

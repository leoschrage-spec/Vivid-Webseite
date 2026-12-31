// Alle Texte der Webseite an einem Ort.
// Platzhalter (mit [eckigen Klammern]) durch echte Angaben ersetzen.

export const site = {
  name: 'Vivid',
  slogan: 'Dein Leben, dein Erfolg, dein Tempo.',
  title: 'Vivid – Dein Leben, dein Erfolg, dein Tempo.',
  description:
    'Vivid ist dein Partner im Door-to-Door-Vertrieb für Telekommunikations- und Energieprodukte. Wir suchen Vertriebstalente und Projektpartner, die mit uns wachsen wollen.',
  email: 'hallo@vivid.example',
  jobsEmail: 'karriere@vivid.example',
  phone: '+49 000 0000000',
  address: '[Straße Nr.], [PLZ Ort]',
};

export const nav = [
  { label: 'Karriere', href: '#karriere' },
  { label: 'Für Partner', href: '#partner' },
  { label: 'Über uns', href: '#ueber-uns' },
  { label: 'Kontakt', href: '#kontakt' },
];

export const hero = {
  eyebrow: 'Door-to-Door-Vertrieb · Telekommunikation & Energie',
  headline: 'Dein Leben, dein Erfolg,',
  highlight: 'dein Tempo.',
};

// ---------- Verdienstrechner ----------
// ACHTUNG: Platzhalter-Werte! Vor dem Livegang durch echte Provisionen ersetzen.
export const calculator = {
  headline: ['Glasfaser verkaufen.', 'Geld verdienen.', 'So einfach ist das.'],
  commissionPerDeal: 50, // € pro Abschluss – PLATZHALTER
  deals: { min: 1, max: 10, default: 3, label: 'Abschlüsse pro Tag' },
  days: { min: 1, max: 6, default: 5, label: 'Tage pro Woche' },
  resultLabel: 'Dein mögliches Monatseinkommen',
  disclaimer: 'Beispielrechnung. Individuelle Ergebnisse variieren.',
  cta: { label: 'Jetzt bewerben', href: '#karriere' },
};

// ---------- Karriere ----------
export const career = {
  eyebrow: 'Karriere',
  headline: 'Starte bei Vivid durch',
  text:
    'Du bist kommunikativ, packst gerne an und willst selbst bestimmen, wie viel du verdienst? Dann bist du bei uns richtig – auch als Quereinsteiger:in.',
  benefits: [
    { icon: '€', title: 'Leistungsgerechte Vergütung', text: 'Dein Einsatz zahlt sich aus – mit attraktiven Provisionen ohne Obergrenze.' },
    { icon: '◷', title: 'Flexible Zeiteinteilung', text: 'Du bestimmst dein Tempo und gestaltest deine Arbeitszeit mit.' },
    { icon: '✦', title: 'Einarbeitung & Coaching', text: 'Professionelle Schulungen und erfahrene Teamleiter:innen an deiner Seite.' },
    { icon: '↗', title: 'Aufstiegschancen', text: 'Vom Vertrieb zur Teamleitung – bei uns zählt Leistung, nicht der Lebenslauf.' },
  ],
  // Bewährte Stellenbezeichnungen (Quelle: SHRS-Liste, Stand 17.10.2023)
  jobs: [
    { title: 'Kundenberater (m/w/d) im Außendienst', tags: ['Außendienst'] },
    { title: 'Vertriebsmitarbeiter (m/w/d) in Festanstellung im Vertrieb', tags: ['Festanstellung'] },
    { title: 'Außendienstmitarbeiter (m/w/d) im D2D als Quereinsteiger', tags: ['Door-to-Door', 'Quereinstieg'] },
    { title: 'Mitarbeiter (m/w/d) im Vertrieb', tags: ['Vertrieb'] },
    { title: 'Mitarbeiter im Vertrieb (m/w/d) – Quereinsteiger gesucht!', tags: ['Quereinstieg'] },
    { title: 'Quereinsteiger Vertrieb (m/w/d)', tags: ['Quereinstieg'] },
    { title: 'Quereinsteiger (m/w/d) im Direktvertrieb (Privatkunden)', tags: ['Direktvertrieb', 'Quereinstieg'] },
    { title: 'Führungskraft im Vertrieb – Quereinstieg möglich', tags: ['Führung', 'Quereinstieg'] },
    { title: 'Verkäufer im Direktvertrieb (Privatkunden) im Außendienst', tags: ['Direktvertrieb', 'Außendienst'] },
  ],
};

// ---------- Projektpartner ----------
export const partner = {
  eyebrow: 'Für Projektpartner',
  headline: 'Ihr Vertriebspartner an der Haustür',
  text:
    'Wir vermarkten Telekommunikations- und Energieprodukte direkt beim Endkunden – schnell, zuverlässig und mit messbaren Ergebnissen. Gemeinsam bringen wir Ihre Projekte in die Fläche.',
  services: [
    { icon: '◆', title: 'Flächenvermarktung', text: 'Gezielte Vermarktung in Ausbau- und Bestandsgebieten, z. B. für Glasfaser-Ausbau oder Strom- und Gastarife.' },
    { icon: '●', title: 'Geschulte Teams', text: 'Erfahrene, produktgeschulte Vertriebsteams, die Ihre Marke professionell vertreten.' },
    { icon: '▲', title: 'Transparentes Reporting', text: 'Regelmäßige Auswertungen zu Abschlüssen, Quoten und Gebietsfortschritt.' },
    { icon: '✓', title: 'Qualität & Compliance', text: 'Saubere Auftragsqualität und Einhaltung aller rechtlichen Vorgaben.' },
  ],
  cta: { label: 'Projekt anfragen', href: '#kontakt' },
};

// ---------- Über uns ----------
export const about = {
  headline: 'Über Vivid',
  text: [
    'Vivid steht für Energie, Ehrgeiz und echtes Miteinander. Wir sind ein Vertriebsteam, das an persönliche Beratung glaubt – direkt, ehrlich und auf Augenhöhe.',
    '[Ergänzen: Gründungsjahr, Standort(e), Regionen, in denen ihr aktiv seid.]',
  ],
  stats: [
    { value: '[XX]', label: 'Vertriebspartner:innen' },
    { value: '[XX.XXX]', label: 'Haushalte erreicht' },
    { value: '[X]', label: 'Regionen' },
  ],
};

// ---------- Bewerbungsablauf ----------
export const steps = [
  { title: 'Bewerben', text: 'Schick uns eine kurze Nachricht – ein Lebenslauf ist kein Muss.' },
  { title: 'Kennenlernen', text: 'Im persönlichen Gespräch klären wir deine Fragen und Ziele.' },
  { title: 'Einarbeitung', text: 'Du lernst Produkte, Gesprächsführung und dein Team kennen.' },
  { title: 'Durchstarten', text: 'Mit Coaching an deiner Seite gehst du in dein erstes Gebiet.' },
];

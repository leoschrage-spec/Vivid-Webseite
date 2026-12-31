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
};

// ---------- Ja/Nein-Frage ----------
// Beide Buttons öffnen vorerst eine E-Mail mit passendem Betreff.
export const quiz = {
  question: 'Hast du bereits Erfahrung im Vertrieb?',
  yes: { label: 'Ja', subject: 'Bewerbung – mit Vertriebserfahrung' },
  no: { label: 'Nein', subject: 'Bewerbung – Quereinstieg' },
};

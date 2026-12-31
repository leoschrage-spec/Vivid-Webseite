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

// ---------- Verdienstrechner ----------
// Provision und Reglerbereiche hier anpassen.
export const calculator = {
  headline: ['Glasfaser verkaufen.', 'Geld verdienen.'],
  commissionPerDeal: 150, // € pro Abschluss
  deals: { min: 2, max: 10, default: 2, label: 'Abschlüsse pro Tag' },
  days: { min: 1, max: 6, default: 5, label: 'Tage pro Woche' },
  resultLabel: 'Deine mögliche Provision pro Monat',
  disclaimer: 'Beispielrechnung für selbstständige Vertriebspartner. Individuelle Ergebnisse variieren.',
};

// ---------- Ja/Nein-Frage ----------
// Beide Buttons öffnen vorerst eine E-Mail mit passendem Betreff.
export const quiz = {
  question: 'Hast du bereits Erfahrung im Vertrieb?',
  yes: { label: 'Ja', subject: 'Bewerbung – mit Vertriebserfahrung' },
  no: { label: 'Nein', subject: 'Bewerbung – Quereinstieg' },
};

// ---------- So läuft's (4 Schritte) ----------
export const steps = [
  { title: 'Lernen', text: 'Wir bringen dir alles bei, bevor du an deiner ersten Tür klingelst. Vertriebserfahrung brauchst du nicht.' },
  { title: 'Klingeln', text: 'Du bekommst dein Gebiet. Du sprichst mit Menschen über Glasfaser und Energie.' },
  { title: 'Abschließen', text: 'Sie unterschreiben direkt – oder eben nicht. Dann geht’s zur nächsten Tür.' },
  { title: 'Verdienen', text: `Für jeden Abschluss bekommst du ${calculator.commissionPerDeal}\u00a0€ Provision.` },
];

// Alle Texte der Webseite an einem Ort.
// Platzhalter (mit [eckigen Klammern]) durch echte Inhalte ersetzen.

export const site = {
  name: 'Vivid',
  title: 'Vivid – [Kurzer Claim, z. B. „Ideen, die leuchten“]',
  description: '[Ein bis zwei Sätze, was Vivid anbietet – erscheint bei Google.]',
  email: 'hallo@vivid.example',
  phone: '+49 000 0000000',
  address: '[Straße Nr.], [PLZ Ort]',
};

export const nav = [
  { label: 'Leistungen', href: '#leistungen' },
  { label: 'Über uns', href: '#ueber-uns' },
  { label: 'Ablauf', href: '#ablauf' },
  { label: 'Kontakt', href: '#kontakt' },
];

export const hero = {
  eyebrow: '[Branche / Ort]',
  headline: 'Wir machen Ihre Ideen',
  highlight: '[lebendig].',
  text: '[Ein kurzer Absatz, der erklärt, was Vivid macht und für wen.]',
  primaryCta: { label: 'Kontakt aufnehmen', href: '#kontakt' },
  secondaryCta: { label: 'Leistungen ansehen', href: '#leistungen' },
};

export const services = [
  { icon: '✦', title: '[Leistung 1]', text: '[Kurze Beschreibung der Leistung und des Nutzens für Kund:innen.]' },
  { icon: '◆', title: '[Leistung 2]', text: '[Kurze Beschreibung der Leistung und des Nutzens für Kund:innen.]' },
  { icon: '●', title: '[Leistung 3]', text: '[Kurze Beschreibung der Leistung und des Nutzens für Kund:innen.]' },
];

export const about = {
  headline: 'Über Vivid',
  text: [
    '[Wer steckt hinter Vivid? Gründungsgeschichte, Werte, was euch unterscheidet.]',
    '[Zweiter Absatz: Erfahrung, Team, Region.]',
  ],
  stats: [
    { value: '[10+]', label: 'Jahre Erfahrung' },
    { value: '[100+]', label: 'Projekte' },
    { value: '[100 %]', label: 'Leidenschaft' },
  ],
};

export const steps = [
  { title: 'Kennenlernen', text: 'Wir besprechen Ihre Ziele in einem kostenlosen Erstgespräch.' },
  { title: 'Konzept', text: '[Was passiert in Schritt 2?]' },
  { title: 'Umsetzung', text: '[Was passiert in Schritt 3?]' },
  { title: 'Begleitung', text: '[Was passiert danach?]' },
];

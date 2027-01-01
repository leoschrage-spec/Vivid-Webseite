// Alle Texte der Webseite an einem Ort.
// Platzhalter (mit [eckigen Klammern]) durch echte Angaben ersetzen.

export const site = {
  name: 'Vivid',
  slogan: 'Dein Leben, dein Erfolg, dein Tempo.',
  title: 'Vivid – Dein Leben, dein Erfolg, dein Tempo.',
  description:
    'Vivid ist dein Partner im Door-to-Door-Verkauf für Telekommunikations- und Energieprodukte. Wir suchen Verkaufstalente und Projektpartner, die mit uns wachsen wollen.',
  email: 'hallo@vivid.example',
  jobsEmail: 'leoschrage905@gmail.com',
  // Adresse, an die das Bewerbungsformular gesendet wird (z. B. Formspree). Leer = Formular öffnet eine Mail.
  formEndpoint: 'https://api.web3forms.com/submit',
  // Öffentlicher Web3Forms-Schlüssel (kein Passwort): legt fest, dass Bewerbungen an jobsEmail gehen
  formKey: '1e71569b-0941-4178-a999-c1c35c20fd48',
  phone: '+49 000 0000000',
  address: '[Straße Nr.], [PLZ Ort]',
  // Verantwortlich im Sinne der DSGVO (für Impressum und Datenschutz)
  owner: '[Vollständiger Name bzw. Firma mit Rechtsform]',
};

// ---------- Verdienstrechner ----------
// Provision und Reglerbereiche hier anpassen.
export const calculator = {
  headline: ['Produkte verkaufen.', 'Geld verdienen.', 'Ganz simpel.'],
  commissionPerDeal: 150, // € pro Abschluss
  deals: { min: 2, max: 10, step: 1, default: 6, label: 'Abschlüsse pro Tag' },
  days: { min: 0, max: 25, step: 5, default: 15, label: 'Arbeitstage im Monat' },
  resultLabel: 'Deine mögliche Provision pro Monat',
  disclaimer: 'Beispielrechnung. Individuelle Ergebnisse variieren.',
};

// ---------- Ja/Nein-Frage ----------
// Beide Buttons öffnen vorerst eine E-Mail mit passendem Betreff.
export const quiz = {
  question: 'Hast du bereits Erfahrung im Verkauf?',
  yes: { label: 'Ja', subject: 'Bewerbung – mit Verkaufserfahrung' },
  no: { label: 'Nein', subject: 'Bewerbung – Quereinstieg' },
  // Zweiter Schritt nach „Nein“
  followUp: {
    fact: 'Unsere Führungskräfte erzielen 150 bis 200 Neukunden im Monat.',
    question: 'Traust du dir das zu?',
    yes: 'Ich traue mir das zu',
    no: 'Scheint unerreichbar',
  },
  // Nach „Ja“: Erfahrung in Jahren, dann was verkauft wurde (Mehrfachauswahl)
  years: { question: 'Wie viele Jahre Erfahrung?', options: ['1', '2', '3+'] },
  sold: {
    question: 'Was hast du verkauft?',
    options: ['Versicherungen', 'Glasfaser', 'Door-to-Door', 'Solar', 'Immobilien', 'Fundraising', 'Energie'],
    next: 'Weiter →',
  },
  back: '← Zurück',
  // Formular – kommt nach jeder Antwort
  // Kontaktdaten in drei Schritten
  form: {
    name: { intro: 'Wir sind Vivid. Du bist?', label: 'Name' },
    birthday: { intro: 'Wann hast du Geburtstag?', label: 'Geburtsdatum' },
    phone: { intro: 'Wir rufen dich an.', label: 'Telefon' },
    email: { intro: 'Wir schicken dir alles schriftlich per Mail.', label: 'E-Mail' },
    next: 'Weiter →',
    submit: 'Absenden',
    consent: 'Ich willige ein, dass meine Angaben zur Bearbeitung meiner Bewerbung verarbeitet und dafür über den Dienst Web3Forms (Server ggf. außerhalb der EU, z. B. USA) an Vivid übermittelt werden. Widerruf jederzeit per Mail möglich. Mehr in der',
    thanks: 'Danke. Wir rufen dich an.',
    sending: 'Wird gesendet …',
    failed: 'Senden hat nicht geklappt.',
    failedHint: 'Schick uns deine Daten einfach per Mail an',
    copy: 'Daten kopieren',
    copied: 'Kopiert',
    retry: 'Nochmal senden',
  },
};

// ---------- So läuft's (4 Schritte) ----------
export const steps = [
  { title: 'Lernen', text: 'Wir bringen dir alles bei, bevor du an deiner ersten Tür klingelst. Keine Verkaufserfahrung nötig.' },
  { title: 'Klingeln', text: 'Du bekommst ein Wohngebiet mit Leads. Du sprichst mit den Menschen dort.' },
  { title: 'Abschließen', text: 'Sie unterschreiben direkt – oder eben nicht. Dann geht’s zur nächsten Tür.' },
  { title: 'Ernten', text: 'Du verdienst Provision für jeden Vertrag, den du abschließt – plus Preise aus Wettbewerben den ganzen Sommer über.' },
];

// ---------- Hall of Fame ----------
// Foto als public/team/leo.jpg ablegen und `photo` darauf setzen.
export const spotlight = {
  visible: true,
  eyebrow: 'Hall of Fame',
  firstName: 'Leo',
  lastName: 'Schrage',
  amount: '2.371+',
  note: 'Neukunden · Lifetime.',
  facts: [
    { label: 'Gestartet mit', value: '18' },
    { label: 'Alter', value: '23' },
    { label: 'Erfahrung', value: '3,5 Jahre' },
  ],
  started: 'Gestartet als Sales Rep',
  photo: '/team/leo.jpg',
};

// ---------- Feste Leiste unten ----------
export const stickyCta = { label: 'Jetzt bewerben', href: '#bewerben' };
export const statsCta = { label: 'Jetzt Termin aussuchen' };

// ---------- Leitsatz (große Typo) ----------
export const statement = ['Dein Leben.', 'Deine Karriere.', 'Dein Tempo.'];

// ---------- Freiheit (Bilder unter dem Leitsatz) ----------
export const freedom = {
  text: 'Einen Sommer lang Vollgas geben, um dir einen Traum zu erfüllen – oder mit uns weiter wachsen. Es ist deine Entscheidung.',
  photos: [
    { src: '/lifestyle/chalet.jpg', alt: 'Chalet mit Pool in den Bergen' },
  ],
};

// ---------- Fragen (FAQ) ----------
export const faq: { title: string; items: { q: string; a: string; logo?: { src: string; alt: string } }[] } = {
  title: 'Fragen.',
  items: [
    {
      q: 'Brauche ich Verkaufserfahrung?',
      a: 'Nein. Unser Verkaufstraining gehört zu den besten in Deutschland. Wir bringen dir alles bei.',
      logo: { src: '/partner/shrs.png', alt: 'SHRS – Smart Human Resources Strategies' },
    },
    {
      q: 'Wann geht’s los?',
      a: 'Jeden Monat gibt es 2 Onboarding-Termine. Such dir einfach den aus, der dir am besten passt.',
    },
    {
      q: 'Was kostet mich das?',
      a: 'Nichts. Dein Training, deine Kleidung und alles, was du zum Arbeiten brauchst, bekommst du von uns. Wir erwarten nur dein Commitment.',
    },
    {
      q: 'Wie werde ich bezahlt?',
      a: 'Einmal im Monat – für jeden Abschluss, den du machst. Deine Provision wird dir direkt ausgezahlt.',
    },
  ],
};

// ---------- Abschluss (wie Riddmade „Learn to be …“) ----------
export const closing = {
  headline: ['Learn', 'to be', 'Vivid.'],
  sub: 'Neu bei Vivid? Bewirb dich hier – das nächste Onboarding ist schon diesen Monat.',
};

// ---------- Zahlen (schwarzer Abschnitt, zählen beim Scrollen hoch) ----------
export const stats = [
  { value: 2, suffix: '', label: 'Onboarding-Termine jeden Monat' },
];

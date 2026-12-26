// Zeitlich begrenzte Standort-Kampagnen («Tage der offenen Tür») je Standort (Slug aus standorte.ts). EINZIGE Quelle für Zeitraum und Texte.
// Unabhängig von allen seitenweiten Aktionen. Ablauf ohne manuelles Zutun, drei Ebenen mit demselben Zeitpunkt `bis`:
//   1. Build: nach `bis` wird kein Kampagnen-Markup mehr erzeugt.
//   2. Worker (functions/_middleware.js): ab `bis` werden [data-ow="on"] entfernt und [data-ow="off"] (regulärer Text) gezeigt.
//   3. Client (OeffnungswocheBanner.astro): dasselbe vor dem ersten Paint und in offenen Tabs.
// Angebot unverändert: TCM_CHECKIN (30 Minuten, gratis, ohne Behandlung) aus kontakt-angebote.mjs.
export const OEFFNUNGSWOCHEN = {
  bern: {
    id: 'bern_opening_week_2027',
    von: '2026-12-26T00:00:00+01:00',
    /** Exklusiv: aktiv bis und mit 10.01.2027, 23:59 (Europe/Zurich). */
    bis: '2027-01-11T00:00:00+01:00',
    /** Formularkarte, auf die alle Kampagnen-CTAs zeigen; Symbol und Akzentlinien (src/lib/oeffnungswoche.ts). */
    karte: 'anfrage-box', symbol: 'baer', linie: ['#C8102E', '#F4C95D'], kopfLinie: '#F4C95D',
    banner: {
      titel: 'Tage der offenen Tür in Bern',
      datum: '4.–10. Januar 2027',
      angebot: 'Kostenloser 30-Minuten-Kennenlerntermin',
      text: 'Lerne unsere neue Praxis in Bern persönlich kennen.',
      cta: 'Gratis Kennenlerntermin sichern',
    },
    hero: {
      eyebrow: 'Neueröffnung – Tage der offenen Tür',
      lead: 'Vom 4.–10. Januar 2027 laden wir dich herzlich ein, unsere neue TCM-Praxis in Bern im Rahmen eines kostenlosen 30-Minuten-Kennenlerntermins kennenzulernen.',
      /** Mobil kurz: Datum und Angebot stehen direkt darüber im Banner. */
      leadMobil: 'Lerne unsere neue TCM-Praxis mitten in der Berner Altstadt kennen.',
      cta: 'Gratis Kennenlerntermin sichern',
    },
    formular: {
      sub: 'Kostenloser 30-Minuten-Kennenlerntermin oder Ersttermin mit Behandlung. Termine nach Verfügbarkeit, wir melden uns persönlich.',
      titel: 'Dein kostenloser <em class="sgf-accent">Kennenlerntermin</em>',
      zeile: '30 Minuten gratis – exklusiv zur Neueröffnung unserer TCM-Praxis in Bern.',
      /** Gleiche vier Punkte wie regulär, nur kürzer. */
      punkte: ['TCM-Kurzcheck mit Zungen- und Pulsdiagnostik', 'Persönliche Beratung und Krankenkassen-Check', 'Anerkannte Therapeut:innen (EMR/ASCA)', 'Unverbindlich und ohne Behandlung'],
      submit: 'Gratis Kennenlerntermin anfragen',
      wunschzeit: 'Wunschzeit (optional)',
    },
    sticky: 'Gratis Kennenlerntermin',
  },
  // Bestehende Praxis: keine «Neueröffnung». Grün-weisse Linie nach den Kantonsfarben, Stiftskirche als Symbol.
  'st-gallen': {
    id: 'st_gallen_opening_week_2027',
    von: '2026-12-26T00:00:00+01:00',
    bis: '2027-01-11T00:00:00+01:00',
    karte: 'offer-form', symbol: 'stiftskirche', linie: ['#1FA85A', '#FFFFFF'], kopfLinie: '#5FD39A',
    banner: {
      titel: 'Tage der offenen Tür in St. Gallen',
      datum: '4.–10. Januar 2027',
      angebot: 'Kostenloser 30-Minuten-Kennenlerntermin',
      text: 'Lerne unsere TCM-Praxis in St. Gallen persönlich kennen.',
      /** Bis 640px einzeilig: der Ort steht direkt darüber im Titel. */
      textMobil: 'Lerne unsere TCM-Praxis persönlich kennen.',
      cta: 'Gratis Kennenlerntermin sichern',
    },
    hero: {
      eyebrow: 'Tage der offenen Tür · 4.–10. Januar 2027',
      lead: 'Persönliche TCM und Akupunktur am Oberen Graben, nahe dem Bahnhof St. Gallen. Lerne unsere Praxis während unserer Tage der offenen Tür persönlich kennen.',
      leadMobil: 'Am Oberen Graben, nahe dem Bahnhof. Lerne unsere Praxis jetzt persönlich kennen.',
      cta: 'Gratis Kennenlerntermin sichern',
    },
    formular: {
      sub: 'Kostenloser 30-Minuten-Kennenlerntermin (ohne Behandlung) oder Ersttermin mit Behandlung. Termine nach Verfügbarkeit, wir melden uns persönlich.',
      titel: 'Dein kostenloser <em class="sgf-accent">Kennenlerntermin</em>',
      zeile: '30 Minuten gratis – anlässlich unserer Tage der offenen Tür in St. Gallen.',
      punkte: ['TCM-Kurzcheck mit Zungen- und Pulsdiagnostik', 'Persönliche Beratung und Krankenkassen-Check', 'Anerkannte Therapeut:innen (EMR/ASCA)', 'Unverbindlich und ohne Behandlung'],
      submit: 'Gratis Kennenlerntermin anfragen',
      wunschzeit: 'Wunschzeit (optional)',
    },
    sticky: 'Gratis Kennenlerntermin',
  },
};

const t = (iso) => new Date(iso).getTime();
/** Aktive Kampagne eines Standorts oder undefined. */
export const oeffnungswoche = (slug, now = Date.now()) => {
  const k = OEFFNUNGSWOCHEN[slug];
  return k && now >= t(k.von) && now < t(k.bis) ? k : undefined;
};
/** Text mit regulärer Fassung (off) und Kampagnenfassung (on); ohne Kampagne nur die reguläre. */
export const owText = (off, on) => (on ? `<span data-ow="off" hidden>${off}</span><span data-ow="on">${on}</span>` : off);

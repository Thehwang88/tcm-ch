// Zeitlich begrenzte Standort-Kampagnen («Tage der offenen Tür») je Standort (Slug aus standorte.ts). EINZIGE Quelle für Zeitraum und Texte.
// Unabhängig von allen seitenweiten Aktionen. Ablauf ohne manuelles Zutun, drei Ebenen mit demselben Zeitpunkt `bis`:
//   1. Build: nach `bis` wird kein Kampagnen-Markup mehr erzeugt.
//   2. Worker (functions/_middleware.js): ab `bis` werden [data-ow="on"] entfernt und [data-ow="off"] (regulärer Text) gezeigt.
//   3. Client (OeffnungswocheBanner.astro): dasselbe vor dem ersten Paint und in offenen Tabs.
// Angebot unverändert: TCM_CHECKIN (30 Minuten, gratis, ohne Behandlung) aus kontakt-angebote.mjs.
// Gemeinsamer Zeitraum aller Kampagnen (einzige Quelle für Datum und Ende). Ein Standort nimmt teil, solange sein
// Eintrag unten steht; `aktiv: false` schaltet ihn einzeln ab, ein eigenes `von`/`bis` im Eintrag ginge vor.
export const ZEITRAUM = {
  /** Sichtbar ab sofort (Vorausbuchung); beworbener Zeitraum 28.12.2026 – 10.01.2027. */
  von: '2026-12-26T00:00:00+01:00',
  /** Exklusiv: aktiv bis und mit 10.01.2027, 23:59 (Europe/Zurich). */
  bis: '2027-01-11T00:00:00+01:00',
  datum: '28. Dezember 2026 – 10. Januar 2027',
  kurz: '28.12.2026 – 10.01.2027',
  en: '28 December 2026 – 10 January 2027',
};
const PUNKTE = ['TCM-Kurzcheck mit Zungen- und Pulsdiagnostik', 'Persönliche Beratung und Krankenkassen-Check', 'Anerkannte Therapeut:innen (EMR/ASCA)', 'Unverbindlich und ohne Behandlung'];
// Die drei Zürcher Standortseiten: eine Kampagne (Grossmünster, blau-weisse Linie), ortsbezogener Text je Seite.
const zuerich = (praxis, hero) => ({
  id: 'zurich_open_week_2027', ...ZEITRAUM,
  karte: 'anfrage-box', symbol: 'grossmuenster', linie: ['#FFFFFF', '#8EC5FF'], kopfLinie: '#FFFFFF',
  banner: {
    titel: 'Tage der offenen Tür in Zürich', datum: ZEITRAUM.datum, datumKurz: ZEITRAUM.kurz,
    angebot: 'Kostenloser 30-Minuten-Kennenlerntermin',
    text: `Lerne ${praxis} persönlich kennen.`,
    textMobil: 'Lerne die Praxis persönlich kennen.',
    cta: 'Gratis Kennenlerntermin sichern',
  },
  hero: { ...hero, cta: 'Gratis Kennenlerntermin sichern' },
  formular: {
    sub: 'Kostenloser 30-Minuten-Kennenlerntermin oder Ersttermin mit Behandlung. Termine nach Verfügbarkeit, wir melden uns persönlich.',
    titel: 'Dein kostenloser <em class="sgf-accent">Kennenlerntermin</em>',
    zeile: '30 Minuten gratis – anlässlich unserer Tage der offenen Tür in Zürich.',
    punkte: PUNKTE, submit: 'Gratis Kennenlerntermin anfragen', wunschzeit: 'Wunschzeit (optional)',
  },
  sticky: 'Gratis Kennenlerntermin',
});
export const OEFFNUNGSWOCHEN = {
  bern: {
    id: 'bern_opening_week_2027', ...ZEITRAUM,
    /** Formularkarte, auf die alle Kampagnen-CTAs zeigen; Symbol und Akzentlinien (src/lib/oeffnungswoche.ts). */
    karte: 'anfrage-box', symbol: 'baer', linie: ['#C8102E', '#F4C95D'], kopfLinie: '#F4C95D',
    banner: {
      titel: 'Tage der offenen Tür in Bern', datum: ZEITRAUM.datum, datumKurz: ZEITRAUM.kurz,
      angebot: 'Kostenloser 30-Minuten-Kennenlerntermin',
      // Bern eröffnet am 1. Januar 2027: Vorausbuchung ja, Termine erst ab Eröffnung.
      text: 'Jetzt Termin zur Neueröffnung ab Januar sichern.',
      cta: 'Gratis Kennenlerntermin sichern',
    },
    hero: {
      eyebrow: 'Neueröffnung – Tage der offenen Tür',
      lead: 'Unsere neue TCM-Praxis in Bern eröffnet im Januar 2027. Sichere dir schon jetzt deinen kostenlosen 30-Minuten-Kennenlerntermin: Termine ab der Eröffnung, nach Verfügbarkeit.',
      /** Mobil kurz: Datum und Angebot stehen direkt darüber im Banner. */
      leadMobil: 'Neue TCM-Praxis in der Berner Altstadt. Termine ab der Eröffnung im Januar 2027.',
      cta: 'Gratis Kennenlerntermin sichern',
    },
    formular: {
      sub: 'Kostenloser 30-Minuten-Kennenlerntermin oder Ersttermin mit Behandlung. Jetzt anfragen: Termine ab der Eröffnung im Januar 2027, nach Verfügbarkeit.',
      titel: 'Dein kostenloser <em class="sgf-accent">Kennenlerntermin</em>',
      zeile: '30 Minuten gratis – exklusiv zur Neueröffnung unserer TCM-Praxis in Bern. Termine ab Januar 2027.',
      /** Gleiche vier Punkte wie regulär, nur kürzer. */
      punkte: PUNKTE,
      submit: 'Gratis Kennenlerntermin anfragen',
      wunschzeit: 'Wunschzeit (optional)',
    },
    sticky: 'Gratis Kennenlerntermin',
  },
  // Bestehende Praxis: keine «Neueröffnung». Grün-weisse Linie nach den Kantonsfarben, Stiftskirche als Symbol.
  'st-gallen': {
    id: 'st_gallen_opening_week_2027', ...ZEITRAUM,
    karte: 'offer-form', symbol: 'stiftskirche', linie: ['#1FA85A', '#FFFFFF'], kopfLinie: '#5FD39A',
    banner: {
      titel: 'Tage der offenen Tür in St. Gallen', datum: ZEITRAUM.datum, datumKurz: ZEITRAUM.kurz,
      angebot: 'Kostenloser 30-Minuten-Kennenlerntermin',
      text: 'Lerne unsere TCM-Praxis in St. Gallen persönlich kennen.',
      /** Bis 640px einzeilig: der Ort steht direkt darüber im Titel. */
      textMobil: 'Lerne unsere TCM-Praxis persönlich kennen.',
      cta: 'Gratis Kennenlerntermin sichern',
    },
    hero: {
      eyebrow: `Tage der offenen Tür · ${ZEITRAUM.kurz}`,
      lead: 'Persönliche TCM und Akupunktur am Oberen Graben, nahe dem Bahnhof St. Gallen. Lerne unsere Praxis während unserer Tage der offenen Tür persönlich kennen.',
      leadMobil: 'Am Oberen Graben, nahe dem Bahnhof. Lerne unsere Praxis jetzt persönlich kennen.',
      cta: 'Gratis Kennenlerntermin sichern',
    },
    formular: {
      sub: 'Kostenloser 30-Minuten-Kennenlerntermin (ohne Behandlung) oder Ersttermin mit Behandlung. Termine nach Verfügbarkeit, wir melden uns persönlich.',
      titel: 'Dein kostenloser <em class="sgf-accent">Kennenlerntermin</em>',
      zeile: '30 Minuten gratis – anlässlich unserer Tage der offenen Tür in St. Gallen.',
      punkte: PUNKTE,
      submit: 'Gratis Kennenlerntermin anfragen',
      wunschzeit: 'Wunschzeit (optional)',
    },
    sticky: 'Gratis Kennenlerntermin',
  },
  'zuerich-bahnhofstrasse': zuerich('unsere TCM-Praxis an der Bahnhofstrasse', {
    eyebrow: `Tage der offenen Tür · ${ZEITRAUM.kurz}`,
    lead: 'Akupunktur und TCM mitten in Zürich City: unsere Praxis an der Bahnhofstrasse, im 1. OG. Lerne sie während unserer Tage der offenen Tür persönlich kennen.',
    leadMobil: 'Mitten in Zürich City, im 1. OG. Lerne unsere Praxis jetzt persönlich kennen.',
  }),
  'zuerich-oerlikon': zuerich('unsere TCM-Praxis in Zürich Oerlikon', {
    eyebrow: `Tage der offenen Tür · ${ZEITRAUM.kurz}`,
    lead: 'Akupunktur und TCM in Zürich Nord: unsere Praxis beim Bahnhof Oerlikon. Lerne sie während unserer Tage der offenen Tür persönlich kennen.',
    leadMobil: 'In Zürich Nord, beim Bahnhof Oerlikon. Lerne unsere Praxis jetzt persönlich kennen.',
  }),
  // Partnerpraxis: Betreiber bleibt im Hero-Label genannt.
  'zuerich-hoengg': zuerich('die Praxis Hwang in Zürich Höngg', {
    eyebrow: `Praxis Hwang Zürich Höngg · Tage der offenen Tür · ${ZEITRAUM.kurz}`,
    lead: 'TCM mit Zeit, Ruhe und echtem Zuhören. Lerne die Praxis während der Tage der offenen Tür persönlich kennen.',
    leadMobil: 'TCM mit Zeit, Ruhe und echtem Zuhören. Lerne die Praxis jetzt persönlich kennen.',
  }),
};

const t = (iso) => new Date(iso).getTime();
/** Aktive Kampagne eines Standorts oder undefined. */
export const oeffnungswoche = (slug, now = Date.now()) => {
  const k = OEFFNUNGSWOCHEN[slug];
  return k && k.aktiv !== false && now >= t(k.von) && now < t(k.bis) ? k : undefined;
};
/** Text mit regulärer Fassung (off) und Kampagnenfassung (on); ohne Kampagne nur die reguläre. */
export const owText = (off, on) => (on ? `<span data-ow="off" hidden>${off}</span><span data-ow="on">${on}</span>` : off);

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
  enKurz: '28 Dec 2026 – 10 Jan 2027',
};
const PUNKTE = ['TCM-Kurzcheck mit Zungen- und Pulsdiagnostik', 'Persönliche Beratung und Krankenkassen-Check', 'Anerkannte Therapeut:innen (EMR/ASCA)', 'Unverbindlich und ohne Behandlung'];
// Die drei Zürcher Standortseiten: eine Kampagne (Grossmünster, blau-weisse Linie), ortsbezogener Text je Seite.
const zuerich = (praxis, hero) => ({
  id: 'zurich_open_week_2027', sprache: 'de', ...ZEITRAUM,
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
// Dieselbe Zürcher Kampagne auf Seiten ausserhalb von /standorte/<slug>/ (Funnel, englische Seiten): Pfad → Kampagne.
// `seite` sagt dem Banner-Skript, wie die jeweilige Seite den Gratis-Termin vorwählt (Radio, Wunsch-Button oder Nachricht).
const zuerichEn = (clinic, hero, seite) => ({
  id: 'zurich_open_week_2027', sprache: 'en', ...ZEITRAUM,
  symbol: 'grossmuenster', linie: ['#FFFFFF', '#8EC5FF'], kopfLinie: '#FFFFFF',
  banner: {
    titel: 'Open Days in Zurich', datum: ZEITRAUM.en, datumKurz: ZEITRAUM.enKurz,
    angebot: 'Free 30-minute introductory consultation',
    text: `Discover ${clinic} and meet our team.`, textMobil: 'Discover our clinic and meet our team.',
    cta: 'Book your free consultation',
  },
  hero: { eyebrow: `Open Days · ${ZEITRAUM.enKurz}`, ...hero, cta: 'Book your free consultation' },
  formular: {
    titel: 'Your free introductory consultation',
    zeile: 'Enjoy a free 30-minute consultation during our Zurich Open Days. Appointments subject to availability.',
    submit: 'Request your free consultation',
  },
  sticky: 'Free consultation',
  seite,
});
const EN_WUNSCH = 'I would like a free 30-minute introductory consultation if available. ';
const enStandort = (slug, clinic, hero) => zuerichEn(clinic, hero, { ziel: '#appointment', wish: true, submit: `#en-location-form-${slug} .ev-btn__label` });
const funnelDe = zuerich('unsere TCM-Praxen in Zürich', {
  eyebrow: `Tage der offenen Tür · ${ZEITRAUM.kurz}`,
  lead: 'Drei Standorte in Zürich: Bahnhofstrasse, Oerlikon und Höngg. Lerne unsere Praxen während unserer Tage der offenen Tür persönlich kennen.',
  leadMobil: 'Lerne unsere Zürcher Praxen jetzt persönlich kennen.',
});
export const SEITEN = {
  // Startseite: nur ein gemeinsames Banner (ohne Regionalsymbole, je ein Button pro Standort, siehe ziele) und der Hinweis im Gratis-Angebot; Hero, H1 und Formular bleiben.
  '/': {
    id: 'tage_der_offenen_tuer_2027', sprache: 'de', nurBanner: true, ...ZEITRAUM,
    ohneSymbol: true, linie: ['#F4C95D', '#FFFFFF'], kopfLinie: '#F4C95D',
    banner: {
      titel: 'Tage der offenen Tür', datum: ZEITRAUM.datum, datumKurz: ZEITRAUM.kurz,
      angebot: 'Kostenloser 30-Minuten-Kennenlerntermin',
      text: 'Bern: Termine ab Januar.',
    },
    // Ein Button je Standort; erscheint nur, solange dessen eigene Kampagne (kampagne = Slug oder Pfad) läuft.
    ziele: [
      { name: 'Bern', ort: 'bern', href: '/standorte/bern/', kampagne: 'bern' },
      { name: 'St. Gallen', ort: 'st-gallen', href: '/standorte/st-gallen/', kampagne: 'st-gallen' },
      { name: 'Zürich', ort: 'zuerich', href: '/akupunktur-tcm-zuerich/', kampagne: '/akupunktur-tcm-zuerich/' },
    ],
    hinweis: 'Ohne Behandlung. Eine spätere Therapie wird regulär verrechnet. Tage der offenen Tür bis 10.01.2027 in Bern, St. Gallen und Zürich: Termine nach Verfügbarkeit, in Bern ab der Eröffnung im Januar 2027.',
    formular: {},
  },
  '/akupunktur-tcm-zuerich/': {
    ...funnelDe, karte: undefined,
    banner: { ...funnelDe.banner, textMobil: 'Lerne unsere Praxen persönlich kennen.' },
    seite: { ziel: '#zh-funnel', radio: 'zh-ta-checkin', sticky: '#stickyCta .sc-btn--form', submit: '[data-kf-huelle="zuerich-funnel"] button[type="submit"]' },
  },
  // Englische Startseite: nur das gemeinsame Banner mit je einem Button pro Standort (englische Zielseiten).
  '/en/': {
    id: 'tage_der_offenen_tuer_2027', sprache: 'en', nurBanner: true, ...ZEITRAUM,
    ohneSymbol: true, linie: ['#F4C95D', '#FFFFFF'], kopfLinie: '#F4C95D',
    banner: {
      titel: 'Open Days', datum: ZEITRAUM.en, datumKurz: ZEITRAUM.enKurz,
      angebot: 'Free 30-minute introductory consultation',
      text: 'Bern: appointments from January.',
    },
    ziele: [
      { name: 'Bern', ort: 'bern', href: '/en/locations/bern/', kampagne: 'bern' },
      { name: 'St. Gallen', ort: 'st-gallen', href: '/en/locations/st-gallen/', kampagne: 'st-gallen' },
      { name: 'Zurich', ort: 'zuerich', href: '/en/acupuncture-zurich/', kampagne: '/en/acupuncture-zurich/' },
    ],
    formular: {},
  },
  '/en/acupuncture-zurich/': zuerichEn('our TCM clinics in Zurich', {
    lead: 'Three locations in Zürich: Bahnhofstrasse, Oerlikon and Höngg. Discover our clinics during our open days, in English.',
    leadMobil: 'Discover our Zürich clinics during our open days.',
  }, { ziel: '#zh-funnel', msg: { sel: '#en-zurich-form [name="anliegen"]', text: EN_WUNSCH }, submit: '#en-zurich-form .ev-btn__label' }),
  // Englische Standortseiten: Hero-Text bleibt der reguläre aus locations-content.ts, ergänzt um einen Satz (ZurichClinicMirror).
  '/en/locations/zuerich-bahnhofstrasse/': enStandort('zuerich-bahnhofstrasse', 'our TCM clinic on Bahnhofstrasse', {}),
  '/en/locations/zuerich-oerlikon/': enStandort('zuerich-oerlikon', 'our TCM clinic in Zürich Oerlikon', {}),
  '/en/locations/zuerich-hoengg/': enStandort('zuerich-hoengg', 'Praxis Hwang in Zürich Höngg', { eyebrow: `Praxis Hwang · Partner practice · Open Days · ${ZEITRAUM.enKurz}` }),
};
const laeuft = (k, now) => { const t = (s) => new Date(s).getTime(); return k && k.aktiv !== false && now >= t(k.von) && now < t(k.bis) ? k : undefined; };
/** Laufende Kampagne einer Seite ausserhalb der Standortseiten (Pfad mit Schrägstrich am Ende). */
export const kampagneSeite = (pfad, now = Date.now()) => laeuft(SEITEN[pfad], now);
export const oeffnungswoche = (slug, now = Date.now()) => {
  const k = OEFFNUNGSWOCHEN[slug];
  return k && k.aktiv !== false && now >= t(k.von) && now < t(k.bis) ? k : undefined;
};
/** Text mit regulärer Fassung (off) und Kampagnenfassung (on); ohne Kampagne nur die reguläre. */
export const owText = (off, on) => (on ? `<span data-ow="off" hidden>${off}</span><span data-ow="on">${on}</span>` : off);

// Zeitlich begrenzte Eröffnungskampagnen je Standort (Slug aus standorte.ts). EINZIGE Quelle für Zeitraum und Texte.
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
    banner: {
      titel: 'Tage der offenen Tür in Bern',
      datum: '4.–10. Januar 2027',
      text: 'Entdecken Sie unsere neue TCM-Praxis in Bern und sichern Sie sich Ihren kostenlosen 30-Minuten-Kennenlerntermin.',
      cta: 'Jetzt gratis Termin sichern',
    },
    hero: {
      eyebrow: 'Neueröffnung – Tage der offenen Tür',
      lead: 'Vom 4.–10. Januar 2027 laden wir Sie herzlich ein, unsere neue TCM-Praxis in Bern im Rahmen eines kostenlosen 30-Minuten-Kennenlerntermins kennenzulernen.',
      /** Mobil kurz: Datum und Angebot stehen direkt darüber im Banner. */
      leadMobil: 'Lernen Sie unsere neue TCM-Praxis mitten in der Berner Altstadt kennen.',
      cta: 'Gratis Kennenlerntermin sichern',
    },
    formular: {
      sub: 'Kostenloser 30-Minuten-Kennenlerntermin oder Ersttermin mit Behandlung. Termine nach Verfügbarkeit, wir melden uns persönlich.',
      titel: 'Kostenloser 30-Minuten-<em class="sgf-accent">Kennenlerntermin</em>',
      anlass: 'Anlässlich unserer Tage der offenen Tür vom 4.–10. Januar 2027.',
      submit: 'Gratis Termin anfragen',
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

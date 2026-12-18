// Site-wide config shared by the Astro EN shell.
export const site = {
  name: 'TCM.ch',
  url: 'https://tcm.ch',
  email: 'termine@tcm.ch',
  whatsapp: '41775236122',
  // Versionierter Pfad statt ?v=: Social-Plattformen cachen Vorschauen pro URL.
  ogImage: 'https://tcm.ch/og/tcm-ch-og-blue-flag-2026-12.jpg',
  ogImageWidth: '1200',
  ogImageHeight: '630',
  ogImageType: 'image/jpeg',
  ogImageAlt: 'TCM.ch Kliniken – offizielles Logo mit Schweizer Flagge auf Google-Blue-Hintergrund',
  // Cloudflare Turnstile public sitekey (same as the DE SPA forms).
  turnstileSitekey: '0x4AAAAAADf8GZzWnvFzYvmx',
};

// Publicly promoted TCM.ch locations (historical Münzgasse slug redirects to Marktgasse).
export const standorte = [
  { id: 'zuerich-bahnhofstrasse', label: 'Zürich Bahnhofstrasse' },
  { id: 'zuerich-oerlikon', label: 'Zürich Oerlikon' },
  { id: 'zuerich-hoengg', label: 'Zürich Höngg' },
  { id: 'winterthur-marktgasse', label: 'Winterthur Marktgasse' },
  { id: 'frauenfeld', label: 'Frauenfeld' },
  { id: 'kreuzlingen', label: 'Kreuzlingen' },
  { id: 'st-gallen', label: 'St. Gallen' },
  { id: 'rorschach', label: 'Rorschach' },
  { id: 'wil', label: 'Wil' },
  { id: 'basel', label: 'Basel' },
  { id: 'bern', label: 'Bern' },
];

import { clinics, deStandortPath, enLocationPath, isRedirectedClinic } from './locations';
import { conditions, deConditionPath, enConditionPath } from './conditions';
import { therapies, deTherapyPath, enTherapyPath } from './therapies';

// ── ONE shared route-pair map (DE path -> EN path). Used for hreflang on both
// systems and for the DE/EN language switcher. Extend as routes get ported.
export const PAIR_MAP: Record<string, string> = {
  '/': '/en/',
  '/kontakt': '/en/contact',
  '/krankenkassen/': '/en/health-insurance-acupuncture',
  '/akupunktur-in-der-naehe/': '/en/acupuncture-near-me',
  '/akupunktur-tcm-zuerich/': '/en/acupuncture-zurich/',
  '/akupunktur-goldkueste/': '/en/acupuncture-gold-coast-zurich/',
  '/akupunktur-tcm-zug/': '/en/acupuncture-zug/',
  // Locations: DE /standorte(/<slug>) <-> EN /en/locations(/<slug>)
  '/standorte': '/en/locations/',
  ...Object.fromEntries(clinics.filter((c) => !isRedirectedClinic(c.id)).map((c) => [deStandortPath(c.id), enLocationPath(c.id)])),
  // Conditions: DE /beschwerden(/<slug>) <-> EN /en/conditions(/<slug>)
  '/beschwerden': '/en/conditions/',
  ...Object.fromEntries(conditions.map((c) => [deConditionPath(c.deSlug), enConditionPath(c.slug)])),
  // Therapies: DE /therapien(/<slug>) <-> EN /en/therapies(/<slug>)
  '/therapien': '/en/therapies/',
  ...Object.fromEntries(therapies.map((t) => [deTherapyPath(t.deSlug), enTherapyPath(t.slug)])),
};

// Reverse lookup (EN -> DE) derived from PAIR_MAP.
export const PAIR_MAP_EN: Record<string, string> = Object.fromEntries(
  Object.entries(PAIR_MAP).map(([de, en]) => [en, de]),
);

// EN twin for a DE path (trailing-slash tolerant). Returns the EN path with a trailing
// slash (canonical form), or null when the DE page has no built EN equivalent.
export function enTwinPath(dePath: string): string | null {
  const bare = dePath.replace(/\/$/, '');
  const en = PAIR_MAP[dePath] ?? PAIR_MAP[bare] ?? PAIR_MAP[bare + '/'];
  if (!en) return null;
  return en.endsWith('/') ? en : en + '/';
}

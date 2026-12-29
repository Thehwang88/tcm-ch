// Therapie-Fotokarten der Standortseiten: gleiche Karten wie «Wie wir behandeln.» auf der Startseite.
// Bild, Name, Reihenfolge und Kurztext kommen direkt aus home-body.html, damit beide Stellen nie auseinanderlaufen.
// Therapien, die dort fehlen (Kräuter, Massage, Moxibustion …), nutzen therapy-cards.ts.
import homeBody from '../data/home-body.html?raw';
import { therapyCards } from '../data/therapy-cards';

interface Foto { name: string; tagline: string; img: string; w: number; h: number; objectPos: string }
const home = new Map<string, Foto>();
for (const m of homeBody.matchAll(/<a class="svc-card reveal" href="\/therapien\/([^"/]+)\/"[\s\S]*?<img width="(\d+)" height="(\d+)"[^>]*? src="([^"]+)"[^>]*?object-position:([^"]+)"[\s\S]*?class="svc-name">([^<]+)<[\s\S]*?class="svc-tagline">([^<]+)</g))
  home.set(m[1], { w: +m[2], h: +m[3], img: m[4], objectPos: m[5], name: m[6], tagline: m[7] });
if (home.size !== 8) throw new Error('therapy-photo-cards: 8 Therapie-Karten in home-body.html erwartet, gefunden: ' + home.size);

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ARROW = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>';

export interface PhotoCardText { name?: string; tagline?: string; cta?: string; hreflang?: string }

/** Startseiten-Reihenfolge: zuerst die acht Startseiten-Therapien, danach die übrigen des Standorts. */
const sortHome = (slugs: readonly string[]) => [
  ...[...home.keys()].filter((s) => slugs.includes(s)),
  ...slugs.filter((s) => !home.has(s)),
];

const card = (slug: string, href: string, t: PhotoCardText = {}) => {
  const c = home.get(slug) ?? therapyCards[slug];
  if (!c) throw new Error('therapy-photo-cards: Karte ' + slug + ' fehlt');
  const name = esc(t.name ?? c.name);
  return '<a class="tfk-card" href="' + esc(href) + '"' + (t.hreflang ? ' hreflang="' + t.hreflang + '"' : '') + '>' +
    '<span class="tfk-photo"><img src="' + c.img + '" alt="' + name + '" width="' + c.w + '" height="' + c.h + '" loading="lazy" decoding="async" style="object-position:' + c.objectPos + '"></span>' +
    '<span class="tfk-body"><h3>' + name + '</h3><p>' + esc(t.tagline ?? c.tagline) + '</p>' +
    '<span class="tfk-cta">' + esc(t.cta ?? 'Mehr erfahren') + ' ' + ARROW + '</span></span></a>';
};

/** Acht Fotokarten sichtbar, der Rest als gleiche Karten im nativen Aufklapper. */
export function therapyPhotoCardsHtml(
  slugs: readonly string[],
  href: (slug: string) => string,
  opts: { moreId?: string; moreLabel?: string; text?: (slug: string) => PhotoCardText } = {},
): string {
  const all = sortHome(slugs).map((s) => card(s, href(s), opts.text?.(s)));
  const rest = all.slice(8);
  return '<div class="tfk-grid">' + all.slice(0, 8).join('') + '</div>' + (rest.length
    ? '<details class="sg-cro-more tfk-more"' + (opts.moreId ? ' id="' + opts.moreId + '"' : '') + '><summary>' + esc(opts.moreLabel ?? 'Weitere Therapien ansehen') + ' <span aria-hidden="true">+</span></summary><div class="tfk-grid">' + rest.join('') + '</div></details>'
    : '');
}

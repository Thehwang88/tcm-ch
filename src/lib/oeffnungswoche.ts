// Lokales Symbol und Formularkopf der Standort-Kampagnen (Texte, Zeitraum, Farben: src/data/oeffnungswoche.mjs).
// braunbaer.svg: Braunbär von Margot Michaud, CC0 (PhyloPic), kein Wappenbär. stiftskirche.svg: eigene Zeichnung der
// Doppelturmfassade der Stiftskirche St. Gallen, grossmuenster.svg: eigene Zeichnung der Grossmünster-Türme (keine Wappen, kein Behördenlogo).
import baer from '../data/braunbaer.svg?raw';
import stiftskirche from '../data/stiftskirche.svg?raw';
import grossmuenster from '../data/grossmuenster.svg?raw';
type Symbol = 'baer' | 'stiftskirche' | 'grossmuenster';
type Kampagne = { symbol: Symbol; symbole?: Symbol[]; kopfLinie: string; banner: { titel: string; datum: string; datumKurz?: string } };
// Breite × Höhe: Banner, Banner bis 640px, Banner bis 359px, Formularkopf, Formularkopf bis 389px.
const SYMBOLE = {
  baer: { svg: baer, g: [[74, 41], [54, 30], [45, 25], [50, 28], [42, 24]] },
  stiftskirche: { svg: stiftskirche, g: [[40, 52], [28, 36], [23, 30], [21, 28], [18, 24]] },
  grossmuenster: { svg: grossmuenster, g: [[42, 52], [29, 36], [24, 30], [22, 28], [19, 24]] },
};
export const owSymbol = (k: Kampagne, kopf = false) => {
  const { svg, g } = SYMBOLE[k.symbol], [w, h] = g[kopf ? 3 : 0], m = g[kopf ? 4 : 1], kl = g[kopf ? 4 : 2];
  return svg.replace('<svg ', `<svg class="${kopf ? 'ow-kopf-baer' : 'ow-baer'}" width="${w}" height="${h}" style="--mw:${m[0]}px;--mh:${m[1]}px;--kw:${kl[0]}px;--kh:${kl[1]}px" aria-hidden="true" focusable="false" `);
};
/** Startseite: mehrere Symbole nebeneinander. */
export const owSymbole = (k: Kampagne) => k.symbole ? `<span class="ow-syms">${k.symbole.map((s) => owSymbol({ ...k, symbol: s })).join('')}</span>` : owSymbol(k);
/** Kampagnenkopf über den Terminart-Tabs der Formularkarte. */
/** `frei`: Kopf ausserhalb der Standort-Formularkarte (Funnel, englische Seiten). */
export const owFormKopf = (k: Kampagne, frei = false) =>
  `<div class="ow-kopf${frei ? ' ow-kopf--s' : ''}${k.banner.titel.length > 30 ? ' ow-kopf--lang' : ''}" data-ow="on" style="--ow-k:${k.kopfLinie}">${owSymbol(k, true)}<p class="ow-kopf-t"><strong>${k.banner.titel}</strong> <span>${k.banner.datumKurz ?? k.banner.datum}</span></p></div>`;

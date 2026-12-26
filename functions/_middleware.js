// Canonical host enforcement: www.tcm.ch -> tcm.ch (301), preserving path + query.
// Cloudflare Pages _redirects only matches on path, not hostname, so host->host
// redirects must run here. All non-www requests pass straight through to the normal
// routing (static assets + the scoped /beschwerden|/therapien|/wissen functions).
import { OEFFNUNGSWOCHEN, SEITEN } from '../src/data/oeffnungswoche.mjs';

export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.hostname === 'www.tcm.ch') {
    url.hostname = 'tcm.ch';
    return new Response(null, { status: 301, headers: { Location: url.toString() } });
  }
  // Legacy junk paths outside the scoped section doorways -> 410 Gone (same body as those).
  // /suche: urlTemplate der WebSite-SearchAction der alten SPA (am 10.06.2026 entfernt, es gab nie
  // eine Suchseite). Google crawlt den Platzhalter /suche?q={search_term_string} weiter.
  // /sprechstunde: ärztliches Angebot nicht bestätigt (Arztprofil Platzhalter, KVG-Abrechnung unbelegt),
  // am 11.10.2026 stillgelegt. Bewusst 410 statt Redirect (keine Umleitung von Arzt-Suchen auf TCM).
  // Quelle (src/pages/sprechstunde.astro, src/data/sprechstunde-body.html) liegt in der Git-History.
  const GONE = new Set(['/SMS/online.html', '/Dhyana/Datenschutzerklaerung.pdf', '/suche', '/suche/', '/sprechstunde', '/sprechstunde/']);
  if (GONE.has(url.pathname)) {
    return new Response(
      "<!doctype html><meta charset=utf-8><title>Seite entfernt</title><p>Diese Seite existiert nicht mehr.",
      { status: 410, headers: { "content-type": "text/html; charset=utf-8" } }
    );
  }
  // Trailing-slash canonicalization: no-slash, extensionless paths -> 308 (permanent) to the
  // slash form. Replaces Cloudflare's default 307 so Google consolidates to the canonical.
  // Skip paths that _redirects already 301s (avoid a redirect chain); query string preserved.
  const REDIRECT_ROOTS = ['/krankenkasse', '/partnerpraxen', '/zuerich-longevity', '/standorte/winterthur', '/standorte/winterthur-muenzgasse', '/en/locations/winterthur-muenzgasse', '/standorte/volketswil', '/en/locations/volketswil', '/krankenkassen/css'];
  const lastSeg = url.pathname.slice(url.pathname.lastIndexOf('/') + 1);
  const isRedirectSrc = REDIRECT_ROOTS.some((r) => url.pathname === r || url.pathname.startsWith(r + '/'));
  if (!url.pathname.endsWith('/') && !lastSeg.includes('.') && !isRedirectSrc) {
    url.pathname += '/';
    return new Response(null, { status: 308, headers: { Location: url.toString() } });
  }
  const response = await context.next();
  // Public HTML must revalidate after deployment; otherwise stale header markup
  // can keep an obsolete appointment destination even when the JS is current.
  if (response.status === 200 && (context.request.method === 'GET' || context.request.method === 'HEAD') && /text\/html/i.test(response.headers.get('content-type') || '') && !/no-store/i.test(response.headers.get('cache-control') || '')) {
    const fresh = new Response(response.body, response);
    fresh.headers.set('Cache-Control', 'no-cache, must-revalidate');
    // Standortseite mit befristeter Eröffnungskampagne: ohne ETag, damit nach dem Ende kein 304 die alte Fassung im
    // Browser-Cache bestätigt; ab `bis` liefert der Worker die reguläre Fassung, auch ohne neuen Build.
    const kampagne = OEFFNUNGSWOCHEN[(url.pathname.match(/^\/standorte\/([a-z-]+)\/$/) || [])[1]] || (Object.hasOwn(SEITEN, url.pathname) ? SEITEN[url.pathname] : undefined);
    if (kampagne) {
      fresh.headers.delete('ETag');
      fresh.headers.delete('Last-Modified');
      if (Date.now() >= Date.parse(kampagne.bis)) {
        return new HTMLRewriter()
          .on('[data-ow="on"]', { element(e) { e.remove(); } })
          .on('[data-ow="off"]', { element(e) { e.removeAndKeepContent(); } })
          .on('[data-ow-cta]', { element(e) { e.removeAttribute('data-ow-cta'); } })
          .transform(fresh);
      }
    }
    return fresh;
  }
  return response;
}

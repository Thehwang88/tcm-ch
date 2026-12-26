// Gate: befristete Eröffnungskampagnen (src/data/oeffnungswoche.mjs). Nach `npm run build`: node scripts/test-oeffnungswoche.mjs
//  A. Statisch: Kampagnen-Markup nur auf der Seite mit aktiver Kampagne.  B. Worker (echte Middleware in workerd, simulierte Zeit):
//  bis zum Ende unverändert, ab `bis` reguläre Fassung ohne ETag.  C. Browser (simulierte Zeit): aktiv inkl. nach dem 31.12.,
//  Ablauf beim Laden und in offenem Tab, CTAs, Vorauswahl, genau ein Klick-Event, nie eine Conversion. Es wird nichts gesendet.
import fs from 'node:fs'; import path from 'node:path'; import http from 'node:http';
import puppeteer from 'puppeteer'; import { build } from 'esbuild'; import { Miniflare } from 'miniflare';
import { OEFFNUNGSWOCHEN, SEITEN, oeffnungswoche, kampagneSeite } from '../src/data/oeffnungswoche.mjs';
let fails = 0; const ok = (c, m) => { if (!c) fails++; console.log(`  ${c ? '✓' : '✗'} ${m}`); };
const DIST = path.resolve('dist');
const seite = (slug) => fs.readFileSync(path.join(DIST, 'standorte', slug, 'index.html'), 'utf8');
const imBuild = Object.keys(OEFFNUNGSWOCHEN).filter((s) => /data-ow="on"/.test(seite(s)));
// Funnel und englische Seiten (SEITEN): Pfad → dist-Datei.
const datei = (pfad) => pfad.slice(1) + 'index.html', html = (pfad) => fs.readFileSync(path.join(DIST, datei(pfad)), 'utf8');
const seitenImBuild = Object.keys(SEITEN).filter((p) => /data-ow="on"/.test(html(p)));

console.log('A. Umfang');
const mit = fs.readdirSync(DIST, { recursive: true }).map(String).filter((f) => f.endsWith('.html') && /data-ow=/.test(fs.readFileSync(path.join(DIST, f), 'utf8'))).map((f) => f.split(path.sep).join('/'));
ok(mit.sort().join() === [...imBuild.map((s) => `standorte/${s}/index.html`), ...seitenImBuild.map(datei)].sort().join(), `Kampagnen-Markup nur auf: ${mit.join(', ') || 'keiner Seite'}`);
for (const s of Object.keys(OEFFNUNGSWOCHEN)) if (oeffnungswoche(s)) ok(imBuild.includes(s), `${s}: laufende Kampagne ist im Build`);
for (const p of Object.keys(SEITEN)) if (kampagneSeite(p)) ok(seitenImBuild.includes(p), `${p}: laufende Kampagne ist im Build`);
ok(!mit.some((f) => /zh-advent|Adventswochen/.test(fs.readFileSync(path.join(DIST, f), 'utf8'))), 'keine frühere Dezember-Aktion neben der Kampagne');
if (!imBuild.length && !seitenImBuild.length) { console.log('Keine laufende Kampagne.'); process.exit(fails ? 1 : 0); }

const { outputFiles: [mw] } = await build({ stdin: { resolveDir: process.cwd(), contents: `import { onRequest } from './functions/_middleware.js';
  export default { async fetch(request) { const t = request.headers.get('x-now'), echt = Date.now; Date.now = () => Date.parse(t); try {
    const body = await request.text();
    const r = await onRequest({ request: new Request(request.url), next: async () => new Response(body, { headers: { 'content-type': 'text/html; charset=utf-8', etag: '"x"' } }) });
    return new Response(await r.text(), r); } finally { Date.now = echt; } } };` }, bundle: true, write: false, format: 'esm' });
const mf = new Miniflare({ modules: true, script: mw.text, compatibilityDate: '2026-06-01' });
const worker = async (slug, now, url = `/standorte/${slug}/`) => { const r = await mf.dispatchFetch('https://tcm.ch' + url, { method: 'POST', body: seite(slug), headers: { 'x-now': now } }); return [await r.text(), r.headers.get('etag')]; };
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.avif': 'image/avif', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => { let p = path.join(DIST, decodeURIComponent(q.url.split('?')[0])); if (p.endsWith(path.sep) || q.url.split('?')[0].endsWith('/')) p = path.join(p, 'index.html'); fs.readFile(p, (e, b) => { r.writeHead(e ? 404 : 200, { 'content-type': TYPES[path.extname(p)] || 'application/octet-stream' }); r.end(b); }); });
await new Promise((r) => srv.listen(0, r)); const BASE = `http://localhost:${srv.address().port}`;
const browser = await puppeteer.launch({ executablePath: process.env.CHROMIUM || undefined, args: ['--no-sandbox'] });
const pause = (ms) => new Promise((r) => setTimeout(r, ms));
// Reguläre Fassung je Standort (nach dem Ende): Sendebutton, ein Satz des regulären Angebots.
const STD = { submit: 'Gratis Check-in anfragen', text: 'Du entscheidest danach in Ruhe' };
const REG = { bern: STD, 'zuerich-bahnhofstrasse': STD, 'zuerich-oerlikon': STD, 'zuerich-hoengg': STD, 'st-gallen': { submit: 'Gratis Erstgespräch anfragen', text: 'Dein Erstgespräch ist gratis' } };
const NUR = (process.argv.find((a) => a.startsWith('--only=')) || '').slice(7); // lokal: ein Standort
const FREMD = '/standorte/basel/';

for (const slug of imBuild.filter((s) => !NUR || s === NUR)) {
  const reg = REG[slug]; if (!reg) { ok(false, `${slug}: REG-Eintrag im Test fehlt`); continue; }
  const k = OEFFNUNGSWOCHEN[slug], ende = Date.parse(k.bis), iso = (t) => new Date(t).toISOString();
  console.log(`B. Worker ${slug} (Ende ${k.bis})`);
  const [an, etagAn] = await worker(slug, iso(ende - 1000)); const [aus, etagAus] = await worker(slug, iso(ende));
  ok(an === seite(slug) && !etagAn, 'letzte Sekunde: Kampagne unverändert, kein ETag');
  ok(!/data-ow/.test(aus) && !aus.includes(k.id) && ![k.banner.titel, k.banner.angebot, k.hero.eyebrow, k.hero.cta, k.formular.zeile, k.formular.punkte[3], k.sticky].some((x) => aus.includes(x)) && !etagAus, 'ab Ende: kein Kampagnenrest im HTML, kein ETag');
  const [fremd, etagFremd] = await worker(slug, iso(ende), FREMD);
  ok(fremd === seite(slug) && etagFremd === '"x"', 'andere Standortseiten: Antwort unberührt');

  const open = async (now, w = 390) => {
    const p = await browser.newPage(); await p.setViewport({ width: w, height: 844 }); const err = []; p.on('pageerror', (e) => err.push(e.message)); p.err = err; p.posts = 0;
    await p.setRequestInterception(true); p.on('request', (r) => { if (r.method() === 'POST') p.posts++; r.url().startsWith(BASE) && r.method() === 'GET' ? r.continue() : r.abort(); });
    if (now) await p.evaluateOnNewDocument((t) => { const D = Date, off = t - D.now(); window.Date = class extends D { constructor(...a) { a.length ? super(...a) : super(D.now() + off); } static now() { return D.now() + off; } }; }, now);
    await p.goto(`${BASE}/standorte/${slug}/`, { waitUntil: 'load' }); await pause(400); return p;
  };
  const lage = (p) => p.evaluate((karte) => { const v = (s) => { const e = document.querySelector(s); return !!e && e.getClientRects().length > 0; }; const box = document.getElementById(karte);
    const hero = document.querySelector('.lsr-hero'), nav = document.querySelector('#mainNav');
    return { banner: v('.ow-banner'), text: document.querySelector('main, body').innerText, cta: document.querySelector('[data-care-cta="hero-checkin"]').innerText.trim(), sticky: (document.querySelector('.scb-primary .scb-l1') || document.querySelector('.scb-primary')).textContent.trim(),
      submit: box.querySelector('[data-kf-submit]').textContent.trim(), kopf: v('#' + karte + ' .ow-kopf'), wz: box.querySelector('[name=wunschzeit]').placeholder, padTop: parseInt(getComputedStyle(hero).paddingTop), nav: nav.offsetHeight, ueber: document.documentElement.scrollWidth - innerWidth }; }, k.karte);
  const regulaer = (l) => !l.banner && !l.kopf && l.wz !== k.formular.wunschzeit && l.text.includes(reg.text) && l.cta.startsWith('30 Min. gratis Termin anfragen') && l.sticky.startsWith('Termin anfragen') && l.submit.startsWith(reg.submit) && l.padTop === l.nav && !/offenen Tür|Kennenlerntermin/.test(l.text);
  const aktiv = (l) => l.banner && l.kopf && l.wz === k.formular.wunschzeit && l.cta === k.hero.cta && l.sticky === k.sticky && l.submit.startsWith(k.formular.submit) && l.padTop === 0 && l.ueber <= 0 && [k.banner.titel, k.banner.angebot, k.banner.cta, k.formular.zeile, ...k.formular.punkte].every((x) => l.text.includes(x)) && [k.banner.text, k.banner.textMobil].some((x) => x && l.text.includes(x)) && [k.banner.datum, k.banner.datumKurz].some((x) => x && l.text.includes(x)) && !l.text.includes(reg.text);

  console.log(`C. Browser ${slug}`);
  await Promise.all([[0, 'heute', 1440], [Date.parse('2027-01-01T12:00:00+01:00'), 'nach dem Ende der globalen Aktion (01.01.2027)', 320], [ende - 60000, 'letzte Minute', 390]].map(async ([t, n, w]) => { const p = await open(t, w); ok(aktiv(await lage(p)) && !p.err.length, `aktiv ${n}, ${w}px${p.err.join(' ')}`); await p.close(); }));
  await Promise.all([320, 1440].map(async (w) => { const p = await open(ende, w); ok(regulaer(await lage(p)) && !p.err.length, `ab Ende: reguläre Seite ohne Worker, ${w}px`); await p.close(); }));
  { const p = await open(ende - 4000); const vor = aktiv(await lage(p)); await pause(4800); ok(vor && regulaer(await lage(p)), 'offener Tab schaltet am Ende selbst zurück'); await p.close(); }

  const klick = async (w, sel, name) => {
    const p = await open(0, w); if (name === 'mobile_sticky') { await p.evaluate(() => scrollTo({ top: document.documentElement.scrollHeight * 0.4, behavior: 'instant' })); await p.waitForSelector('.scb-bar.is-visible .scb-primary', { visible: true, timeout: 8000 }); await pause(700); }
    await p.evaluate((karte) => { const r = document.querySelector('#' + karte + ' input[name=terminart][value=behandlung]'); r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true })); window.dataLayer = window.dataLayer || []; window.__n = window.dataLayer.length; }, k.karte);
    await pause(200); await p.click(sel); await pause(1900);
    const r = await p.evaluate((karte) => { const c = document.getElementById(karte), q = c.getBoundingClientRect(), ev = window.dataLayer.slice(window.__n).filter((x) => x && x.event); const f = c.querySelector('input[name=telefon]').getBoundingClientRect();
      return { dialog: !!c.closest('dialog[open]'), top: q.top, sicht: q.top < innerHeight * .6 && q.bottom > 100 && f.height > 0, wahl: c.querySelector('input[name=terminart]:checked')?.value, frei: [...c.querySelectorAll('input[name=terminart]')].every((x) => !x.disabled), ort: c.getAttribute('data-kf-standort-id'), k: ev.filter((x) => x.event === 'kampagne_cta_click'), conv: ev.some((x) => /formular_senden|submit|generate_lead/.test(x.event)), pfad: location.pathname }; }, k.karte);
    ok(r.sicht && r.dialog === (name === 'hero') && r.wahl === 'checkin' && r.frei && r.ort === slug && r.k.length === 1 && r.k[0].cta_position === name && r.k[0].kampagne === k.id && !r.conv && !p.posts && !p.err.length && r.pfad === `/standorte/${slug}/`, `${w}px ${name}: Formular sichtbar, Gratis-Termin gewählt, 1 Klick-Event, keine Conversion`);
    await p.close();
  };
  for (const w of [320, 390]) for (const [s, n] of [['.ow-cta', 'banner'], ['[data-ow-cta="hero"]', 'hero'], ['.scb-primary', 'mobile_sticky']]) await klick(w, s, n);
  for (const [s, n] of [['.ow-cta', 'banner'], ['[data-ow-cta="hero"]', 'hero']]) await klick(1440, s, n);
}

// D. Funnel und englische Seiten: Worker-Ablauf, aktiv/abgelaufen im Browser, Banner-Klick wählt den Gratis-Termin vor.
for (const pfad of seitenImBuild.filter((p) => !NUR || p === NUR)) {
  const k = SEITEN[pfad], ende = Date.parse(k.bis), iso = (t) => new Date(t).toISOString(), quelle = html(pfad);
  console.log(`D. ${pfad}`);
  const w = async (now, url = pfad) => { const r = await mf.dispatchFetch('https://tcm.ch' + url, { method: 'POST', body: quelle, headers: { 'x-now': now } }); return [await r.text(), r.headers.get('etag')]; };
  const [an, etagAn] = await w(iso(ende - 1000)); const [aus, etagAus] = await w(iso(ende));
  ok(an === quelle && !etagAn, 'Worker letzte Sekunde: Kampagne unverändert, kein ETag');
  ok(!/data-ow/.test(aus) && !aus.includes(k.id) && ![k.banner.titel, k.banner.cta, k.hero?.cta, k.formular.zeile, k.formular.submit, k.hinweis].some((x) => x && aus.includes(x)) && !etagAus, 'Worker ab Ende: kein Kampagnenrest im HTML, kein ETag');
  if (k.nurBanner) { // Startseite: nur Banner und Hinweis; Hero, H1 und Formular bleiben.
    const seiteAuf = async (now, breite) => { const p = await browser.newPage(); await p.setViewport({ width: breite, height: 844 }); p.err = []; p.posts = 0; p.on('pageerror', (e) => p.err.push(e.message));
      await p.setRequestInterception(true); p.on('request', (r) => { if (r.method() === 'POST') p.posts++; r.url().startsWith(BASE) && r.method() === 'GET' ? r.continue() : r.abort(); });
      if (now) await p.evaluateOnNewDocument((t) => { const D = Date, off = t - D.now(); window.Date = class extends D { constructor(...a) { a.length ? super(...a) : super(D.now() + off); } static now() { return D.now() + off; } }; }, now);
      await p.goto(BASE + pfad, { waitUntil: 'load' }); await pause(400); return p; };
    const stand = (p) => p.evaluate(() => { const bn = document.querySelector('.ow-banner'), h = document.querySelector('#heroPatient, .lsr-hero'); return { banner: bn.getClientRects().length > 0, luecke: Math.round(h.getBoundingClientRect().top - bn.getBoundingClientRect().bottom), text: document.body.innerText, ueber: document.documentElement.scrollWidth - innerWidth }; });
    for (const breite of [320, 1440]) { const p = await seiteAuf(0, breite), l = await stand(p); ok(l.banner && l.luecke === 0 && l.ueber <= 0 && l.text.includes(k.banner.titel) && (!k.hinweis || l.text.includes(k.hinweis)) && !p.err.length, `aktiv ${breite}px: Banner direkt über dem Hero${k.hinweis ? ', Hinweis im Angebot' : ''}${p.err.join(' ')}`); await p.close(); }
    { const p = await seiteAuf(ende, 390), l = await stand(p); ok(!l.banner && !(k.hinweis && l.text.includes(k.hinweis)) && !p.err.length, 'ab Ende: reguläre Seite ohne Worker'); await p.close(); }
    { // Je Standort ein Button: richtige Zielseite, Kampagnen-Parameter bleiben, 1 Klick-Event mit Zielstandort, keine Conversion, keine Vorbelegung.
      const p = await browser.newPage(); await p.setViewport({ width: 390, height: 844 }); p.err = []; p.posts = 0; p.on('pageerror', (e) => p.err.push(e.message));
      await p.setRequestInterception(true); p.on('request', (r) => { if (r.method() === 'POST') p.posts++; r.url().startsWith(BASE) && r.method() === 'GET' ? r.continue() : r.abort(); });
      await p.goto(BASE + pfad + '?utm_source=test&gclid=abc&x=1', { waitUntil: 'load' }); await pause(400);
      const r = await p.evaluate(() => { window.dataLayer = window.dataLayer || []; document.addEventListener('click', (e) => { if (e.target.closest('.ow-ziele a')) e.preventDefault(); });
        const feld = document.querySelector('#home-contact-form [name="anliegen"]'), vor = feld ? feld.value : '', wahlVor = document.querySelector('#home-contact-form input[name=terminart]:checked')?.value;
        const bn = document.querySelector('.ow-banner'), as = [...document.querySelectorAll('.ow-ziele a')], t = as.map((a) => Math.round(a.getBoundingClientRect().top));
        return { hoehe: bn.offsetHeight, svg: bn.querySelectorAll('svg').length, zeile: t.every((y) => y === t[0]), klein: as.every((a) => a.offsetHeight >= 44 && a.scrollWidth <= a.clientWidth),
          ziele: as.map((a) => { const n = window.dataLayer.length; a.click(); const ev = window.dataLayer.slice(n).filter((x) => x && x.event), u = new URL(a.href);
            return { ort: a.dataset.owZiel, pfad: u.pathname, q: u.search, k: ev.filter((x) => x.event === 'kampagne_cta_click'), conv: ev.some((x) => /^(formular_senden|generate_lead|conversion|form_submit|form_submit_success)$/.test(x.event)) }; }),
          leer: (feld ? feld.value : '') === vor && document.querySelector('#home-contact-form input[name=terminart]:checked')?.value === wahlVor, y: scrollY, hash: location.hash }; });
      ok(r.ziele.length === k.ziele.length && r.ziele.every((z, i) => z.ort === k.ziele[i].ort && z.pfad === k.ziele[i].href && fs.existsSync(path.join(DIST, z.pfad, 'index.html')) && z.q === '?utm_source=test&gclid=abc'), `Ziele: ${r.ziele.map((z) => z.pfad + z.q).join(' ')}`);
      ok(r.ziele.every((z) => z.k.length === 1 && z.k[0].kampagne === k.id && z.k[0].cta_position === 'banner' && z.k[0].ziel_standort === z.ort && z.k[0].sprache === k.sprache && !z.conv) && !p.posts && !p.err.length, 'je Button 1 Klick-Event mit Zielstandort und Sprache, keine Conversion');
      ok(r.leer && r.y === 0 && !r.hash && r.svg === 0 && r.zeile && r.klein && r.hoehe <= 190, `390px: Formular unberührt, kein Sprung, drei Buttons in einer Zeile ohne Umbruch, Banner ${r.hoehe}px`); await p.close(); }
    continue;
  }
  const open = async (now, breite = 390) => {
    const p = await browser.newPage(); await p.setViewport({ width: breite, height: 844 }); p.err = []; p.posts = 0; p.on('pageerror', (e) => p.err.push(e.message));
    await p.setRequestInterception(true); p.on('request', (r) => { if (r.method() === 'POST') p.posts++; r.url().startsWith(BASE) && r.method() === 'GET' ? r.continue() : r.abort(); });
    if (now) await p.evaluateOnNewDocument((t) => { const D = Date, off = t - D.now(); window.Date = class extends D { constructor(...a) { a.length ? super(...a) : super(D.now() + off); } static now() { return D.now() + off; } }; }, now);
    await p.goto(BASE + pfad, { waitUntil: 'load' }); await pause(400); return p;
  };
  const lage = (p) => p.evaluate((s) => { const v = (e) => !!e && e.getClientRects().length > 0, q = (x) => document.querySelector(x), st = q(s.sticky || '.scb-bar .scb-primary');
    return { banner: v(q('.ow-banner')), kopf: v(q('.ow-kopf')), text: q('main, body').innerText, cta: q('.lsr-ctas a').innerText.trim(), sticky: st ? st.textContent.trim() : '', submit: q(s.submit).textContent.trim(), ueber: document.documentElement.scrollWidth - innerWidth,
      luecke: Math.round(q('.lsr-hero').getBoundingClientRect().top - q('.ow-banner').getBoundingClientRect().bottom) }; }, k.seite);
  for (const breite of [320, 1440]) { const p = await open(0, breite), l = await lage(p);
    ok(l.banner && l.kopf && l.cta === k.hero.cta && l.sticky === k.sticky && l.submit !== k.formular.submit && l.ueber <= 0 && l.luecke === 0 && [k.banner.titel, k.banner.angebot, ...(breite > 640 ? [k.formular.zeile] : [])].every((x) => l.text.includes(x)) && !p.err.length, `aktiv ${breite}px: Banner, Hero-Button, Formularkopf, Sticky; Sendebutton regulär bis zur Wahl${p.err.join(' ')}`); await p.close(); }
  { const p = await open(ende), l = await lage(p);
    ok(!l.banner && !l.kopf && l.cta !== k.hero.cta && l.sticky !== k.sticky && l.submit !== k.formular.submit && ![k.banner.titel, k.formular.zeile].some((x) => l.text.includes(x)) && !p.err.length, 'ab Ende: reguläre Seite ohne Worker'); await p.close(); }
  for (const [sel, name] of [['.ow-cta', 'banner'], ['[data-ow-cta="hero"]', 'hero']]) { const p = await open(0, 390);
    await p.evaluate(() => { window.dataLayer = window.dataLayer || []; window.__n = window.dataLayer.length; }); await p.click(sel); await pause(1800);
    const r = await p.evaluate((s) => { const z = document.querySelector(s.ziel).getBoundingClientRect(), ev = window.dataLayer.slice(window.__n).filter((x) => x && x.event), dlg = document.querySelector('dialog[open], .bs-open, [data-sheet-open]');
      return { sicht: (z.top < innerHeight * .7 && z.bottom > 80) || !!dlg, submit: document.querySelector(s.submit).textContent.trim(), k: ev.filter((x) => x.event === 'kampagne_cta_click'), conv: ev.some((x) => /^(formular_senden|form_submit|form_submit_success|generate_lead|conversion)$/.test(x.event)), pfad: location.pathname }; }, k.seite);
    ok(r.sicht && r.submit === k.formular.submit && r.k.length === 1 && r.k[0].cta_position === name && r.k[0].kampagne === k.id && r.k[0].sprache === k.sprache && !r.conv && !p.posts && !p.err.length && r.pfad === pfad, `390px ${name}: Formular erreicht, Gratis-Termin gewählt, 1 Klick-Event (${k.sprache}), keine Conversion${p.err.join(' ')}`); await p.close(); }
}
await browser.close(); srv.close(); await mf.dispose();
console.log(fails ? `${fails} Fehler` : 'OK'); process.exit(fails ? 1 : 0);

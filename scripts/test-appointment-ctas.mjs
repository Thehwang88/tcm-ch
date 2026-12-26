// Regression gate: every appointment CTA reaches its booking form (12/2026, Basel sticky-CTA bug).
// After `npm run build`: node scripts/test-appointment-ctas.mjs [--all] [--static] [--widths=320,390,1440] [--shard=1/4] [--only=/standorte/] [--json=out.json]
//  A. Static, ALL built pages: unique ids; every internal #anchor (same page and cross page) exists.
//  B. Browser (real mouse clicks, viewport geometry – never just the URL hash). Routes are discovered from dist/, so new
//     location pages are covered automatically: all location/funnel pages plus one page per other route family (--all: every page).
// No form is ever submitted: /api/* is mocked and counted, every external host is blocked.
import puppeteer from 'puppeteer'; import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const arg = (n) => { const a = process.argv.find((x) => x === `--${n}` || x.startsWith(`--${n}=`)); return a ? a.split('=')[1] ?? true : undefined; };
const DIST = path.resolve('dist');
const files = fs.readdirSync(DIST, { recursive: true }).map(String).filter((f) => f.endsWith('.html')).sort();
const routeOf = (f) => '/' + f.replaceAll(path.sep, '/').replace(/index\.html$/, '');
const html = new Map(files.map((f) => [routeOf(f), fs.readFileSync(path.join(DIST, f), 'utf8')]));
const strip = (h) => h.replace(/<(script|template)\b[\s\S]*?<\/\1>|<!--[\s\S]*?-->/g, '');
let fails = 0; const fail = (m) => { fails++; console.error('  ✗ ' + m); };

console.log(`A. Anchors and ids (${html.size} pages)`);
const ids = new Map();
for (const [u, h] of html) {
  const seen = new Set(), dup = new Set();
  for (const m of strip(h).matchAll(/\sid=(?:"([^"]+)"|'([^']+)')/g)) { const id = m[1] ?? m[2]; if (seen.has(id)) dup.add(id); seen.add(id); }
  ids.set(u, seen); if (dup.size) fail(`${u}: duplicate id ${[...dup].join(', ')}`);
}
let anchors = 0;
const resolve = (p) => [p, p + '/', p.replace(/\/$/, '') + '.html'].find((x) => html.has(x));
for (const [u, h] of html) for (const m of strip(h).matchAll(/\shref=(?:"([^"]*#[^"]+)"|'([^']*#[^']+)')/g)) {
  let t; try { t = new URL((m[1] ?? m[2]).replaceAll('&amp;', '&'), 'https://tcm.ch' + u); } catch { continue; }
  if (t.host !== 'tcm.ch') continue; anchors++;
  const r = resolve(t.pathname);
  if (!r) { fail(`${u}: ${m[1] ?? m[2]} → page missing`); continue; }
  if (!ids.get(r).has(decodeURIComponent(t.hash.slice(1)))) fail(`${u}: ${m[1] ?? m[2]} → anchor missing`);
}
console.log(`  ${anchors} anchor links checked`);
if (arg('static')) { console.log(fails ? `${fails} failures` : 'OK'); process.exit(fails ? 1 : 0); }

// Pages where a visitor books. Everything else is covered by one representative per route family.
const CRITICAL = /^\/(en\/)?$|^\/(standorte|en\/locations)\/|^\/(akupunktur|massage)-|^\/en\/(acupuncture-|contact)|^\/kontakt\//;
const isRedirect = (h) => /http-equiv=["']refresh/i.test(h);
let routes = [...html.keys()].filter((u) => !/404/.test(u) && !isRedirect(html.get(u)));
if (!arg('all')) { const fam = new Set(); routes = routes.filter((u) => { if (CRITICAL.test(u)) return true; const s = u.split('/'); const k = s.slice(0, -2).join('/') + '|' + s.length; return s.length > 3 && !fam.has(k) && !!fam.add(k); }); }
if (arg('only')) routes = routes.filter((u) => u.startsWith(arg('only')));
if (arg('shard')) { const [i, n] = arg('shard').split('/').map(Number); routes = routes.filter((_, k) => k % n === i - 1); }
const widths = String(arg('widths') ?? '390,1440').split(',').map(Number);

const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.woff2': 'font/woff2' };
const srv = http.createServer((q, s) => { let p = path.join(DIST, decodeURIComponent(q.url.split('?')[0])); if (p.endsWith(path.sep)) p += 'index.html'; if (!p.startsWith(DIST) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { s.writeHead(404); return s.end(); } s.writeHead(200, { 'content-type': MIME[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(s); });
await new Promise((r) => srv.listen(0, '127.0.0.1', r)); const origin = 'http://127.0.0.1:' + srv.address().port;
const br = await puppeteer.launch({ executablePath: process.env.CHROMIUM || (fs.existsSync('/opt/pw-browsers/chromium') ? '/opt/pw-browsers/chromium' : puppeteer.executablePath()), args: ['--no-sandbox', '--no-proxy-server'] });

/** In-page helpers. A booking form counts as reached when its first real control is on screen, unobscured, near the top. */
const helpers = () => {
  window.__T = {
    vis: (e) => !!e && e.getClientRects().length > 0 && getComputedStyle(e).visibility !== 'hidden' && getComputedStyle(e).opacity !== '0' && !e.closest('[inert],[hidden]'),
    forms: () => [...document.querySelectorAll('form, #goldkueste-interesse')].filter((f) => f.querySelector('[name="email"],[name="telefon"]') && !f.matches('.cc-enquiry,#tcm-concern-form')),
    // Appointment CTA by declared intent (attribute, handler, form anchor) or by label.
    ctas() {
      const label = /termin|erstgespr|anfrage (stellen|senden)|deckung prüfen|warteliste|appointment|request|go to the form/i;
      const out = [];
      for (const el of document.querySelectorAll('a[href],button,[data-booking-sheet],[onclick*="openContactForm"]')) {
        if (el.closest('form,dialog,.scb-bar,.sticky-cta,.ib-sticky,#siteDrawer,[data-kf]') || !this.vis(el)) continue;
        const h = el.getAttribute('href') || '', oc = el.getAttribute('onclick') || '';
        const local = h.startsWith('#') && h.length > 1 && h !== '#top', opens = el.hasAttribute('data-booking-sheet') || /openContactForm/.test(oc);
        const t = local && document.getElementById(h.slice(1));
        const toForm = !!t && this.forms().some((f) => t.contains(f) || (!t.querySelector('*') && t.closest('section')?.contains(f)));
        if (opens || toForm || (local && label.test(el.textContent))) { el.setAttribute('data-t', out.length); out.push({ i: out.length, text: el.textContent.trim().replace(/\s+/g, ' ').slice(0, 50), href: h, toForm: toForm || opens, opensForm: opens, wantsLoc: /openContactForm\([^)]*,\s*['"]/.test(oc) || !!el.getAttribute('data-booking-location') }); }
      }
      return out;
    },
    state(href) {
      const nav = document.querySelector('#mainNav'), ns = nav && getComputedStyle(nav);
      const hb = nav && /fixed|sticky/.test(ns.position) ? Math.max(0, nav.getBoundingClientRect().bottom) : 0;
      const dlg = document.querySelector('dialog[open]'); const scope = dlg || document;
      let best = null;
      for (const f of this.forms()) {
        if (!scope.contains(f) || !this.vis(f)) continue;
        // First visible text/select control, on screen and not covered by header, sticky bar or anything else.
        const r = [...f.querySelectorAll('input:not([type=hidden]):not([type=radio]):not([type=checkbox]):not([name=website]),select')].filter((e) => this.vis(e) && e.getBoundingClientRect().width > 20)
          .map((e) => ({ e, r: e.getBoundingClientRect() })).find(({ e, r }) => { if (r.top < hb - 2 || r.bottom > innerHeight + 2) return false; const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return !!hit && (e.contains(hit) || hit.contains(e)); })?.r;
        if (!r) continue;
        const card = f.closest('[data-kf],.inline-form-card') || f, sel = f.querySelector('select[name="standort"]'), hid = f.querySelector('input[name="standort"]');
        const head = [card, card.closest('section')].flatMap((x) => x ? [...x.querySelectorAll('h1,h2,h3,.sgf-t')] : []).some((h) => { const q = h.getBoundingClientRect(); return this.vis(h) && q.width > 1 && q.top >= hb - 2 && q.bottom <= innerHeight; });
        best = { top: Math.round(r.top), head, ort: card.getAttribute('data-kf-standort-id') || (sel ? sel.options[sel.selectedIndex]?.text || '' : hid?.value || ''), chosen: sel ? sel.selectedIndex > 0 || !!card.getAttribute('data-kf-standort-id') : !!(hid?.value || card.getAttribute('data-kf-standort-id')) }; break;
      }
      const t = href && href.length > 1 && document.getElementById(href.slice(1)), tr = t && t.getBoundingClientRect();
      const at = document.elementFromPoint(innerWidth / 2, Math.min(innerHeight - 5, hb + 120))?.closest('section');
      return { form: best, dlg: !!dlg,
        // Booking sheet: its title and a form (or the intentional OneDoc calendar) are open; on 320px fields may start below the sheet's fold.
        sheet: !!dlg && [...dlg.querySelectorAll('h2,h3')].some((h) => { const q = h.getBoundingClientRect(); return q.width > 1 && q.top >= 0 && q.bottom <= innerHeight; }) && (href === '#online-buchen' ? !!dlg.querySelector('a[href*="onedoc"],iframe,[class*="onedoc"]') : this.forms().some((f) => dlg.contains(f) && this.vis(f))), anchorOk: !!tr && tr.top >= -20 && tr.top <= innerHeight * 0.5, path: location.pathname, over: at ? at.id || at.className.slice(0, 50) : '', y: Math.round(scrollY),
        conv: (window.dataLayer || []).filter((e) => e && /^(formular_senden|form_submit|form_submit_success|generate_lead)$/.test(e.event)).length };
    },
  };
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const settle = async (pg) => { let last = -1, same = 0; for (let i = 0; i < 40 && same < 4; i++) { await sleep(60); const y = await pg.evaluate(() => scrollY + (document.querySelector('dialog[open]') ? 1e6 : 0)); same = y === last ? same + 1 : 0; last = y; } };
const report = [];

// reloadOnly: second, separate pass with the reload checks (step 4), so they add no load while the click checks run.
async function run(u, w, reloadOnly = false) {
  const mob = w < 768, ctx = await br.createBrowserContext(), pg = await ctx.newPage(), rec = { u, w, clicks: 0, sticky: 0, fails: [], ort: '' };
  const bad = (m) => { rec.fails.push(m); fail(`${u} @${w}: ${m}`); };
  let api = 0;
  try {
    await pg.setViewport({ width: w, height: w < 340 ? 568 : mob ? 800 : w < 1100 ? 1024 : 900, isMobile: mob, hasTouch: mob });
    await pg.setRequestInterception(true);
    pg.on('request', (r) => { const x = r.url(); if (x.startsWith(origin + '/api/')) { api++; return r.respond({ status: 200, contentType: 'application/json', body: '{"ok":true}' }); } return x.startsWith(origin) || x.startsWith('data:') ? r.continue() : r.abort(); });
    pg.on('pageerror', (e) => bad('JS error: ' + String(e.message).slice(0, 120)));
    await pg.evaluateOnNewDocument(helpers);
    // Tracking parameters as on Google Ads landing URLs must not change any behaviour.
    await pg.goto(origin + u + '?utm_source=google&utm_medium=cpc&gclid=TEST', { waitUntil: 'load', timeout: 30000 });
    const path0 = await pg.evaluate(() => location.pathname);
    const loc = /^\/(?:standorte|en\/locations)\/([a-z-]+)\/$/.exec(u)?.[1];
    // /massage-<ort>/ with exactly one practice there: preselected too (Winterthur has two practices, Zürich three → patient chooses).
    const mo = /^\/massage-([a-z-]+)\/$/.exec(u)?.[1], massageLoc = !!mo && mo !== 'winterthur' && html.has(`/standorte/${mo}/`);
    const verify = async (name, href, mustForm, wantsLoc = !!loc || massageLoc) => {
      await settle(pg); let s = await pg.evaluate((h) => __T.state(h), href); rec.clicks++;
      // Long smooth scrolls on slow CI machines: judge the final position (kontakt-form.js corrects at most 1.5s later).
      if (!s.sheet && !(s.form?.head) && s.path === path0) { await sleep(1600); s = await pg.evaluate((h) => __T.state(h), href); }
      if (s.path !== path0) { bad(`${name}: left the page → ${s.path}`); return false; }
      if (!s.sheet && (mustForm ? !s.form : !s.form && !s.anchorOk)) bad(`${name}: form not in view (landed on «${s.over}», y ${s.y})`);
      if (mustForm && s.form && wantsLoc) { rec.ort = s.form.ort; if (!s.form.chosen) bad(`${name}: location not preselected`); else if (loc && u.startsWith('/standorte/') && /^[a-z-]+$/.test(s.form.ort) && s.form.ort !== loc) bad(`${name}: wrong location ${s.form.ort}`); }
      if (mustForm && s.form && loc && !s.dlg && !s.form.head) bad(`${name}: form heading not in view`);
      if (s.conv || api) bad(`${name}: click registered as a submitted form`);
      if (s.dlg) { await pg.evaluate(() => document.querySelector('dialog[open]').close()); await sleep(30); }
      return true;
    };
    const onPageForm = await pg.evaluate(() => __T.forms().some((f) => __T.vis(f)));
    steps: { if (reloadOnly) break steps;
    // 1. Mobile sticky bar from several scroll depths, i.e. from different sections, incl. after opening accordions.
    if (mob) for (const [frac, prep] of [[0.3], [0.55], [0.8, 'details']]) {
      await pg.evaluate((f, p) => { if (p) document.querySelectorAll('main details, section details').forEach((d) => { d.open = true; }); scrollTo({ top: document.documentElement.scrollHeight * f, behavior: 'instant' }); }, frac, prep);
      await sleep(450);
      for (const S of ['.scb-bar .scb-primary', '.sticky-cta .sc-btn--form', '.ib-sticky.is-shown .ib-sticky-cta']) {
        const b = await pg.evaluate((q) => { const e = document.querySelector(q); if (!e || !__T.vis(e) || e.closest('.scb-bar:not(.is-visible)')) return null; const r = e.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2; return e.contains(document.elementFromPoint(x, y)) ? { x, y, href: e.getAttribute('href'), ext: e.target === '_blank' } : null; }, S);
        if (!b || b.ext) continue;
        const local = b.href.startsWith('#') || onPageForm;
        if (!local) { const t = new URL(b.href, 'https://tcm.ch' + u); if (!/^\/(kontakt|en\/contact)\/$/.test(t.pathname)) bad(`sticky: unexpected target ${b.href}`); else rec.sticky++; continue; }
        await pg.mouse.click(b.x, b.y); rec.sticky++;
        if (!await verify(`sticky (${S.split(' ')[0]}) from ${Math.round(frac * 100)}%`, b.href, b.href !== '#online-buchen')) return; // #online-buchen = intentional OneDoc widget
        await pg.evaluate((f) => scrollTo({ top: document.documentElement.scrollHeight * f, behavior: 'instant' }), frac); await sleep(250);
      }
    }
    // 2. All other visible on-page appointment CTAs.
    let viaContact = false; // openContactForm() on pages without a form → contact page form
    const list = await pg.evaluate(() => { scrollTo({ top: 0, behavior: 'instant' }); return __T.ctas(); });
    for (const c of list) {
      const b = await pg.evaluate((i) => { const e = document.querySelector(`[data-t="${i}"]`); if (!__T.vis(e)) return null; if (!e.closest('#mainNav')) e.scrollIntoView({ block: 'center', behavior: 'instant' }); else scrollTo({ top: 0, behavior: 'instant' }); return true; }, c.i);
      if (!b) continue; await sleep(60);
      const toContact = c.opensForm && !onPageForm; if (toContact && viaContact) continue;
      const p = await pg.evaluate((i) => { const e = document.querySelector(`[data-t="${i}"]`), r = e.getClientRects()[0], x = r.left + r.width / 2, y = r.top + r.height / 2; return { x, y, ok: e.contains(document.elementFromPoint(x, y)) }; }, c.i);
      if (!p.ok) { await pg.evaluate((i) => document.querySelector(`[data-t="${i}"]`).click(), c.i); } else await pg.mouse.click(p.x, p.y);
      if (toContact) {
        viaContact = true; const there = await pg.waitForFunction(() => /^\/(kontakt|en\/contact)\/$/.test(location.pathname) && document.readyState === 'complete' && window.__T, { timeout: 5000 }).then(() => true, () => false);
        await settle(pg); rec.clicks++; if (!there || !(u.startsWith('/en/') || (await pg.evaluate(() => __T.state('#formular'))).form)) bad(`«${c.text}»: dead button, contact form not reached`);
        await pg.goto(origin + u, { waitUntil: 'load' }); await pg.evaluate(() => __T.ctas()); continue;
      }
      if (!await verify(`«${c.text}» (${c.href || 'button'})`, c.href, c.toForm, c.wantsLoc || !!loc || massageLoc)) return;
    }
    // 3. Deep links with the page's own form anchors, as used in ads and on other pages.
    if (loc && mob) for (const h of ['termin', 'anfrage-box', 'offer-form', 'warteliste', 'appointment'].filter((x) => ids.get(u).has(x))) {
      await pg.goto('about:blank'); await pg.goto(`${origin}${u}?gclid=TEST#${h}`, { waitUntil: 'load' }); await sleep(200);
      await verify(`deep link #${h}`, '#' + h, h !== 'termin');
    }
    }
    // 4. Reload: an in-page CTA click leaves no anchor in the URL, and a reload keeps the visitor's scroll position instead of jumping to the form again.
    if (reloadOnly) for (const viaHash of [false, true]) {
      await pg.goto('about:blank'); await pg.goto(origin + u + (viaHash ? '#termin-formular' : ''), { waitUntil: 'load' }); await sleep(300);
      if (!viaHash) {
        await pg.evaluate(() => { const a = document.createElement('a'); a.href = '#termin-formular'; document.body.appendChild(a); a.click(); }); await settle(pg);
        const c = await pg.evaluate(() => ({ hash: location.hash, y: scrollY }));
        if (c.hash) bad(`in-page CTA click left «${c.hash}» in the URL`); if (c.y < 200) bad('in-page CTA click did not scroll to the form');
      }
      // Back to the top and wait until late alignment corrections of the form scroll are over, so the reload starts from y 0.
      await pg.waitForFunction(() => { if (scrollY > 2) { scrollTo({ top: 0, behavior: 'instant' }); window.__t0 = 0; return false; } window.__t0 = window.__t0 || Date.now(); return Date.now() - window.__t0 > 600; }, { timeout: 8000, polling: 100 });
      await pg.reload({ waitUntil: 'load' }); await settle(pg);
      const y = await pg.evaluate(() => scrollY); if (y > 50) bad(`reload ${viaHash ? 'with form anchor ' : 'after CTA click '}jumped to y ${Math.round(y)} instead of staying at the top`);
    }
  } catch (e) { bad('test aborted: ' + String(e.message).split('\n')[0]); }
  finally { if (!reloadOnly) report.push(rec); await ctx.close(); }
}

const jobs = routes.flatMap((u) => widths.map((w) => [u, w])); const t0 = Date.now();
console.log(`B. Browser: ${routes.length} pages × ${widths.join('/')}px`);
await Promise.all(Array.from({ length: +(arg('jobs') ?? 5) }, async () => { while (jobs.length) await run(...jobs.shift()); }));
const mw = widths.find((w) => w < 768), reloads = mw ? routes.filter((u) => /^\/standorte\/[a-z-]+\/$/.test(u) && ids.get(u).has('termin-formular')) : [];
await Promise.all(Array.from({ length: 2 }, async () => { while (reloads.length) await run(reloads.shift(), mw, true); }));
await br.close(); srv.close();
if (arg('json')) fs.writeFileSync(arg('json'), JSON.stringify(report));
// The gate must never pass because the sticky bar silently disappeared from every location page.
if (!arg('only') && !arg('shard') && widths.some((w) => w < 768) && !report.some((r) => /^\/standorte\//.test(r.u) && r.sticky)) fail('no location page showed a sticky CTA');
console.log(`  ${report.reduce((a, r) => a + r.clicks, 0)} CTA clicks verified, ${report.reduce((a, r) => a + r.sticky, 0)} sticky checks, ${Math.round((Date.now() - t0) / 1000)}s`);
console.log(fails ? `\n${fails} failures` : '\nAppointment CTA gate: 0 failures');
process.exit(fails ? 1 : 0);

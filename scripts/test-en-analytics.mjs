#!/usr/bin/env node
// ── Deterministic EN analytics tests (offline, dist/ + mocked /api/anfrage, Turnstile stubbed). ──
//   node scripts/test-en-analytics.mjs        (after npm run build / astro build)
// Asserts the dataLayer contract of src/components/en/EnAnalytics.astro + AppointmentForm.astro:
//   T1 Zürich funnel: hero primary (#zh-funnel) and CTA band → exactly one cta_click booking each
//   T2 Location page: #appointment CTAs → booking; tel: → phone; wa.me → whatsapp; location = clinic id
//   T3 Contact page: sticky bar /en/contact/ link → booking; no booking event for ordinary links
//   T4 Form: success → form_submit (inquiry_attempt) + form_submit_success (inquiry_received), one each;
//      server {ok:false} → form_submit_error, NO success; network error → form_submit_error, NO success
//   T5 No PII: no event carries the typed name / email / phone / message
//   T6 Every event has lang:'en' and page_path; one GTM container + one EnAnalytics script per page
import { createRequire } from 'node:module';
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(path.join(ROOT, 'package.json'));
const puppeteer = require('puppeteer');
const DIST = path.join(ROOT, 'dist');
if (!fs.existsSync(path.join(DIST, 'en/index.html'))) { console.log('FAIL dist/ missing - build first'); process.exit(1); }

let apiMode = 'ok';
const MIME = { html: 'text/html', css: 'text/css', js: 'text/javascript', webp: 'image/webp', jpg: 'image/jpeg', png: 'image/png', svg: 'image/svg+xml' };
const srv = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p.startsWith('/api/')) {
    if (apiMode === 'ok') { res.writeHead(200, { 'Content-Type': 'application/json' }); return res.end('{"ok":true}'); }
    if (apiMode === 'reject') { res.writeHead(400, { 'Content-Type': 'application/json' }); return res.end('{"ok":false,"error":"rejected"}'); }
    res.writeHead(500, { 'Content-Type': 'application/json' }); return res.end('{"ok":false}');
  }
  let f = path.join(DIST, p); if (p.endsWith('/')) f = path.join(f, 'index.html');
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end('nf'); }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(f).slice(1)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
}).listen(0);
const origin = () => `http://127.0.0.1:${srv.address().port}`;

const fails = []; let passes = 0;
const ok = (cond, msg) => { if (cond) passes++; else fails.push(msg); };
const browser = await puppeteer.launch({ executablePath: process.env.CHROMIUM || await puppeteer.executablePath(), args: ['--no-sandbox', '--no-proxy-server'] });

async function open(p, vp = { width: 1440, height: 900 }) {
  const page = await browser.newPage();
  await page.setViewport(vp);
  await page.setRequestInterception(true);
  page.on('request', (r) => {
    if (!r.url().startsWith(origin())) return r.abort();
    if (apiMode === 'drop' && r.url().includes('/api/')) return r.abort('connectionreset'); // deterministic network failure
    r.continue();
  });
  await page.evaluateOnNewDocument(() => { window.tcmTsToken = function () { return 'stub'; }; });
  await page.goto(origin() + p, { waitUntil: 'load' });
  // Turnstile is blocked offline: inject the hidden response field the widget would create.
  await page.evaluate(() => { document.querySelectorAll('.cf-turnstile').forEach((w) => { const i = document.createElement('input'); i.type = 'hidden'; i.name = 'cf-turnstile-response'; i.value = 'stub-token'; w.appendChild(i); }); });
  return page;
}
const events = (page) => page.evaluate(() => (window.dataLayer || []).filter((e) => e && e.lang === 'en'));
const clickNoNav = (page, sel) => page.evaluate((s) => { const el = document.querySelector(s); if (!el) return false; el.addEventListener('click', (e) => e.preventDefault(), { once: true }); el.click(); return true; }, sel);
const clickNth = (page, sel, n) => page.evaluate((s, i) => { const el = document.querySelectorAll(s)[i]; if (!el) return false; el.addEventListener('click', (e) => e.preventDefault(), { once: true }); el.click(); return true; }, sel, n);

// T1 Zürich funnel
{
  const page = await open('/en/acupuncture-zurich/');
  ok(await page.evaluate(() => getComputedStyle(document.documentElement).visibility === 'visible' && getComputedStyle(document.querySelector('main h1')).visibility === 'visible'), 'T1 Zürich document and hero must be visible, including with legacy CSS');
  ok(await clickNoNav(page, '.lsr-hero a[href="#zh-funnel"]'), 'T1 hero #zh-funnel CTA exists');
  let ev = await events(page);
  ok(ev.length === 1 && ev[0].event === 'cta_click' && ev[0].cta_type === 'booking' && ev[0].cta_target === '#zh-funnel', `T1 hero → one booking cta_click (#zh-funnel), got ${JSON.stringify(ev)}`);
  // Wave 2: practice selector cards link to #zh-funnel with data-pick → booking click + form preselect
  ok(await clickNoNav(page, '#standorte a[data-pick="Zürich Höngg"]'), 'T1 selector card (Höngg) exists');
  ev = await events(page);
  ok(ev.length === 2 && ev[1].cta_type === 'booking' && ev[1].cta_target === '#zh-funnel', `T1 selector card → second booking event (#zh-funnel), got ${JSON.stringify(ev[1])}`);
  const picked = await page.$eval('#en-zurich-form [name="standort"]', (s) => s.value);
  ok(picked === 'Zürich Höngg', `T1 selector preselects the form option, got ${JSON.stringify(picked)}`);
  ok(await clickNoNav(page, '#standorte a[data-pick="Zürich – nächster freier Termin"]'), 'T1 flexible selector exists');
  ok((await page.$eval('#en-zurich-form [name="standort"]', (s) => s.value)) === 'Zürich – nächster freier Termin', 'T1 flexible option preselected (DE routing value)');
  ok((await events(page)).length === 3, 'T1 one event per selector click');
  ok((await page.evaluate(() => document.querySelectorAll('form#en-zurich-form').length)) === 1, 'T1 exactly one canonical Zürich appointment form (other independent forms allowed)');
  ev = await events(page);
  ok(ev.every((e) => e.event !== 'form_submit' && e.event !== 'form_submit_success'), 'T1 clicks are never form events');
  ok(await clickNoNav(page, '.contact-methods-mini a[href*="wa.me"]'), 'T1 WhatsApp link exists');
  ok(await clickNoNav(page, '.contact-methods-mini a[href^="tel:"]'), 'T1 tel link exists');
  ev = await events(page);
  ok(ev.filter((e) => e.cta_type === 'whatsapp').length === 1 && ev.filter((e) => e.cta_type === 'phone').length === 1, 'T1 whatsapp + phone tracked once each');
  ok(ev.every((e) => e.lang === 'en' && e.page_path === '/en/acupuncture-zurich/'), 'T1 lang/page_path on every event');
  await page.close();
}
// T2 Location page
{
  const page = await open('/en/locations/basel/');
  ok(await clickNoNav(page, '.ev-hero a[href="#appointment"]'), 'T2 hero #appointment exists');
  ok(await clickNoNav(page, '.ev-panel a[href="#appointment"]'), 'T2 panel #appointment exists');
  ok(await clickNoNav(page, '.ev-panel a[href^="tel:"]'), 'T2 tel exists');
  ok(await clickNoNav(page, '.ev-panel a[href*="wa.me"]'), 'T2 wa exists');
  ok(await clickNoNav(page, 'a[href="/en/therapies/"]'), 'T2 ordinary link exists');
  const ev = await events(page);
  const types = ev.map((e) => e.cta_type);
  ok(JSON.stringify(types) === JSON.stringify(['booking', 'booking', 'phone', 'whatsapp']), `T2 event sequence booking,booking,phone,whatsapp (no event for ordinary link), got ${JSON.stringify(types)}`);
  ok(ev.every((e) => e.location === 'basel'), 'T2 location = basel on every event');
  await page.close();
}
// T3 Contact page: sticky bar link + non-booking links
{
  const page = await open('/en/', { width: 390, height: 844 });
  ok(await page.evaluate(() => getComputedStyle(document.documentElement).visibility === 'visible' && getComputedStyle(document.querySelector('#heroPatient h1')).visibility === 'visible'), 'T3 English home document and hero visible');
  ok(await page.$$eval('#s-behandlungen .svc-card', els => els.length===8), 'T3 eight treatment cards');
  ok(await page.$$eval('#s-standorte .home-loc-card', els => els.length===6), 'T3 six city cards');
  ok(await page.$eval('#heroPatient .tcm-santa-hat', el=>el.getAttribute('src')==='/images/seasonal/santa-hat-realistic.webp'), 'T3 shared Santa hat asset');
  ok(await page.evaluate(() => {const d=new Date(),n=(d.getMonth()+1)*100+d.getDate();const flakes=[...document.querySelectorAll('#heroPatient .tcm-winter-snowflake')];const disabled=n<1112||n>1226||matchMedia('(prefers-reduced-motion: reduce)').matches||navigator.connection?.saveData;return disabled?flakes.length===0:flakes.length===22&&flakes.filter(el=>getComputedStyle(el).display!=='none').length===17;}), 'T3 seasonal snow layer: 22 DOM flakes, 17 visible on mobile, gated outside season');
  ok(await clickNoNav(page, '.scb-bar a.scb-primary'), 'T3 sticky primary exists');
  const ev = await events(page);
  ok(ev.length === 1 && ev[0].cta_type === 'booking' && ev[0].cta_target === '/en/contact/', `T3 sticky /en/contact/ → booking, got ${JSON.stringify(ev)}`);
  ok(await clickNoNav(page,'#heroPatient a[data-free-intro]'), 'T3 hero intro CTA exists');
  ok(await page.$eval('#en-home-form [name="anliegen"]', el=>el.value.includes('free 30-minute introductory appointment')), 'T3 introductory request prefilled');
  ok((await events(page)).filter(e=>e.cta_target==='#home-contact-form').length===1, 'T3 home CTA tracked once');
  const src = fs.readFileSync(path.join(DIST, 'en/index.html'), 'utf8');
  ok((src.match(/GTM-PZ92Q3KJ/g) || []).length === 1, 'T6 one GTM container id in head');
  ok((src.match(/addEventListener\('en-form'/g) || []).length === 1, 'T6 one EnAnalytics script');
  await page.close();
}
const PII = { name: 'Test Person', email: 'test.person@example.ch', tel: '+41 79 123 45 67', msg: 'Confidential complaint text 12345' };
// T7 Clinic finder (near-me): city → clinic → request link preselects the form; planned city → register interest
{
  const page = await open('/en/acupuncture-near-me/');
  ok((await page.$$eval('form', (f) => f.length)) === 1, 'T7 exactly one form on near-me');
  await page.evaluate(() => { document.querySelector('input[name="finder-city"][value="Basel"]').click(); });
  const vis = await page.evaluate(() => [...document.querySelectorAll('.ev-finder__clinic')].filter((c) => !c.hidden).map((c) => c.querySelector('strong').textContent));
  ok(JSON.stringify(vis) === JSON.stringify(['Basel', 'No preference']), `T7 Basel shows Basel + no-preference only, got ${JSON.stringify(vis)}`);
  await page.evaluate(() => { document.querySelector('input[name="finder-treatment"][value="Cupping"]').click(); });
  ok(await clickNoNav(page, '.ev-finder__clinic[data-city="Basel"] a[data-finder-pick]'), 'T7 Basel request link exists');
  let ev = await events(page);
  ok(ev.length === 1 && ev[0].cta_type === 'booking' && ev[0].cta_target === '#appointment', `T7 finder request → one booking cta_click (#appointment), got ${JSON.stringify(ev)}`);
  ok((await page.$eval('#en-nearme-form [name="standort"]', (s) => s.value)) === 'Basel', 'T7 finder preselects Basel in the form');
  ok((await page.$eval('#en-nearme-form [name="anliegen"]', (t) => t.value)) === 'Treatment interest: Cupping. ', 'T7 treatment interest prefilled in the message');
  await page.evaluate(() => { document.querySelector('input[name="finder-city"][value="Bern"]').click(); });
  const bern = await page.evaluate(() => { const c = [...document.querySelectorAll('.ev-finder__clinic')].find((x) => !x.hidden && x.getAttribute('data-city') === 'Bern'); return c ? { status: c.getAttribute('data-status'), label: c.querySelector('a[data-finder-pick]').textContent.trim(), pick: c.querySelector('a[data-finder-pick]').getAttribute('data-pick') } : null; });
  ok(bern && bern.status === 'operational' && bern.label === 'Request here' && bern.pick === 'Bern', `T7 operational Bern offers a canonical booking option, got ${JSON.stringify(bern)}`);
  await page.evaluate(() => { document.querySelector('input[name="finder-city"][value="Luzern"]').click(); });
  const lu = await page.evaluate(() => { const c = [...document.querySelectorAll('.ev-finder__clinic')].find((x) => !x.hidden && x.getAttribute('data-city') === 'Luzern'); return c ? c.querySelector('a[data-finder-pick]').textContent.trim() + '|' + c.querySelector('a[data-finder-pick]').getAttribute('data-pick') : null; });
  ok(lu === 'Register interest|Luzern – Vormerkung, Eröffnung 2027', `T7 planned Luzern → register interest with its vorab value, got ${JSON.stringify(lu)}`);
  ok((await events(page)).length === 1, 'T7 finder choices emit no events (only the request link does)');
  // Winterthur: active TCM.ch Marktgasse only in the EN finder; old Hwang Münzgasse remains outside this TCM.ch clinic selector.
  await page.evaluate(() => { document.querySelector('input[name="finder-city"][value="Winterthur"]').click(); });
  const wt = await page.evaluate(() => [...document.querySelectorAll('.ev-finder__clinic')].filter((x) => !x.hidden && x.getAttribute('data-city') === 'Winterthur').map((c) => c.getAttribute('data-status') + '|' + c.querySelector('a[data-finder-pick]').textContent.trim() + '|' + c.querySelector('a[data-finder-pick]').getAttribute('data-pick')).sort().join(' ; '));
  ok(wt === 'operational|Request here|Winterthur Marktgasse', `T7 only TCM.ch Winterthur Marktgasse bookable in the EN finder, got ${JSON.stringify(wt)}`);
  ok((await page.$$eval('.ev-finder__clinic[data-status="review"]', (cs) => cs.length)) === 0 && !(await page.content()).includes('confirmation pending') && !(await page.content()).includes('under review'), 'T7 no clinic under review (no pending/under-review wording)');
  ok((await page.$$eval('.ev-finder__clinic[data-status="operational"] a[data-finder-pick]', (as) => as.every((a) => a.textContent.trim() === 'Request here'))), 'T7 only operational clinics say "Request here"');
  // End-to-end payload: Basel + Cupping chosen above → submit → /api/anfrage body carries standort, interest prefix and quelle
  await page.evaluate(() => { document.querySelector('input[name="finder-city"][value="Basel"]').click(); });
  await clickNoNav(page, '.ev-finder__clinic[data-city="Basel"] a[data-finder-pick]');
  let payload = null; page.on('request', (r) => { if (r.url().includes('/api/anfrage') && r.method() === 'POST') { try { payload = JSON.parse(r.postData()); } catch (_) {} } });
  apiMode = 'ok';
  await page.type('#en-nearme-form [name="name"]', PII.name); await page.type('#en-nearme-form [name="email"]', PII.email); await page.type('#en-nearme-form [name="telefon"]', PII.tel);
  await page.type('#en-nearme-form [name="anliegen"]', 'Preferred: mornings.');
  await page.evaluate(() => document.querySelector('#en-nearme-form').requestSubmit());
  await page.waitForFunction(() => { const st = document.querySelector('#en-nearme-form .ev-form__status'); return st && !st.hidden; }, { timeout: 15000 });
  ok(payload && payload.standort === 'Basel' && payload.anliegen === 'Treatment interest: Cupping. Preferred: mornings.' && payload.quelle === '/en/acupuncture-near-me/' && payload.typ === 'termin' && payload.turnstileToken === 'stub-token', `T7 payload carries finder choices, got ${JSON.stringify(payload && { standort: payload.standort, anliegen: payload.anliegen, quelle: payload.quelle, typ: payload.typ })}`);
  const evs = await events(page);
  ok(evs.some((e) => e.event === 'form_submit_success' && e.standort === 'Basel' && e.herkunft === '/en/acupuncture-near-me/'), 'T7 success event mirrors standort + herkunft');
  await page.close();
}
// T4/T5 Form
async function submit(p, formSel) {
  const page = await open(p);
  await page.type(`${formSel} [name="name"]`, PII.name);
  await page.type(`${formSel} [name="email"]`, PII.email);
  await page.type(`${formSel} [name="telefon"]`, PII.tel);
  await page.type(`${formSel} [name="anliegen"]`, PII.msg);
  // requestSubmit() instead of a coordinate click: the concierge greeting bubble can overlay the button a moment
  // after load, which made a pointer click land elsewhere (intermittent). The submit event path is identical.
  await page.evaluate((sel) => document.querySelector(sel).requestSubmit(), formSel);
  try {
    await page.waitForFunction((s) => { const st = document.querySelector(s + ' .ev-form__status'); return st && !st.hidden; }, { timeout: 15000 }, formSel);
  } catch (err) {
    const dbg = await page.evaluate((s) => ({ status: document.querySelector(s + ' .ev-form__status')?.outerHTML, token: !!document.querySelector(s + ' [name="cf-turnstile-response"]'), dl: (window.dataLayer || []).length, fields: [...document.querySelectorAll(s+' [required]')].map(el=>({name:el.name,valid:el.validity.valid,filled:!!el.value})), honeypotFilled:!!document.querySelector(s+' [name="website"]')?.value }), formSel);
    throw new Error(`form status not shown (apiMode=${apiMode}, ${p}): ${JSON.stringify(dbg)}`);
  }
  const ev = await events(page);
  const status = await page.$eval(`${formSel} .ev-form__status`, (el) => el.getAttribute('data-state'));
  await page.close();
  return { ev, status };
}
{
  apiMode = 'ok';
  const { ev, status } = await submit('/en/locations/basel/', '#en-location-form-basel');
  const names = ev.map((e) => e.event);
  ok(status === 'success', 'T4 ok → success status');
  ok(names.filter((n) => n === 'form_submit').length === 1 && names.filter((n) => n === 'form_submit_success').length === 1 && !names.includes('form_submit_error'), `T4 ok → form_submit + form_submit_success once, got ${JSON.stringify(names)}`);
  const s = ev.find((e) => e.event === 'form_submit_success');
  ok(s && s.stage === 'inquiry_received' && s.standort === 'Basel' && s.herkunft === '/en/locations/basel/' && s.location === 'basel', `T4 success params, got ${JSON.stringify(s)}`);
  const blob = JSON.stringify(ev);
  ok(!blob.includes(PII.email) && !blob.includes(PII.name) && !blob.includes(PII.tel.replace(/\s/g, '')) && !blob.includes(PII.tel) && !blob.includes('Confidential'), 'T5 no PII in events');
}
{
  apiMode = 'reject';
  const { ev, status } = await submit('/en/contact/', '#en-contact-form');
  const names = ev.map((e) => e.event);
  ok(status === 'error', 'T4 reject → error status');
  ok(names.includes('form_submit') && names.includes('form_submit_error') && !names.includes('form_submit_success'), `T4 server reject → error, no success, got ${JSON.stringify(names)}`);
}
{
  apiMode = 'drop';
  const { ev, status } = await submit('/en/acupuncture-zurich/', '#en-zurich-form');
  const names = ev.map((e) => e.event);
  ok(status === 'error', 'T4 network drop → error status');
  ok(names.includes('form_submit_error') && !names.includes('form_submit_success'), `T4 network drop → error, no success, got ${JSON.stringify(names)}`);
  ok(ev.find((e) => e.event === 'form_submit_error')?.reason === 'network', 'T4 network reason');
}
{
  apiMode='ok';
  const { ev,status }=await submit('/en/','#en-home-form');
  ok(status==='success' && ev.filter(e=>e.event==='form_submit_success').length===1,'T3 home form success tracked once');
}
// Zürich location mirror: verify visible hero, section ordering and canonical preselection on all three clinics.
for(const [slug,name] of [['zuerich-oerlikon','Zürich Oerlikon'],['zuerich-bahnhofstrasse','Zürich Bahnhofstrasse'],['zuerich-hoengg','Zürich Höngg']]){
 const p='/en/locations/'+slug+'/';
 const page=await open(p,{width:390,height:844});
 ok(await page.evaluate(()=>getComputedStyle(document.documentElement).visibility==='visible'&&getComputedStyle(document.querySelector('main h1')).visibility==='visible'),slug+' visible hero');
 ok(await page.$('main [data-hero-video]')!==null,slug+' shared video hero');
 ok(await page.evaluate(()=>{const a=document.querySelector('#appointment'),b=document.querySelector('.tc-team-section'),c=document.querySelector('#therapies'),d=document.querySelector('#faq'),e=document.querySelector('#sg-standort');return !!(a&&b&&c&&d&&e&&a.compareDocumentPosition(b)&4&&b.compareDocumentPosition(c)&4&&c.compareDocumentPosition(d)&4&&d.compareDocumentPosition(e)&4)}),slug+' booking/team/therapy/FAQ/practice order');
 const form='#en-location-form-'+slug;
 ok(await page.$eval(form+' [name="standort"]',el=>el.value)===name,slug+' correct clinic preselection');
 ok(await clickNoNav(page,'.lsr-hero a[data-en-wish="checkin"]'),slug+' hero CTA');
 ok(await page.$eval(form+' [name="anliegen"]',el=>el.value.includes('free 30-minute introductory consultation')),slug+' check-in preference retained');
 ok((await events(page)).filter(e=>e.cta_target==='#appointment').length===1,slug+' CTA tracked once');
 await page.close();
 apiMode='ok';
 const result=await submit(p,form);
 ok(result.status==='success'&&result.ev.filter(e=>e.event==='form_submit_success').length===1,slug+' mocked form success tracked once');
}

// English directory and therapy overviews: match the DE card counts and maintain EN routing.
for(const viewport of [{width:390,height:844},{width:1440,height:900}]){
 const p=await open('/en/locations/',viewport);
 ok(await p.evaluate(()=>getComputedStyle(document.documentElement).visibility==='visible'&&getComputedStyle(document.querySelector('main h1')).visibility==='visible'),'EN locations visible '+viewport.width);
 ok(await p.$$eval('.stdc--clinic',els=>els.length===7),'EN locations seven featured cards');
 ok(await p.$$eval('#standorte-weitere .std-partner-row',els=>els.length===7),'EN locations seven additional rows including planning-only Zug');
 ok(await p.$eval('#standorte-weitere a[href="/en/acupuncture-zug/"]',el=>el.textContent.includes('In preparation')&&!el.hasAttribute('data-pick')),'EN Zug planning link is inside additional locations and is not a booking CTA');
 ok(await p.$eval('#standorte-weitere',el=>!el.open),'EN additional locations collapsed');
 ok(await clickNoNav(p,'.stdc-primary[data-pick="Zürich Oerlikon"]'),'EN locations booking CTA');
 ok(await p.$eval('#en-locations-form [name="standort"]',el=>el.value)==='Zürich Oerlikon','EN locations correct preselection');
 ok((await events(p)).filter(e=>e.cta_target==='#standorte-anfrage').length===1,'EN locations CTA tracked once');
 await p.close();
 const t=await open('/en/therapies/',viewport);
 ok(await t.evaluate(()=>getComputedStyle(document.documentElement).visibility==='visible'&&getComputedStyle(document.querySelector('main h1')).visibility==='visible'),'EN therapies visible '+viewport.width);
 ok(await t.$$eval('.svc-grid .svc-card',els=>els.length===12),'EN therapies twelve photo cards');
 ok(await t.$$eval('.therapy-specialists-links a',els=>els.length===5),'EN therapies five specialist links');
 ok(await t.$$eval('.svc-card[href^="/therapien/"], .therapy-specialists-links a[href^="/therapien/"]',els=>els.every(el=>el.getAttribute('hreflang')==='de')),'EN therapies DE-only leaves labelled');
 ok(await clickNoNav(t,'.therapy-help-button'),'EN therapy booking CTA');
 ok((await events(t)).filter(e=>e.cta_type==='booking'&&e.cta_target==='/en/contact/').length===1,'EN therapies CTA tracked once');
 await t.close();
}
apiMode='ok';
{
 const {ev,status}=await submit('/en/locations/','#en-locations-form');
 ok(status==='success'&&ev.filter(e=>e.event==='form_submit_success').length===1,'EN locations form success tracked once');
}


for(const slug of ['zuerich-bahnhofstrasse','zuerich-oerlikon','zuerich-hoengg']){
 for(const viewport of [{width:390,height:844},{width:1280,height:800},{width:1440,height:900}]){
  const p=await open('/en/locations/'+slug+'/',viewport);
  const g=await p.evaluate(()=>{
   const el=s=>document.querySelector(s),rect=s=>{const r=el(s).getBoundingClientRect();return {top:r.top,bottom:r.bottom,left:r.left,right:r.right,width:r.width,height:r.height}};
   return {hero:rect('.lsr-hero'),inner:rect('.lsr-inner'),text:rect('.lsr-left'),media:rect('.lsr-right'),header:rect('#mainNav'),cta:rect('.lsr-ctas'),scroll:document.documentElement.scrollWidth,width:innerWidth,padding:parseFloat(getComputedStyle(el('.lsr-hero')).paddingTop)};
  });
  ok(g.padding===0&&Math.abs(g.hero.top-g.inner.top)<2,slug+' no duplicate header offset '+viewport.width);
  ok(g.scroll<=g.width+2,slug+' no horizontal overflow '+viewport.width);
  if(viewport.width>=901){
   ok(Math.abs(g.text.top-g.media.top)<2&&Math.abs(g.text.bottom-g.media.bottom)<2,slug+' equal-height hero halves '+viewport.width);
   ok(Math.abs(g.media.width-g.inner.width/2)<2,slug+' balanced split '+viewport.width);
   ok(g.hero.height<=720,slug+' compact hero '+viewport.width);
  }else{
   ok(g.media.top>=g.text.bottom-2&&g.media.height>=200&&g.media.height<=340,slug+' stacked mobile media');
  }
  await p.close();
 }
}


 // Real pointer regression: DOM .click() bypasses CSS pointer-events and cannot detect
 // the static EN reveal bug. Use hit testing and actual Chromium mouse input.
 for(const viewport of [{width:390,height:844},{width:1440,height:900}]){
   const p=await open('/en/',viewport);
   await p.evaluate(()=>{
     window.__homeClicks=[];
     document.addEventListener('click',e=>{
       const a=e.target.closest('a[href]');
       if(a){e.preventDefault();window.__homeClicks.push(a.getAttribute('data-pointer-test'));}
     },true);
     [...document.querySelectorAll('main a[href], main button, main input:not([type="hidden"]), main select, main textarea, main summary')].forEach((a,i)=>{
       if(a.getClientRects().length&&a.closest('.ev-hp')===null&&getComputedStyle(a).visibility==='visible')a.setAttribute('data-pointer-test',String(i));
     });
   });
   const ids=await p.$$eval('main [data-pointer-test]',els=>els.map(e=>e.getAttribute('data-pointer-test')));
   for(const id of ids){
     const sel='[data-pointer-test="'+id+'"]';
     const h=await p.$eval(sel,el=>{
       el.scrollIntoView({block:'center',inline:'center',behavior:'instant'});
       const r=el.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
       const hit=document.elementFromPoint(x,y);
       return {ok:!!hit&&(el===hit||el.contains(hit)),x,y,label:(el.getAttribute('aria-label')||el.textContent||el.name||'').trim().slice(0,70),href:el.getAttribute('href'),location:!!el.closest('#s-standorte'),hit:hit?.className?.baseVal??hit?.className};
     });
     ok(h.ok,'EN home pointer '+viewport.width+' '+h.label+' hit='+h.hit);
     if(h.ok&&h.href&&h.location){
       await p.mouse.click(h.x,h.y);
       ok(await p.evaluate(id=>window.__homeClicks.includes(id),id),'EN home real location click '+viewport.width+' '+h.label);
     }
   }
   ok(await p.$eval('#en-home-form [name="standort"]',el=>!!el.value),'EN home real booking clicks preselect clinic');
   await p.close();
 }
 for(const route of ['/en/acupuncture-zurich/','/en/locations/','/en/therapies/','/en/locations/zuerich-bahnhofstrasse/','/en/locations/zuerich-oerlikon/','/en/locations/zuerich-hoengg/']){
   const p=await open(route);
   ok(await p.$$eval('main .reveal',els=>els.every(e=>getComputedStyle(e).pointerEvents!=='none')),route+' reveal cards accept pointer input');
   await p.close();
 }


 // Luzern pre-launch: exercise built HTML, existing waitlist contracts, and reciprocal language links.
 // All API calls and external resources remain intercepted by the offline test server above.
 const luzernRoutes = ['/standorte/luzern/','/standorte/luzern/kosten/','/massage-luzern/','/en/locations/luzern/','/wissen/tcm-luzern-erfahrungen-ablauf/'];
 for(const route of luzernRoutes){
   const p=await open(route,{width:390,height:844});
   const seo=await p.evaluate(()=>{
     const alternates=Object.fromEntries([...document.querySelectorAll('link[rel="alternate"][hreflang]')].map(e=>[e.hreflang,e.href]));
     const jsonLd=[...document.querySelectorAll('script[type="application/ld+json"]')].flatMap(e=>{try{const v=JSON.parse(e.textContent);return Array.isArray(v)?v:[v]}catch{return []}});
     const localClinic=jsonLd.flatMap(e=>e['@graph']||[e]).some(e=>[e['@type']].flat().includes('MedicalClinic')&&/luzern|lucerne/i.test([e.name,e.url,e['@id']].join(' ')));
     return {canonical:document.querySelector('link[rel="canonical"]')?.href,robots:document.querySelector('meta[name="robots"]')?.content||'',h1:document.querySelector('h1')?.textContent,alternates,localClinic,overflow:document.documentElement.scrollWidth-innerWidth,copy:document.body.innerText};
   });
   ok(seo.canonical==='https://tcm.ch'+route, 'Luzern self-canonical '+route);
   ok(!/noindex/i.test(seo.robots),'Luzern indexable '+route);
   ok(/luzern|lucerne/i.test(seo.h1||''),'Luzern local H1 '+route);
   ok(seo.copy.includes('2027/2028'),'Luzern opening status visible '+route);
   if(route==='/standorte/luzern/'||route==='/en/locations/luzern/'){
     ok(seo.alternates['de-CH']==='https://tcm.ch/standorte/luzern/'&&seo.alternates.en==='https://tcm.ch/en/locations/luzern/'&&seo.alternates['x-default']==='https://tcm.ch/standorte/luzern/','Luzern reciprocal hreflang '+route);
     ok(!seo.localClinic,'Luzern no unconfirmed MedicalClinic JSON-LD '+route);
   }
   await p.close();
 }
 for(const [route,form,source] of [['/standorte/luzern/','[data-lu-waitlist]','warteliste-luzern'],['/massage-luzern/','[data-mw-waitlist]','warteliste-luzern-massage']]){
   for(const mode of ['ok','reject']){
     apiMode=mode;
     const p=await open(route,{width:390,height:844});
     await p.evaluate(()=>{window.tcmTsToken=()=>({el:document.querySelector('.cf-turnstile'),token:'offline-stub'});});
     const requests=[];
     p.on('request',r=>{if(r.url().includes('/api/anfrage')){try{requests.push(JSON.parse(r.postData()))}catch{}}});
     ok(await p.$eval(form,f=>f.closest('#warteliste')!==null),'Luzern waitlist anchor '+route);
     await p.$eval(form+' input[name="email"]',e=>{e.value='offline-test@example.invalid';});
     await p.$eval(form,f=>f.dispatchEvent(new Event('submit',{bubbles:true,cancelable:true})));
     await p.waitForFunction((sel,mode)=>mode==='ok'?!document.querySelector(sel):!!document.querySelector(sel+' [role="alert"]:not([hidden])'),{timeout:5000},form,mode);
     const ev=await p.evaluate(()=> (window.dataLayer||[]).filter(e=>e&&e.event==='formular_senden'&&e.form_type==='warteliste'));
     ok(requests.length===1&&requests[0].standort==='Luzern'&&requests[0].quelle===source,'Luzern waitlist request routing '+route+' '+mode);
     ok(mode==='ok'?ev.length===1&&ev[0].quelle===source:ev.length===0,'Luzern waitlist event only after success '+route+' '+mode);
     ok(!JSON.stringify(ev).includes('offline-test@example.invalid'),'Luzern waitlist no email in analytics '+route+' '+mode);
     await p.close();
   }
 }
 apiMode='ok';

// Gold Coast: one visible regional contact path, separate canonical booking and interest payloads.
for(const route of ['/akupunktur-goldkueste/','/en/acupuncture-gold-coast-zurich/']){
  const en=route.startsWith('/en/');
  for(const viewport of [{width:390,height:844},{width:1440,height:900}]){
    apiMode='ok';
    const p=await open(route,viewport);
    const requests=[];
    p.on('request',r=>{if(r.url().includes('/api/anfrage')&&r.method()==='POST'){try{requests.push(JSON.parse(r.postData()))}catch{}}});
    const pick=async (place)=>p.$eval('#gc-place',(el,value)=>{el.value=value;el.dispatchEvent(new Event('change',{bubbles:true}));},place);
    const choose=async (mode)=>p.$eval('#gc-intent input[value="'+mode+'"]',el=>el.click());
    const state=()=>p.evaluate(()=>({future:!document.getElementById('gc-intent').hidden,booking:!document.getElementById('gc-booking-panel').hidden,wait:!document.getElementById('gc-wait-panel').hidden}));
    const label=route+' '+viewport.width;
    ok(await p.$eval('#gc-place',el=>el.querySelectorAll('option[data-kind="future"]').length===13),'Gold Coast 12 areas plus flexible '+label);
    ok(await p.$eval('#gc-place',el=>el.querySelectorAll('option[data-kind="clinic"]').length===3),'Gold Coast three existing clinics '+label);
    ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'Gold Coast no horizontal overflow '+label);
    await pick('Zürich Oerlikon');
    let s=await state();
    ok(!s.future&&s.booking&&!s.wait,'Gold Coast direct clinic booking only '+label);
    ok(await p.$eval('#gc-booking-panel [name="standort"]',el=>el.value==='Zürich Oerlikon'||el.selectedOptions[0]?.dataset.id==='zuerich-oerlikon'),'Gold Coast existing clinic correctly preselected '+label);
    await pick('Küsnacht');
    s=await state();
    ok(s.future&&!s.booking&&!s.wait,'Gold Coast future location asks for intent '+label);
    await choose('now');
    s=await state();
    ok(s.booking&&!s.wait,'Gold Coast future location now routes to existing clinic '+label);
    ok(await p.$eval('#gc-booking-panel [name="quelle_detail"]',el=>el.value.includes('Küsnacht')),'Gold Coast preserves preferred municipality for appointment email '+label);
    await choose('wait');
    s=await state();
    ok(!s.booking&&s.wait,'Gold Coast future waitlist only '+label);
    await p.$eval('#gc-email',el=>{el.value='offline-test@example.invalid'});
    await p.$eval('#gc-interest [name="consent"]',el=>{el.checked=true});
    await p.$eval('#gc-interest',el=>el.requestSubmit());
    await p.waitForFunction(()=>!document.querySelector('#gc-interest .gc-result').hidden,{timeout:10000});
    ok(requests.length===1&&requests[0].standort==='Goldküste – Küsnacht'&&requests[0].quelle==='warteliste-goldkueste'&&requests[0].quelle_detail==='Küsnacht','Gold Coast waitlist routes exact municipality '+label);
    const ev=await p.evaluate(()=> (window.dataLayer||[]).filter(e=>e&&['formular_senden','form_submit','form_submit_success'].includes(e.event)));
    ok(ev.length===0,'Gold Coast waitlist does not create appointment conversion '+label);
    await p.close();
  }
}
apiMode='ok';

await browser.close(); srv.close();
for (const f of fails) console.log('FAIL  ' + f);
console.log(`en-analytics: ${passes} passed, ${fails.length} failed`);
process.exit(fails.length ? 1 : 0);

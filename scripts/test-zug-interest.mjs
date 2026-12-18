import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { onRequestPost } from '../functions/api/anfrage.js';
import { ZUG_AREAS, ZUG_SOURCE } from '../src/data/zug-interest.mjs';
let mails = [], calls = 0, verified = true, providerOk = true;
const realFetch = globalThis.fetch;
globalThis.fetch = async (url, options) => {
  calls++;
  if (url.includes('/siteverify')) return Response.json({ success: verified });
  assert.equal(url, 'https://api.resend.com/emails');
  mails.push(JSON.parse(options.body));
  return Response.json({ id: 'mock' }, { status: providerOk ? 200 : 503 });
};
const base = { email: 'zug-test@example.com', quelle: ZUG_SOURCE, quelle_detail: 'Baar', consent: 'yes', turnstileToken: 'test' };
const post = async (data) => onRequestPost({
  request: new Request('https://tcm.ch/api/anfrage', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }),
  env: { RESEND_API_KEY: 'mock', TURNSTILE_SECRET: 'mock' }
});
try {
  for (const lang of ['de', 'en']) {
    mails = [];
    const response = await post({ ...base, lang, standort: 'Fake', name: 'Injected name', anliegen: 'Injected concern', angebot_id: 'TCM_CHECKIN', standort_id: 'st-gallen' });
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { ok: true, confirmation_email_sent: true });
    assert.equal(mails.length, 2);
    assert.deepEqual(mails[0].to, ['termine@tcm.ch']);
    assert.match(mails[0].subject, /Warteliste.*Zug.*Baar/);
    assert.match(mails[0].html, /warteliste-zug/);
    assert.doesNotMatch(mails[0].html, /Injected|Fake|TCM_CHECKIN|st-gallen/);
    assert.deepEqual(mails[1].to, [base.email]);
    assert.match(mails[1].html, lang === 'en' ? /lang="en(?:-CH)?"/ : /lang="de-CH"/);
  }
  const before = calls;
  for (const patch of [{ email: 'invalid' }, { consent: '' }, { quelle_detail: '<invalid>' }, { quelle_detail: {} }]) {
    assert.equal((await post({ ...base, ...patch })).status, 422);
  }
  assert.equal(calls, before);
  verified = false;
  mails = [];
  assert.equal((await post(base)).status, 403);
  assert.equal(mails.length, 0);
  verified = true;
  providerOk = false;
  assert.equal((await post(base)).status, 500);
  assert.equal(mails.length, 1);
  assert.ok(ZUG_AREAS.includes('Zug') && ZUG_AREAS.includes('Cham'));
} finally {
  globalThis.fetch = realFetch;
}
console.log('Zug interest API: validation, consent, isolation, acknowledgement and error paths passed.');
if (!process.argv.includes('--api-only')) {
  const paths = ['akupunktur-tcm-zug', 'en/acupuncture-zug'];
  for (const path of paths) {
    const html = readFileSync('dist/' + path + '/index.html', 'utf8');
    assert.ok(html.includes('https://tcm.ch/' + path + '/'));
    for (const pair of paths) assert.ok(html.includes('https://tcm.ch/' + pair + '/'));
    assert.match(html, /id="zug-interest-form"/);
    assert.match(html, /zug_interesse_senden/);
    assert.match(html, /name="gemeinde"/);
    assert.match(html, /CollectionPage/);
    assert.ok(html.includes('/images/luzern-clinic-visualization.webp'));
    assert.match(html, path.startsWith('en/') ? /Illustration – not a photograph of an existing clinic in Zug/ : /Visualisierung – keine Aufnahme einer bestehenden Praxis in Zug/);
    assert.doesNotMatch(html, /<meta[^>]+name="robots"[^>]+content="[^"]*noindex/i);
    assert.match(html, path.startsWith('en/') ? /No TCM\.ch clinic is open in Zug yet/ : /Noch keine geöffnete TCM\.ch Praxis in Zug/);
  }
  for (const [hub, target, status] of [
    ['standorte', '/akupunktur-tcm-zug/', 'In Vorbereitung'],
    ['en/locations', '/en/acupuncture-zug/', 'In preparation']
  ]) {
    const html = readFileSync('dist/' + hub + '/index.html', 'utf8');
    const disclosure = html.match(/<details\b[^>]*id="standorte-weitere"[^>]*>[\s\S]*?<\/details>/)?.[0];
    assert.ok(disclosure, hub + ' additional locations disclosure missing');
    assert.doesNotMatch(disclosure.split('>')[0], /\sopen(?:\s|=|$)/);
    const links = [...disclosure.matchAll(/<a\b[^>]*class="std-partner-row"[^>]*>[\s\S]*?<\/a>/g)].map(m => m[0]);
    const zug = links.filter(link => link.includes('href="' + target + '"'));
    assert.equal(zug.length, 1, hub + ' must have exactly one Zug planning row');
    assert.ok(zug[0].includes(status));
    assert.doesNotMatch(zug[0], /data-pick|openContactForm|#standorte-anfrage|tel:/);
    assert.doesNotMatch(html.replace(disclosure, ''), /<article\b[^>]*class="stdc stdc--clinic"[^>]*aria-label="[^"]*\bZug\b/);
  }
  const sitemap = readdirSync('dist').filter(x => /^sitemap.*\.xml$/.test(x)).map(x => readFileSync('dist/' + x, 'utf8')).join('');
  for (const path of paths) assert.ok(sitemap.includes('https://tcm.ch/' + path + '/'), path + ' missing from sitemap');
  console.log('Zug built routes: bilingual pages, prelaunch text, indexability and sitemap passed.');
}

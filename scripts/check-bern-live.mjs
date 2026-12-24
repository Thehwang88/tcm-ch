// Build gate: the live Bern route must use the same operating-clinic template as Basel.
// Checks the generated HTML, not only source data, to catch stale waitlist templates.
import { existsSync, readFileSync } from 'node:fs';

const filename = 'dist/standorte/bern/index.html';
if (!existsSync(filename)) {
  console.error('Bern build gate: missing ' + filename);
  process.exit(1);
}
const html = readFileSync(filename, 'utf8');

const hero = (html.match(/<section class="lsr-hero[^"]*std-sg-hero[\s\S]*?<\/section>/) || [''])[0];

const gbp = 'https://share.google/1gY4v3FT4dMlSCJjQ';
const en = readFileSync('dist/en/locations/bern/index.html', 'utf8');
const hasGbp = (page) => page.includes('href="' + gbp + '"') && page.includes('"sameAs":["' + gbp + '"]');
const checks = [
  ['owner-supplied GBP linked in DE and EN page and schema', hasGbp(html) && hasGbp(en)],
  ['existing DE address-based embed retained', html.includes('https://www.google.com/maps?q=Marktgasse%2050%2C%203011%20Bern%2C%20Schweiz')],
  ['address-based directions retained', html.includes('destination=Marktgasse%2050%2C%203011%20Bern%2C%20Schweiz')],
  ['shared premium clinic hero (as Basel)', /class="lsr-hero hlsg std-sg-hero(?:\s|")/.test(html)],
  ['shared hero video (as Basel): responsive sources + poster', /<video\b[^>]*preload="none"[^>]*poster="\/videos\/hero-praxis\/hwang-praxis-poster-1280\.webp"/.test(hero)
    && hero.includes('hwang-praxis-640.mp4') && hero.includes('hwang-praxis-1280.webm')],
  ['wall-logo not used as hero image', !hero.includes('bern-marktgasse-logo-wall')],
  ['wall-logo kept in real clinic photo area', /class="(?:sgt-foto|up-mobile-clinic-photo)"[\s\S]{0,400}bern-marktgasse-logo-wall\.avif/.test(html)],
  ['practice text fully visible (not clipped after 2 paragraphs)', /class="[^"]*sgt--praxis sgt--text-voll/.test(html) && html.includes('direkt im Zentrum von Bern')],
  ['correct clinic address', html.includes('Marktgasse 50') && html.includes('3011 Bern')],
  ['regular opening hours', /Mo–Sa[\s\S]{0,120}7:30–19:30 Uhr/.test(html) && /So[\s\S]{0,120}8:00–17:00 Uhr/.test(html) && html.includes('"Mo-Sa 07:30-19:30"') && html.includes('"Su 08:00-17:00"')],
  ['direct booking section', /id="sgt-h"[^>]*>Termin in\s*<em>Bern<\/em>/.test(html)],
  ['active appointment form', html.includes('id="anfrage-box"') && html.includes('Termin anfragen')],
  ['canonical URL unchanged', html.includes('https://tcm.ch/standorte/bern/')],
  ['eligible for indexing', !/<meta\b[^>]*name="robots"[^>]*content="[^"]*noindex/i.test(html)],
  ['legacy waitlist landing absent',
    !/Vormerken für Bern|Termininteresse Bern|TCM\.ch baut einen neuen Standort in Bern auf|sobald die Terminvergabe in Bern startet/i.test(html)],
];

let failures = 0;
for (const [name, passed] of checks) {
  console.log((passed ? '✓ ' : '✗ ') + 'Bern: ' + name);
  if (!passed) failures++;
}
if (failures) {
  console.error('Bern build gate failed with ' + failures + ' error(s). Do not deploy stale Bern HTML.');
  process.exit(1);
}
console.log('Bern active-clinic page: all checks passed.');

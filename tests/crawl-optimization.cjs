const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {parse} = require('parse5');
const releaseDates = require('../content/search-lastmod.json');

const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const attribute = (node, name) => node.attrs?.find(attribute => attribute.name === name)?.value;
const elements = node => [node, ...(node.childNodes || []).flatMap(elements)];
const content = node => node.nodeName === '#text' ? node.value : (node.childNodes || []).map(content).join('');
const hasClass = (node, name) => attribute(node, 'class')?.split(/\s+/).includes(name);

const stormwaterPath = '/services/plumbing-drainage-gas/';
const roofPath = '/services/roofing-waterproofing/';
const links = [
  [roofPath, node => attribute(node, 'id') === 'questions', stormwaterPath, '#stormwater-backup'],
  [stormwaterPath, node => attribute(node, 'id') === 'stormwater-backup', roofPath, '#solutions'],
  ['/services/', node => hasClass(node, 'directory-intro'), '/services/building-maintenance/'],
  ['/areas/melbourne/north-east/', node => hasClass(node, 'rr-coverage-body'), '/services/building-maintenance/'],
  ['/areas/melbourne/north-west/', node => hasClass(node, 'rr-coverage-body'), '/services/building-maintenance/'],
  ['/sectors/offices/', node => attribute(node, 'id') === 'scope-4', '/insights/maintenance-plan/'],
  ['/insights/maintenance-plan/', node => hasClass(node, 'led-methods'), '/services/building-maintenance/'],
];

for (const language of ['en', 'zh']) {
  for (const [route, scope, target, hash = ''] of links) {
    const file = path.join(language === 'en' ? '_ellisl10n' : '', route, 'index.html');
    const main = elements(parse(read(file))).find(node => node.tagName === 'main');
    assert(main, 'Missing main content for ' + route);
    const region = elements(main).find(scope);
    assert(region, 'Missing existing link container for ' + route);
    const link = elements(region).find(node => node.tagName === 'a' &&
      attribute(node, 'href') === target + '?lang=' + language + hash);
    assert(link && content(link).trim(), route + ' requires a contextual link to ' + target + ' in ' + language);
  }
  const plumbing = parse(read(path.join(language === 'en' ? '_ellisl10n' : '', stormwaterPath, 'index.html')));
  const stormwater = elements(plumbing).find(node => attribute(node, 'id') === 'stormwater-backup');
  const explanations = elements(stormwater).filter(node => attribute(node, 'data-specialist-scope') !== undefined);
  assert.deepEqual(explanations.map(node => attribute(node, 'data-specialist-scope')), ['0','1','2','3']);
  assert.deepEqual(explanations.filter(node => attribute(node, 'hidden') === undefined)
    .map(node => attribute(node, 'data-specialist-scope')), ['1'], 'The linked drainage explanation is visible by default');
  const service = read(path.join(language === 'en' ? '_ellisl10n' : '', 'services/building-maintenance/index.html'));
  const guide = elements(parse(service)).find(node => hasClass(node, 'su-illustration-label'));
  assert.match(content(guide), language === 'en' ? /Illustrative example/ : /维修场景示意/);
}

const sitemap = read('sitemap.xml');
const indexedRoutes = new Map();
for (const [, href, date] of sitemap.matchAll(/<url><loc>([^<]+)<\/loc>(?:<lastmod>([^<]+)<\/lastmod>)?<\/url>/g)) {
  const url = new URL(href);
  const language = url.searchParams.get('lang');
  assert.equal(url.search, '?lang=' + language);
  assert.equal(date, releaseDates[url.pathname]?.date, 'Sitemap date differs from the release record for ' + href);
  const languages = indexedRoutes.get(url.pathname) || new Set();
  assert(!languages.has(language), 'Duplicate sitemap entry for ' + href);
  languages.add(language);
  indexedRoutes.set(url.pathname, languages);
}
assert.equal(indexedRoutes.size, 69);
for (const languages of indexedRoutes.values()) assert.deepEqual([...languages].sort(), ['en', 'zh']);
console.log('Crawl optimisation: bilingual contextual links, illustrative repair labels and 138 sitemap dates checked.');

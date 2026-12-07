const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {parse} = require('parse5');
const {articles,libraryArticles,serviceArticles,categories} = require('../content/technical-notes.cjs');
const {serviceSlugs,articleSlugs} = require('../content/site-data.cjs');
const {canonicalUrl,origin} = require('../content/search-config.cjs');
const {routes} = require('../vercel.json');
const editorialDates = require('../content/search-lastmod.json');
const localeRoute = new RegExp(routes.find(route=>route.dest==='/api/normalize-page?__ellisPage=$1').src);

const root = path.resolve(__dirname,'..');
const read = file => fs.readFileSync(path.join(root,file),'utf8');
const attribute = (node,key) => node.attrs?.find(item=>item.name===key)?.value;
const hasClass = (node,cls) => attribute(node,'class')?.split(/\s+/).includes(cls);
function* tree(node) {
 yield node;
 for (const child of node.childNodes || []) yield* tree(child);
}
function page(route,lang) {
 const filename = (lang==='en'?'_ellisl10n':'') + route + 'index.html';
 return [...tree(parse(read(filename)))];
}
const urls = nodes => nodes.filter(node=>node.tagName==='a').map(node=>attribute(node,'href'));
const sitemap = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(([,url])=>url);
assert.equal(new Set(sitemap).size,sitemap.length,'Sitemap URL uniqueness');
const editorialArticles = require('../content/commercial-maintenance-articles.json');
assert.equal(libraryArticles.length,24+editorialArticles.length+articleSlugs.length);
assert.equal(new Set(editorialArticles.map(article=>article.slug)).size,editorialArticles.length);
assert.deepEqual(articles.map(article=>article.slug),libraryArticles.map(article=>article.slug));
const homeSlugs = new Set(articleSlugs);
for (const category of Object.keys(categories)) {
 assert.equal(serviceArticles.filter(article=>article.category===category&&!article.editorial).length,2,category+' original technical notes');
}
assert.equal(new Set(articles.map(article=>article.slug)).size,articles.length);
const bySlug = new Map(articles.map(article=>[article.slug,article]));

const articleHeadings = {zh:'## 技术文章（简体中文）',en:'## Technical articles (English)'};
const discoverySections = read('llms.txt').split(/^## /m).slice(1).map(section=>('## '+section).trimEnd().split(/\r?\n/));
for (const [lang, heading] of Object.entries(articleHeadings)) {
 const sections = discoverySections.filter(([title])=>title===heading);
 assert.equal(sections.length,1,lang+' has one technical article directory in llms.txt');
 const actual = sections[0].slice(1).filter(Boolean);
 const expected = libraryArticles.map(article=>{
  const title = article.title[lang==='en'?1:0].replace(/\s+/g,' ').trim();
  return `- [${title}](${canonicalUrl(article.route,lang)})`;
 });
 assert.deepEqual(actual.sort(),expected.sort(),lang+' llms.txt lists every article once with its localized title and URL');
}

for (const lang of ['zh','en']) {
 const library = page('/insights/',lang);
 assert.equal(library.filter(node=>node.tagName==='h1').length,1);
 assert.equal(library.filter(node=>node.tagName==='button'&&attribute(node,'data-tn-filter')).length,13);
 assert.equal(library.filter(node=>attribute(node,'data-tn-category')).length,libraryArticles.length);
 assert.equal(library.filter(node=>hasClass(node,'tn-feature')).length,1);
 const graph = JSON.parse(library.find(node=>attribute(node,'type')==='application/ld+json').childNodes[0].value)['@graph'];
 assert.deepEqual(graph.find(entity=>entity['@type']==='ItemList').itemListElement.map(item=>item.url),
  libraryArticles.map(article=>canonicalUrl(article.route,lang)));
 for (const article of articles) {
  const {route} = article;
  assert(localeRoute.test(route),route+' served as English HTML by Vercel');
  const local = base => base+'?lang='+lang;
  const isHomeArticle = homeSlugs.has(article.slug);
  const card = library.find(node=>attribute(node,'id')==='tn-card-'+article.slug);
  const title = [...tree(card)].find(node=>node.tagName==='h2');
  assert.deepEqual(urls([...tree(title)]),[local(route)],route+' linked from the visible card title');
  assert(urls([...tree(card)]).includes(local(route)),route+' discoverable in initial library HTML');
  if(isHomeArticle)assert(urls(page('/',lang)).includes(local(route)),route+' still linked from home');
  const nodes = page(route,lang);
  assert.equal(nodes.filter(node=>node.tagName==='h1').length,1,route);
  const main = [...tree(nodes.find(node=>node.tagName==='main'))];
  const mainLinks = urls(main);
  assert(mainLinks.every(href=>href.startsWith('#')||(href.startsWith('/')&&!href.startsWith('//'))),route+' no external links');
  assert(!mainLinks.includes('#tn-references'),route+' no references TOC entry');
  assert(!main.some(node=>attribute(node,'id')==='tn-references'||hasClass(node,'tn-bibliography')),route+' no public bibliography');
  if (article.editorial) {
   assert(main.some(node=>hasClass(node,'field-topic')&&hasClass(node,'led-manual')),route+' shared field manual');
   assert(mainLinks.includes(local('/contact/')+'#contact-enquiry-form'),route+' contextual enquiry link');
   assert.equal(main.filter(node=>hasClass(node,'led-questions')).length,1,route+' renders article questions');
  } else {
   assert.equal(main.filter(node=>hasClass(node,'tn-diagnostic-note')).length,1,route+' topic-specific evidence interpretation');
  }
  for (const href of mainLinks.filter(href=>href.startsWith('#'))) {
   assert(main.some(node=>attribute(node,'id')===href.slice(1)),route+' valid anchor '+href);
  }
  assert(mainLinks.includes(local('/services/'+article.primary+'/')),route+' primary service');
  const related = main.find(node=>hasClass(node,'tn-related'));
  assert.equal(article.related.length,2);
  for(const slug of article.related) assert(urls([...tree(related)]).includes(local(bySlug.get(slug).route)));
  const primary = page('/services/'+article.primary+'/',lang).find(node=>hasClass(node,'tn-service-notes'));
  if (isHomeArticle) {
   assert(main.some(node=>hasClass(node,'field-topic')&&hasClass(node,'led-manual')),route+' shared field manual');
   for (const id of ['mechanism','evidence','methods','verification','questions']) {
    assert(main.some(node=>node.tagName==='section'&&attribute(node,'id')==='tn-'+id),route+' renders '+id);
   }
  }
  assert.equal(urls([...tree(primary)]).filter(href=>href===local(route)).length,1,route+' exactly one reciprocal service link');
  const tableCount=article.editorial?article.editorial.flatMap(section=>section.blocks).filter(([kind])=>kind==='table').length:1;
  assert.equal(main.filter(node=>node.tagName==='table').length,tableCount,route+' semantic table');
  assert.equal(main.filter(node=>node.tagName==='td').length,6*tableCount,route+' data cells');
  const canonical = canonicalUrl(route,lang);
  assert.equal(attribute(nodes.find(node=>attribute(node,'rel')==='canonical'),'href'),canonical);
  assert(nodes.some(node=>attribute(node,'hreflang')==='en-AU'&&attribute(node,'href')===canonicalUrl(route,'en')));
  assert(nodes.some(node=>attribute(node,'hreflang')==='zh-CN'&&attribute(node,'href')===canonicalUrl(route,'zh')));
  assert(sitemap.includes(canonical));
  const json = nodes.filter(node=>attribute(node,'type')==='application/ld+json').map(node=>JSON.parse(node.childNodes[0].value));
  assert.equal(json.length,1,route+' one structured data graph');
  const schema = json[0]['@graph'].find(entity=>entity['@type']==='Article');
  assert.equal(schema.url,canonical);
  assert.equal(schema.inLanguage,lang==='en'?'en-AU':'zh-CN');
  assert.equal(schema.headline,article.title[lang==='en'?1:0].replaceAll('\n',' '));
  assert.equal(schema.author['@id'],origin+'/#ellis-organization');
  assert(json[0]['@graph'].some(entity=>entity['@id']===schema.mainEntityOfPage['@id']&&entity.url===canonical));
  assert.equal(schema.datePublished,article.publishedAt || article.publishedOn);
  const modified = editorialDates[route]?.date;
  assert.equal(schema.dateModified,Date.parse(modified)>Date.parse(schema.datePublished)?modified:undefined);
  for(const node of main.filter(node=>node.tagName==='img')){
   const src=attribute(node,'src').split('?')[0];
   assert(fs.existsSync(path.join(root,src)),route+' existing visual '+src);
  }
 }
 for(const slug of serviceSlugs){
  const service=page('/services/'+slug+'/',lang);
  const section=service.find(node=>hasClass(node,'tn-service-notes'));
  const required = articles.filter(article=>article.primary===slug || (!homeSlugs.has(article.slug) &&
   (article.secondary===slug || article.methods?.some(([, , scope])=>scope?.slug===slug))));
  const destinations = urls([...tree(section)]);
  assert.equal(destinations.length,required.length,slug+' article link count');
  for (const article of required) assert(destinations.includes(article.route+'?lang='+lang));
  assert(required.length,slug+' has articles');
 }
}
console.log(`Technical notes: ${libraryArticles.length} library articles, ${homeSlugs.size} homepage field manuals, 13 filters, ${articles.length*2} prerendered locale pages and no article external links.`);

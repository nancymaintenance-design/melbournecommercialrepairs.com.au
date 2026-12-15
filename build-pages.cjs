/* Build real, source-backed detail pages without adding a framework. */
const fs=require('fs'),path=require('path');
const versionAssets=require('./content/asset-versions.cjs');
const {origin,localeHead,homeMeta}=require('./content/search-config.cjs');
const root=__dirname,data=require('./content/site-data.cjs');
const {serviceSlugs,sectorSlugs,articleSlugs}=data;
const areaRegions=require('./content/area-data.cjs');
const areaTheatre=require('./content/area-theatre.cjs');
const {withHomeSceneImages}=require('./content/responsive-stage-images.cjs');
const stageScript='<script src="/stage-images.js" defer></script>';
const areaDetail=require('./content/area-detail.cjs');
const contactPage=require('./content/contact-page.cjs');
const footerTransition=require('./content/footer-transition.cjs');
const technicalNotes=require('./content/technical-notes-render.cjs');
const e=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const dual=(tag,zh,en,cls='')=>`<${tag}${cls?` class="${cls}"`:''} data-zh="${e(zh)}" data-en="${e(en)}">${e(zh)}</${tag}>`;
const business=require('./business.json');
const external=(url,zh,en,cls='text-link')=>`<a class="${cls}" href="${e(url)}" target="_blank" rel="noopener noreferrer" data-zh="${e(zh)}" data-en="${e(en)}">${e(zh)}</a>`;
const registration=`<div class="business-registration"><p class="micro-label">COMPANY REGISTRATION</p><h3>${business.legalName}</h3><dl class="registration-grid">${[
 ['澳大利亚商业号码','Australian Business Number',business.abn],['公司号码','Australian Company Number',business.acn],['登记类型','Entity type',dual('span','澳大利亚私人公司',business.entityType)],['ABN 状态','ABN status',dual('span','有效 · 自 2020 年 11 月 11 日起','Active since 11 November 2020')],['GST 登记','GST registration',dual('span','自 2020 年 11 月 11 日起登记','Registered since 11 November 2020')],['主要经营登记地区','Main business location',business.registeredRegion]
 ].map(([zh,en,value])=>`<div>${dual('dt',zh,en)}<dd>${value}</dd></div>`).join('')}</dl>${external(business.registerUrl,'官方 ABN 登记资料 ↗','ABN Lookup record ↗')}${dual('p','我们于 2026 年 11 月 13 日核对登记资料','We checked the registration details on 13 November 2026','registration-date')}</div>`;
const mapSection=require('./content/home-location.cjs').section(business);
const organizationSchema=`<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'Organization','@id':origin+'/#ellis-organization',url:origin+'/',name:business.name,legalName:business.legalName,taxID:business.abn,identifier:[{'@type':'PropertyValue',propertyID:'ABN',value:business.abn},{'@type':'PropertyValue',propertyID:'ACN',value:business.acn}],address:{'@type':'PostalAddress',addressRegion:business.addressRegion,streetAddress:business.streetAddress,addressLocality:business.addressLocality,postalCode:business.postalCode,addressCountry:'AU'},telephone:business.telephone,email:business.email,areaServed:{'@type':'City',name:'Melbourne'},sameAs:[business.registerUrl,business.mapsUrl]})}</script>`;
let home=fs.readFileSync(path.join(root,'index.html'),'utf8');
home=require('./navigation.cjs').rewrite(home);
home=home.replace(/<script[^>]*src="\/?locale-ui\.js[^"]*"[^>]*><\/script>/g,'').replace(/(<script\b[^>]*src="\/?app\.js(?:\?[^"]*)?"[^>]*>)/,'<script src="/locale-ui.js" defer></script>$1');
home=home.replace(/<link\b[^>]*href="\/?navigation-refinement\.css(?:\?[^\"]*)?"[^>]*>/g,'').replace('</head>','<link rel="stylesheet" href="/navigation-refinement.css"></head>');
home=home.replace(/(<a[^>]*class="brand"[^>]*href=")#[^"]*/,'$1/').replace(/(<a href=")#home(" class="brand")/,'$1/$2');
let footer=require('./content/footer.cjs')(business);
footer=footer.replace('href="/#about"','href="/about/" data-local-page');
footer=footer.replaceAll('href="/#faq"','href="/faq/"').replaceAll('href="/#contact"','href="/contact/"');
fs.writeFileSync(path.join(root,'footer.html'),footer);
home=home.replace(/<section id="about"[\s\S]*?<\/section>/,require('./home-about-brand.js').section(business,registration));
if(!home.includes('home-about-brand.js'))home=home.replace(/<script src="app\.js(?:\?[^\"]*)?"/,match=>'<link rel="stylesheet" href="home-about-brand.css"><script src="home-about-brand.js" defer></script>'+match);
home=home.replace(/\s*<section id="location"[\s\S]*?<\/section>/,'');
home=home.replace(/\s*<section id="contact"[\s\S]*?<\/section>/,'');
home=home.replace('</main>',mapSection+'\n'+require('./content/home-contact.cjs').section()+'\n</main>');
home=home.replace(/\s*<script type="application\/ld\+json">[\s\S]*?<\/script>\s*/g,'').replace('</head>',organizationSchema+'\n</head>');
home=home.replace(/<!-- home-locales:start -->[\s\S]*?<!-- home-locales:end -->/,'').replace('</head>',`<!-- home-locales:start -->${localeHead(homeMeta)}<!-- home-locales:end --></head>`);
home=home.replace(/<a class="sector-directory-link\b[^\"]*"[\s\S]*?<\/a>/g,'').replace(/<div class="sector-layout"/, '<a class="sector-directory-link text-link" href="/sectors/" data-local-page data-zh="查看全部 8 类物业维护详情 ↗" data-en="Explore all 8 property maintenance pages ↗">查看全部 8 类物业维护详情 ↗</a><div class="sector-layout"');
home=home.replace(/<footer[\s\S]*?<\/footer>/,footer.trim());
home=home.replace(/<link\b[^>]*href="\/?footer-brand\.css(?:\?[^\"]*)?"[^>]*>/g,'');
home=home.replace(/<link\b[^>]*href="\/?home-project-process\.css(?:\?[^\"]*)?"[^>]*>/g,'').replace('</head>','<link rel="stylesheet" href="/home-project-process.css"></head>');
const header=home.match(/  <header[\s\S]*?<\/header>/)[0].replace(/href="#/g,'href="/#').replace(/src="assets\//g,'src="/assets/');
const cards=(items,base,slugs)=>`<div class="detail-links">${items.map((x,i)=>`<a href="/${base}/${slugs[i]}/" data-local-page>${dual('h3',x.zh,x.en)}${dual('p',x.subZh||x.descZh||x.catZh,x.subEn||x.descEn||x.catEn)}<span aria-hidden="true">↗</span></a>`).join('')}</div>`;
function page(route,zh,en,content,related='',options={}){
 const areaOverview=route==='areas/melbourne',areaRegion=options.areaRegion===true;
 const compactPages={insights:['insights-editorial','insights-editorial-page'],faq:['faq-stage','faq-index-page'],about:['about-profile','about-profile-page']};
 const compactPage=compactPages[route];
 if(compactPage&&!options.technical){content='';related='';}
 if(route==='privacy')content+=dual('h2','Google 地图','Google Maps')+dual('p','首页嵌入 Google 地图。加载地图时，浏览器会连接 Google，其隐私政策适用于地图服务。你也可以通过地图链接直接打开商家位置。','The homepage embeds Google Maps. Loading the map connects your browser to Google, whose privacy policy applies to the map service. You can also open our business location using the map link.')+external('https://policies.google.com/privacy','Google 隐私政策 ↗','Google privacy policy ↗');
 const metadata={route:'/'+route+'/',titleZh:options.titleZh||zh+' | Ellis Services Group Melbourne',titleEn:options.titleEn||en+' | Ellis Services Group Melbourne',descriptionZh:options.descriptionZh||zh+'。Ellis Services Group 为墨尔本商业物业统筹维修与维护项目。',descriptionEn:options.descriptionEn||en+'. We coordinate commercial property repairs and maintenance in Melbourne.'};
 const topic=options.topic;
 const heading=options.serviceReference||options.technical?'':compactPage?(route==='faq'?require('./content/faq-stage.cjs').section(data.faqs,data.services,serviceSlugs):require('./content/about-profile.cjs').section(business,registration)):areaOverview?areaTheatre.section({home:false}):areaRegion?'':route==='contact'?contactPage.section(data.services,data.sectors):route==='services'?require('./content/service-directory.cjs').section(data.services,serviceSlugs,zh,en):route==='sectors'?require('./content/sector-explorer.cjs').section(data.sectors,sectorSlugs,zh,en):require('./content/design-shell.cjs').heading(route,zh,en,options);
 const pageHead=localeHead(metadata)+(options.extraHead||'');
 const html=`<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${e(metadata.titleZh)}</title><meta name="description" content="${e(metadata.descriptionZh)}">${pageHead}<link rel="icon" href="/assets/ellis-services-logo.png"><link rel="stylesheet" href="/style.css"><link rel="stylesheet" href="/lower.css"><link rel="stylesheet" href="/cinematic.css"><link rel="stylesheet" href="/continuous.css"><link rel="stylesheet" href="/designer.css?v=20261114-13"><script src="/locale-ui.js" defer></script>${route==='contact'?'<script src="/contact-page.js" defer></script>':''}<script src="/detail.js" defer></script><script src="/designer-motion.js?v=20261114-13" defer></script></head><body class="cinematic-v2 detail-page${topic?' content-detail':''}${route==='contact'?' contact-page':''}${areaOverview?' area-overview-page':areaRegion?' area-region-page':''}"><a class="skip-link" href="#main">Skip to content</a>${header}<main id="main" class="detail-main"><nav class="breadcrumbs"><a href="/" data-zh="首页" data-en="Home">首页</a><span aria-hidden="true"> / </span>${topic?`<a href="/${topic.isService?'services':'sectors'}/" data-local-page data-zh="${topic.isService?'服务目录':'商业场景'}" data-en="${topic.isService?'Services':'Property sectors'}">${topic.isService?'服务目录':'商业场景'}</a><span aria-hidden="true"> / </span>`:''}<span data-zh="${e(zh)}" data-en="${e(en)}">${e(zh)}</span></nav>${heading}${content}${related}</main>${footer}</body></html>`;
 const areaAssets=areaOverview||areaRegion?'<link rel="stylesheet" href="/area-theatre.css">'+(areaOverview?stageScript+'<script src="/area-theatre.js" defer></script>':''):'';
 const customContent=['services','sectors'].includes(route)||areaOverview||areaRegion||!!compactPage||options.serviceReference||options.technical;
 const compactAssets=options.technical?(route==='insights'?'<link rel="stylesheet" href="/compact-index-shell.css">':'')+technicalNotes.assets:compactPage?`<link rel="stylesheet" href="/compact-index-shell.css"><link rel="stylesheet" href="/${compactPage[0]}.css"><script src="/${compactPage[0]}.js" defer></script>`:'';
 const finalHtml=html.replace('</head>',`<link rel="stylesheet" href="/inner-flow.css">${route==='services'?'<link rel="stylesheet" href="/service-directory.css"><script src="/service-directory.js" defer></script>':route==='sectors'?'<link rel="stylesheet" href="/sector-explorer.css"><link rel="stylesheet" href="/vendor/ellis-hotspot-kit/ellis-explorer.css"><link rel="stylesheet" href="/sector-hotspot-kit.css"><script src="/vendor/ellis-hotspot-kit/ellis-sectors.js" defer></script><script src="/vendor/ellis-hotspot-kit/ellis-explorer.js" defer></script><script src="/sector-hotspot-kit.js" defer></script>':''}`+areaAssets+compactAssets+'<link rel="stylesheet" href="/navigation-refinement.css"><link rel="stylesheet" href="/readability-refinement.css">'+organizationSchema+'</head>').replace('class="cinematic-v2 detail-page','class="cinematic-v2 designer-detail detail-page'+(compactPage?' '+compactPage[1]:'')+(options.technical?' tn-page':'')).replace('<main id="main"',require('./content/design-shell.cjs').rail+'<main id="main"').replace(heading+content,heading+(customContent?content:'<div id="page-content" class="designer-page-content">'+content+'</div>'));
 const ending=footerTransition.ending(options.technical?'insights':route,{topic,areaOverview,areaRegion});
 const withFooterShell=finalHtml.replace('class="cinematic-v2 designer-detail detail-page','class="cinematic-v2 designer-detail detail-page'+(options.serviceReference?' service-reference-page':'')).replace('<main id="main" class="detail-main">','<main id="main" class="detail-main"'+footerTransition.attributes(ending)+'>').replace(footer,footerTransition.wrap(footer,ending));
 const dest=path.join(root,route,'index.html');fs.mkdirSync(path.dirname(dest),{recursive:true});fs.writeFileSync(dest,versionAssets(withFooterShell.replace('</head>','<link rel="stylesheet" href="/footer-brand.css"><link rel="stylesheet" href="/inner-footer-transition.css"><script src="/inner-footer-transition.js" defer></script>'+(options.serviceReference?'<link rel="stylesheet" href="/service-reference.css"><link rel="stylesheet" href="/service-reference-fidelity.css">':'')+'</head>'),root));
}
const topicRecords=require('./content/render-topics.cjs')(page,data,serviceSlugs,sectorSlugs);
page('services','墨尔本商业维护服务','Commercial maintenance services in Melbourne','','',{
 descriptionZh:'我们在墨尔本安排建筑维修、屋面防水、商业水电、空调保养、室外工程与退租恢复。我们负责现场检查、报价、施工和交接。',
 descriptionEn:'We organise building repairs, roofing and waterproofing, electrical, plumbing, HVAC, external works and make good across Melbourne, from inspection to handover.'
});
page('sectors','按物业类型查看商业维修与维护服务','Commercial Property Maintenance by Property Type','','',{
 descriptionZh:'我们为墨尔本的办公室、商铺、仓库和其他商业物业统筹维修，按场地用途安排检查、报价和进场。',
 descriptionEn:'We repair Melbourne offices, shops, warehouses and other commercial properties. We plan inspections, quotes and access around how each property operates.'
});
page('about','关于 Ellis Services Group','About Ellis Services Group','','',{
 descriptionZh:'我们是 ELLIS Services Group。我们为墨尔本商业物业安排建筑、楼宇设备和室外维修，从现场检查与报价到完工交接。',
 descriptionEn:'We’re Ellis Services Group. We coordinate building, equipment and outdoor repairs for Melbourne commercial properties, from inspection and quote to handover.'
});
page('insights',...technicalNotes.libraryTitle,technicalNotes.library(),'',{
 technical:true,extraHead:'<link rel="stylesheet" href="/technical-stage.css"><script src="/technical-stage.js" defer></script>',
 descriptionZh:`查阅 ${technicalNotes.libraryArticles.length} 篇墨尔本商业物业维护文章，了解故障排查、维修安排、预算和验收记录。`,
 descriptionEn:`Explore ${technicalNotes.libraryArticles.length} articles on Melbourne commercial maintenance, covering fault diagnosis, repair options, budgets and handover.`
});
for(const article of technicalNotes.articles){
 const [zh,en]=article.title.map(title=>title.replaceAll('\n',' '));
 const [descriptionZh,descriptionEn]=article.summary;
 const schema=JSON.stringify(technicalNotes.schema(article)).replaceAll('<','\\u003c');
 page(article.route.slice(1,-1),zh,en,technicalNotes.detail(article),'',{
  technical:true,descriptionZh,descriptionEn,
  ...(article.metaTitle && {titleZh:article.metaTitle[0],titleEn:article.metaTitle[1]}),extraHead:'<script type="application/ld+json">'+schema+'</script>'+technicalNotes.detailAssets
 });
}
page('areas/melbourne','墨尔本服务地区','Service area: Melbourne','');
areaRegions.forEach(region=>{
 const locationEn=/Melbourne/i.test(region.en)?region.en:region.en+', Melbourne';
 page(region.route.replace(/^\/+|\/+$/g,''),region.zh+'商业物业维护',region.en+': commercial property maintenance',areaDetail.section(region,areaRegions,{heading:true}),'',{
  areaRegion:true,
  titleZh:'墨尔本'+region.zh+'商业物业维护 | Ellis Services Group',
  titleEn:locationEn+' Commercial Property Maintenance | Ellis Services Group',
  descriptionZh:'我们为墨尔本'+region.zh+'商业物业安排建筑、设备与场地维护，确认现场进入条件、作业时段、工种范围和完工记录。',
  descriptionEn:'We coordinate commercial property maintenance in '+locationEn+', confirming site access, work periods, trade scope and completion records.'
 });
});
page('privacy','隐私说明','Privacy information',require('./content/enquiry-privacy.cjs')(dual));
page('faq','商业物业维护常见问题','Commercial Property Maintenance FAQs',`<section class="topic-faq" data-entrance>${dual('h2','先了解，再安排现场','Understand the work. Plan the visit.')}<div class="topic-faq-list">${data.faqs.map(f=>`<details><summary>${dual('span',f[0],f[1])}<span class="faq-symbol" aria-hidden="true">+</span></summary>${dual('p',f[2],f[3])}</details>`).join('')}</div></section>`,dual('h2','按具体任务了解服务','Explore the work by service')+cards(data.services,'services',serviceSlugs),{intro:['我们回答商业物业报修、分项报价、营业期间进场和完工记录的常见问题。','We answer common questions about commercial repairs, itemised quotes, access during trading and completion records.']});
page('contact',contactPage.titleZh,contactPage.titleEn,'','',{
 descriptionZh:'联系我们安排墨尔本商业物业维修。我们核对故障和进场条件，安排检查，并明确施工范围和报价。',
 descriptionEn:'Contact us about repairs or maintenance for your Melbourne commercial property. We review the fault and access, arrange an inspection and confirm the quote.',
 extraHead:'<link rel="stylesheet" href="/contact-page.css">'
});
// Provide the same real links in the initial HTML, including without JavaScript.
home=home.replace(/<div class="service-grid" id="service-grid">[\s\S]*?<\/div>\s*<div class="service-bottom">/,`<div class="service-grid" id="service-grid">${data.services.map((x,i)=>`<a class="service-card" href="/services/${serviceSlugs[i]}/" data-local-page data-service="${i}"><div class="service-card-top"><span>${String(i+1).padStart(2,'0')} / 12</span></div><h3>${e(x.zh)}</h3><p>${e(x.subZh)}</p><span class="service-card-arrow">↗</span></a>`).join('')}</div><div class="service-bottom">`);
home=home.replace(/<section id="news"[\s\S]*?<\/section>/,require('./home-news-magazine.js').section(data.articles,articleSlugs));
if(!home.includes('home-news-magazine.js'))home=home.replace(/<script src="app\.js(?:\?[^\"]*)?"/,match=>'<link rel="stylesheet" href="home-news-magazine.css"><script src="home-news-magazine.js" defer></script>'+match);
const ribbonCycle=data.services.map(x=>`<b data-zh="${e(x.zh)}" data-en="${e(x.en)}">${e(x.zh)}</b><i>·</i>`).join('');
home=home.replace(/<div class="service-ribbon"[^>]*>[\s\S]*?<\/div><\/div>/,`<div class="service-ribbon" aria-hidden="true"><div class="ribbon-track"><span class="ribbon-group">${ribbonCycle}</span><span class="ribbon-group">${ribbonCycle}</span></div></div>`);
home=home.replace(/<section id="faq"[\s\S]*?<\/section>/,require('./content/home-faq-fold.cjs').section());
if(!home.includes('home-faq-fold.js'))home=home.replace(/<script src="app\.js(?:\?[^\"]*)?"/,match=>'<link rel="stylesheet" href="home-faq-fold.css"><script src="home-faq-fold.js" defer></script>'+match);
home=home.replace(/<section id="services"[\s\S]*?<\/section>/,require('./service-showcase.js').section(data.services,serviceSlugs));
if(!home.includes('service-showcase.css'))home=home.replace(/<script src="app\.js(?:\?[^\"]*)?"/, '<link rel="stylesheet" href="service-showcase.css"><script src="service-showcase.js" defer></script><script src="app.js"');
const selectorStart=home.search(/<div class="sector-layout"(?:\s|>)/);
if(selectorStart>=0){const tags=/<\/?div\b[^>]*>/g;tags.lastIndex=selectorStart;let depth=0,tag,selectorEnd;while((tag=tags.exec(home))){depth+=tag[0].startsWith('</')?-1:1;if(!depth){selectorEnd=tags.lastIndex;break}}if(!selectorEnd)throw new Error('Property selector wrapper is incomplete');home=home.slice(0,selectorStart)+require('./home-sector-selector.js').markup(data.sectors,sectorSlugs)+home.slice(selectorEnd);}
if(!home.includes('home-sector-selector.js'))home=home.replace(/<script src="app\.js(?:\?[^\"]*)?"/,match=>'<link rel="stylesheet" href="home-sector-selector.css"><script src="home-sector-selector.js" defer></script>'+match);
const areaStart=home.search(/<section\b[^>]*\bid="areas"/);
if(areaStart<0)throw new Error('Homepage area section is missing');
const areaTags=/<\/?section\b[^>]*>/g;areaTags.lastIndex=areaStart;
let areaDepth=0,areaTag,areaEnd;
while((areaTag=areaTags.exec(home))){areaDepth+=areaTag[0].startsWith('</')?-1:1;if(!areaDepth){areaEnd=areaTags.lastIndex;break}}
if(!areaEnd)throw new Error('Homepage area section is incomplete');
home=home.slice(0,areaStart)+areaTheatre.section({home:true})+home.slice(areaEnd);
if(!home.includes('area-theatre.css'))home=home.replace('</head>','<link rel="stylesheet" href="area-theatre.css"></head>');
if(!home.includes('area-theatre.js'))home=home.replace('</head>','<script src="area-theatre.js" defer></script></head>');
home=home.replace(/<link\b[^>]*href="\/?(?:home-location|navigation-refinement|readability-refinement)\.css(?:\?[^\"]*)?"[^>]*>/g,'').replace('</head>','<link rel="stylesheet" href="/navigation-refinement.css"><link rel="stylesheet" href="/readability-refinement.css"></head>');
home=withHomeSceneImages(home.replace(/<script[^>]*src="\/?stage-images\.js[^"]*"[^>]*><\/script>/g,'').replace(/(<script\b[^>]*src="\/?scene-visual\.js(?:\?[^"]*)?"[^>]*>)/,stageScript+'$1'));
// Select the existing sticky layout before the homepage has painted. The
// deferred controller still owns the timeline and all interactive states.
const openingLayout = '<script id="opening-layout">(function(){' +
 'if(window.innerHeight<720||!window.matchMedia||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;' +
 'document.body.classList.add("motion-ready");' +
 'document.addEventListener("DOMContentLoaded",function(){if(!window.EllisMotion)document.body.classList.remove("motion-ready");},{once:true});' +
 '})();</script>';
home=home.replace(/<script id="opening-layout">[\s\S]*?<\/script>/g,'')
 .replace(/<body\b[^>]*>/,tag=>tag+openingLayout);
fs.writeFileSync(path.join(root,'index.html'),versionAssets(home.replace('</head>','<link rel="stylesheet" href="/footer-brand.css"></head>'),root));
console.log('Built detail and index pages, including '+technicalNotes.articles.length+' technical notes.');


// Capture only source labels into the current tab. Sending an enquiry remains the only network action.
const getLeadAttributionHeaders = (() => {
  if (typeof window === 'undefined' || typeof document === 'undefined' || typeof navigator === 'undefined' || !window.location) return () => ({});
  if (('globalPrivacyControl' in navigator && navigator.globalPrivacyControl === true)
      || navigator.doNotTrack === '1') return () => ({});

  const key = 'enquiry-source-v1';
  const sanitise = (value) => {
    if (typeof value !== 'string' || !/^[a-z0-9][a-z0-9_.-]{0,69}$/i.test(value) || /\d{7}/.test(value)) return '';
    return value.toLowerCase().replace(/^www\./, '').replace(/\./g, '-');
  };
  const params = new URLSearchParams(window.location.search);
  let referrer = '';
  try {
    const external = new URL(document.referrer);
    const own = window.location.hostname.replace(/^www\./i, '');
    if (/^https?:$/.test(external.protocol) && external.hostname.replace(/^www\./i, '') !== own) {
      referrer = external.hostname;
    }
  } catch { /* The browser may not supply a referrer. */ }

  const source = sanitise(params.get('utm_source')) || sanitise(referrer);
  const normalised = ['chatgpt-com', 'chat-openai-com', 'chatgpt'].includes(source) ? 'chatgpt' : source;
  const medium = sanitise(params.get('utm_medium')) || (referrer ? 'referral' : 'unknown');
  const now = Date.now();
  let attribution = normalised ? { source: normalised, medium, at: now } : null;
  try {
    if (attribution) window.sessionStorage.setItem(key, JSON.stringify(attribution));
    else {
      const saved = JSON.parse(window.sessionStorage.getItem(key) || 'null');
      if (saved && typeof saved.at === 'number' && saved.at <= now && now - saved.at < 30 * 60 * 1000
          && sanitise(saved.source) && sanitise(saved.medium)) {
        attribution = { source: sanitise(saved.source), medium: sanitise(saved.medium), at: saved.at };
      }
    }
  } catch { /* Keep the current page's attribution if storage is unavailable. */ }
  return () => attribution ? { 'x-enquiry-source': attribution.source, 'x-enquiry-medium': attribution.medium } : {};
})();
if (typeof window !== 'undefined') window.enquiryAttributionHeaders = getLeadAttributionHeaders;

/* Keep bilingual links, metadata and accessibility labels in sync. */
(() => {
 const businessKeys=['service','area','topic'];
 const contactKeys=['area','service'];
 const contactFormAnchor='contact-enquiry-form';
 function contactContext(url){
  const [anchor,fragment='']=url.hash.slice(1).split('?');
  const fragmentParams=new URLSearchParams(anchor==='enquiry'||anchor===contactFormAnchor?fragment:'');
  const context=new URLSearchParams();
  for(const key of contactKeys){
   const value=url.searchParams.get(key)??fragmentParams.get(key);
   if(value)context.set(key,value);
  }
  return context;
 }
 function moveContactContextToFragment(url){
  if(!contactKeys.some(key=>url.searchParams.has(key)))return;
  const context=contactContext(url);
  for(const key of contactKeys)url.searchParams.delete(key);
  if(!context.size)return;
  const anchor=url.hash.slice(1).split('?')[0]||(context.has('area')?contactFormAnchor:'enquiry');
  url.hash=anchor+'?'+context.toString();
 }
 function localizeUrl(url,lang){
  if(url.pathname==='/contact/')moveContactContextToFragment(url);
  const params=url.searchParams;
  const ordered=new URLSearchParams({lang});
  for(const key of businessKeys)for(const value of params.getAll(key))ordered.append(key,value);
  for(const [key,value] of params)if(key!=='lang'&&!businessKeys.includes(key))ordered.append(key,value);
  url.search=ordered.toString();
  return url;
 }
 if(typeof module!=='undefined'&&module.exports){module.exports={localizeUrl,contactContext,moveContactContextToFragment};return;}
 const language=()=>document.documentElement.lang.startsWith('en')?'en':'zh';
 const pageMeta=JSON.parse(document.getElementById('page-meta')?.textContent||'{}');
 const urlLanguage=()=>new URLSearchParams(location.search).getAll('lang').findLast(value=>value==='en'||value==='zh')||'en';
 const isLanguageClick=event=>!event.defaultPrevented&&event.button===0&&!event.altKey&&!event.ctrlKey&&!event.metaKey&&!event.shiftKey;
 const urlFor=lang=>{
  const url=new URL(location.href);
  if(pageMeta.route)url.pathname=pageMeta.route;
  return localizeUrl(url,lang);
 };
 const syncSwitch=()=>{
  const link=document.querySelector('a[data-language-switch]');
  if(!link)return;
  const next=language()==='en'?'zh':'en';
  const url=urlFor(next);
  link.href=url.pathname+url.search+url.hash;
  link.hreflang=next==='en'?'en-AU':'zh-CN';
 };
 const syncMenu=()=>{
  const menu=document.getElementById('menu-toggle');if(!menu)return;
  const open=menu.getAttribute('aria-expanded')==='true';
  menu.setAttribute('aria-label',language()==='en'?(open?'Close menu':'Open menu'):(open?'关闭菜单':'打开菜单'));
 };
 const syncDiscovery=lang=>{
  const alternateGraph=document.getElementById('ellis-discovery-alternate');
  const activeGraph=document.querySelector('script[data-ellis-discovery][type="application/ld+json"]');
  if(!activeGraph||alternateGraph?.dataset.lang!==lang)return;
  const previousGraph=activeGraph.textContent;
  activeGraph.textContent=alternateGraph.textContent;
  alternateGraph.textContent=previousGraph;
  alternateGraph.dataset.lang=lang==='en'?'zh':'en';
 };
 const syncUrl=lang=>{
  const url=urlFor(lang);
  if(url.href!==location.href)history.replaceState(history.state,'',url);
 };
 const apply=()=>{
  const lang=language();
  const suffix=lang==='en'?'En':'Zh';
  if(pageMeta['title'+suffix])document.title=pageMeta['title'+suffix];
  const description=document.querySelector('meta[name="description"]');
  if(description&&pageMeta['description'+suffix])description.content=pageMeta['description'+suffix];
  const canonical=document.querySelector('link[rel="canonical"]');
  const alternate=document.querySelector(lang==='en'?'link[hreflang="en-AU"]':'link[hreflang="zh-CN"]');
  if(canonical&&alternate&&canonical.href!==alternate.href)canonical.href=alternate.href;
  syncDiscovery(lang);
  syncSwitch();
  for(const attr of ['aria-label','alt','title'])for(const node of document.querySelectorAll(`[data-${attr}-zh][data-${attr}-en]`))node.setAttribute(attr,node.getAttribute(`data-${attr}-${lang}`));
  syncMenu();
 };
 window.EllisLocaleUI={apply,localizeUrl,contactContext,syncMenu,syncUrl,syncSwitch,urlLanguage,isLanguageClick};
 window.addEventListener('hashchange',syncSwitch);
 document.querySelector('a[data-language-switch]')?.addEventListener('keydown',event=>{
  if(event.key!==' '||event.altKey||event.ctrlKey||event.metaKey||event.shiftKey)return;
  event.preventDefault();
  if(!event.repeat)event.currentTarget.click();
 });
 apply();
})();

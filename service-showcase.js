/* Shared 12-service markup; one native-scroll controller owns this module. */
(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.EllisServiceShowcase=factory();})(typeof globalThis!=='undefined'?globalThis:this,()=>{
 const esc=x=>String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
 const dual=(tag,z,e,cls='')=>`<${tag} class="${cls}" data-zh="${esc(z)}" data-en="${esc(e)}">${esc(z)}</${tag}>`;
 const images=['/assets/design/interior-room.webp','/assets/service-showcase/roofing-detail.webp','/assets/design/electrical.webp','/assets/design/plumbing.webp','/assets/design/hvac-unit.webp','/assets/design/security.webp','/assets/service-showcase/garden-irrigation.webp','/assets/service-showcase/signage.webp','/assets/service-showcase/facade-cleaning.webp','/assets/service-showcase/cleaning-equipment.webp','/assets/service-showcase/carpark.webp','/assets/service-showcase/fitout.webp'];
 const primary=[0,4,6];
 function cardArtwork(index, fallback) {
  const source = fallback ? 'src' : 'data-showcase-src';
  const image = (part = '') => `<img${part ? ' class="' + part + '"' : ''} ${source}="${images[index]}" alt="" width="1536" height="1024"${fallback ? ' loading="lazy"' : ''} decoding="async">`;
  if (index === 0) return `<div class="showcase-room">${['body','ceiling','wall'].map(part=>image('showcase-room-'+part)).join('')}</div>`;
  if (index === 4) return `<div class="showcase-unit">${image('showcase-unit-body')}${image('showcase-unit-filter')}</div>`;
  return image();
 }
 function cards(services,slugs){return services.map((s,i)=>`<a class="showcase-card showcase-card-${i+1}${primary.includes(i)?' showcase-primary':''}" href="/services/${slugs[i]}/" data-local-page data-service="${i}"><span class="showcase-surface" aria-hidden="true"></span><div class="showcase-media" aria-hidden="true">${cardArtwork(i,false)}<noscript>${cardArtwork(i,true)}</noscript></div><div class="showcase-copy"><h3><span class="showcase-number">${String(i+1).padStart(2,'0')}</span>${dual('span',s.zh,s.en,'showcase-title-text')}</h3>${dual('p',s.subZh,s.subEn)}<span class="showcase-arrow" aria-hidden="true">↗</span></div></a>`).join('');}
 function loadArtwork(card) {
  for (const image of card.querySelectorAll('img[data-showcase-src]')) {
   // Split room and equipment layers use the identical URL and canvas.
   image.src = image.dataset.showcaseSrc;
   image.removeAttribute('data-showcase-src');
  }
 }
 function watchArtwork(grid) {
  const artworkCards = grid.querySelectorAll('.showcase-card');
  if (typeof IntersectionObserver === 'undefined') {
   artworkCards.forEach(loadArtwork);
   return;
  }
  const observer = new IntersectionObserver(entries => {
   for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    loadArtwork(entry.target);
    observer.unobserve(entry.target);
   }
  }, {rootMargin: '320px 0px'});
  artworkCards.forEach(card => observer.observe(card));
 }
 function section(services,slugs){return `<section id="services" class="services-section service-showcase" aria-labelledby="showcase-heading"><div class="showcase-pin"><div class="showcase-heading"><div><p class="eyebrow"><span data-zh="我们的服务" data-en="OUR SERVICES">我们的服务</span> / MELBOURNE</p>${dual('h2','商业维护，不止一面。','Commercial care. Every dimension.','showcase-headline').replace('<h2 ','<h2 id="showcase-heading" ')}</div><div class="showcase-heading-actions"><span class="showcase-count"><b>12</b><span data-zh="大服务" data-en="SERVICES">大服务</span></span><a class="showcase-all" href="/services/" data-local-page data-zh="查看全部服务 ↗" data-en="Explore all services ↗">查看全部服务 ↗</a></div></div><div class="showcase-stage"><div class="showcase-stage-mark" aria-hidden="true">12 <span>BUILDINGS / SYSTEMS / GROUNDS</span></div><div class="showcase-grid" id="service-grid">${cards(services,slugs)}</div></div><div class="showcase-bottom"><p data-zh="一个项目，需要多个工种？交给我们统筹安排。" data-en="Several trades. One project. Let’s bring it all together.">一个项目，需要多个工种？交给我们统筹安排。</p><button class="text-link" data-quote data-zh="告诉我们你的需求 ↗" data-en="Tell us what you need ↗">告诉我们你的需求 ↗</button><span class="showcase-phase" aria-hidden="true" data-zh="建筑 · 设备 · 环境" data-en="BUILDINGS · SYSTEMS · GROUNDS">建筑 · 设备 · 环境</span></div></div></section>`;}
 function mount(){const section=document.querySelector('.service-showcase');if(!section||section.dataset.showcaseMounted)return;section.dataset.showcaseMounted='1';const grid=section.querySelector('.showcase-grid'),pin=section.querySelector('.showcase-pin'),reduce=matchMedia('(prefers-reduced-motion: reduce)'),mobile=matchMedia('(max-width: 800px)');let frame=0,needsMeasure=true,nearViewport=true,lastProgress=-1,lastDisabled=null,geometry=[],metrics={};const clamp=n=>Math.max(0,Math.min(1,n));
 const mix=(a,b,p)=>a+(b-a)*p;const colors=[[251,67,191],[255,90,0],[20,36,255],[250,247,239]];
 function measure(){const g=grid.getBoundingClientRect(),s=section.getBoundingClientRect();metrics={top:s.top+scrollY,run:mobile.matches?380:Math.min(460,innerHeight*.43),gridWidth:g.width,pinHeight:pin.offsetHeight};geometry=[...grid.querySelectorAll('.showcase-primary')].map((card,i)=>{const x=card.offsetLeft,y=card.offsetTop,w=card.offsetWidth,h=card.offsetHeight;const startX=mobile.matches?[0,g.width*.10,g.width*.16][i]:[0,g.width*.04,g.width*.09][i];const startY=mobile.matches?[0,90,180][i]:[0,100,210][i];return {card,h,dx:startX-x,dy:startY-y,scale:mobile.matches?[.8,.86,.9][i]:[.82,.93,.96][i],angle:[-7,7,-4][i]};});needsMeasure=false;}
 function update(){frame=0;const measured=needsMeasure;if(measured)measure();const disabled=reduce.matches||document.body.classList.contains('motion-reduced');const start=metrics.top-(mobile.matches?innerHeight*.28:82);const p=disabled?1:clamp((scrollY-start)/metrics.run);if(!measured&&p===lastProgress&&disabled===lastDisabled)return;lastProgress=p;lastDisabled=disabled;const e=p*p*(3-2*p),a=Math.min(2,Math.floor(p*3)),t=Math.min(1,p*3-a),color=colors[a].map((c,i)=>Math.round(mix(c,colors[a+1][i],t)));const height=disabled||mobile.matches?'auto':(metrics.pinHeight+metrics.run)+'px';if(section.style.height!==height)section.style.height=height;section.style.setProperty('--showcase-ink',p>.54&&p<.78?'#faf7ef':'#1424ff');section.style.setProperty('--showcase-p',e.toFixed(5));section.style.setProperty('--showcase-background',`rgb(${color.join(',')})`);section.classList.toggle('showcase-final',p>=.995);section.classList.toggle('showcase-motion-off',disabled);section.dataset.showcaseProgress=p.toFixed(4);geometry.forEach(({card,h,dx,dy,scale,angle},i)=>{card.style.setProperty('--caption-lift',i<2?(Math.max(0,h-110)*(1-e))+'px':'0px');card.style.transform=disabled||p>=1?'none':`translate3d(${dx*(1-e)}px,${dy*(1-e)}px,${(1-e)*[0,25,55][i]}px) rotate(${angle*(1-e)}deg) scale(${mix(scale,1,e)})`;});}
 function schedule(measureAgain=false){if(measureAgain===true)needsMeasure=true;if(!frame&&!document.hidden)frame=requestAnimationFrame(update);}
 if(typeof IntersectionObserver!=='undefined'){const visibility=new IntersectionObserver(entries=>{nearViewport=entries.some(entry=>entry.isIntersecting);schedule()},{rootMargin:'250px 0px'});visibility.observe(section);}
 section.classList.add('showcase-enhanced');watchArtwork(grid);addEventListener('scroll',()=>{if(nearViewport)schedule()},{passive:true});addEventListener('resize',()=>schedule(true),{passive:true});reduce.addEventListener('change',()=>schedule(true));mobile.addEventListener('change',()=>schedule(true));new ResizeObserver(()=>schedule(true)).observe(grid);new MutationObserver(()=>schedule(true)).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});new MutationObserver(()=>schedule()).observe(document.body,{attributes:true,attributeFilter:['class']});document.addEventListener('visibilitychange',()=>{if(document.hidden&&frame){cancelAnimationFrame(frame);frame=0}else schedule(true)});schedule(true);
 }
 if(typeof document!=='undefined'){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();}
 return {cards,section,images};
});

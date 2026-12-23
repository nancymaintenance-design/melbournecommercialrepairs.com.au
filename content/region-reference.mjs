import {icon} from '../vendor/ellis-regions-v2/src/icons.mjs';
import {SERVICE_CATALOG} from '../vendor/ellis-regions-v2/src/region-links.mjs';
export const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const B='building-maintenance',H='hvac-building-systems',R='roofing-waterproofing',E='electrical-lighting',P='plumbing-drainage-gas',G='landscaping-irrigation',C='cleaning-waste-hygiene',F='facade-high-access-cleaning',S='signage-wayfinding',K='car-parks-external-works',M='fit-outs-make-good';
// Keep the package's preview interaction and independent card/preview artwork.
// Add the user's place list to the selected preview, so it is discoverable
// before navigating into a region as well as on the region detail itself.
export function withOverviewPlaces(html,data,lang){
 for(const region of data.regions){
  const panel=new RegExp(`(<article[^>]+data-region-preview-panel="${region.areaParam}"[\\s\\S]*?<p class="region-preview__subtitle">[\\s\\S]*?<\\/p>)`);
  html=html.replace(panel,match=>`${match}<p class="rr-preview-places"><strong>${lang==='zh'?'重点地区':'Key locations'}</strong> ${region.coverageSuburbs.map(esc).join(' · ')}</p>`);
 }
 return html;
}
export const referenceRegions={
 'cbd-inner':{title:'墨尔本市中心及内城\n商业物业维修与维护',lead:'办公楼、沿街商铺与公共区域，\n按楼宇进场条件安排维修。',heading:'楼宇维修，先把进场安排清楚。',headingEn:'We plan access before maintenance.',panel:'办公楼层与公共区域',panelEn:'Office floors & shared areas',labels:['办公楼层','门厅通道','沿街商铺'],labelsEn:['Office floors','Entrances and access routes','Street-front shops'],services:[B,H,F,M],variant:'office',positions:[[73,27],[32,58],[72,82]]},
 eastern:{title:'墨尔本东区商业物业\n维修与维护',lead:'从店面到办公空间，兼顾营业、\n通行与维修安排。',heading:'店面照常使用，维修分区安排。',headingEn:'We plan work around trading hours',panel:'照明与室内修复',panelEn:'Lighting & interior repairs',labels:['营业空间','店面入口','后场设备'],labelsEn:['Shop floor','Shop entrance','Back-of-house'],services:[S,H,B,M],variant:'retail',positions:[[28,51],[54,42],[78,67]]},
 'south-east':{title:'墨尔本东南区商业物业\n维修与维护',lead:'连接办公室、生产区与设备维护，\n先明确施工边界。',heading:'厂区与办公区，按作业边界安排。',headingEn:'We plan work around office and factory operations',panel:'设备与建筑工作衔接',panelEn:'Building & equipment coordination',labels:['办公空间','生产周边','设备系统'],labelsEn:['Office space','Production areas','Building systems'],services:[H,E,P,R],variant:'systems',positions:[[68,30],[63,55],[66,78]]},
 western:{title:'墨尔本西区商业物业\n维修与维护',lead:'仓库、装卸区与商业园区，围绕作业\n安排维修与维护。',heading:'让维修与仓储作业衔接。',headingEn:'Maintenance that fits your warehouse operations.',panel:'装卸通道与场地维护',panelEn:'Loading routes & external areas',labels:['屋面排水','装卸通道','室外场地'],labelsEn:['Roof drainage','Loading routes','External grounds'],services:[R,K,B,E],variant:'warehouse',positions:[[28,18],[56,55],[76,80]]},
 northern:{title:'墨尔本北区商业物业\n维修与维护',lead:'把零散维修整理成清单，\n衔接商铺、厂房与公共区域。',heading:'多处小问题，一次理清维修顺序。',headingEn:'We plan related repairs together',panel:'从缺陷清单到工作范围',panelEn:'From defects to a clear scope',labels:['门窗与五金','公共用水区','出入口与外场'],labelsEn:['Doors & hardware','Shared amenities','Access & grounds'],services:[B,P,K,C],variant:'workorders',positions:[[30,30],[60,45],[72,70]]},
 'north-east':{title:'墨尔本东北区商业物业\n维修与维护',heading:'使用中的空间，把通行与施工分开。',headingEn:'We separate work areas from public access.',panel:'我们的维护安排',panelEn:'How we plan maintenance',labels:['接待与等候','教学与社区','共用通道'],labelsEn:['Reception & waiting','Classrooms and community spaces','Shared access'],services:[B,H,P,G],variant:'community',positions:[[27,50],[62,45],[78,68]]},
 'north-west':{title:'墨尔本西北区商业物业\n维修与维护',heading:'仓储与展厅，分别安排使用窗口。',headingEn:'We plan warehouse and showroom work separately',panel:'西北区物业维修方案',panelEn:'A plan for your north-west property',labels:['仓库屋面','装卸通道','展厅办公室'],labelsEn:['Warehouse roof','Loading areas','Showroom & office'],services:[R,K,E,B],variant:'showroom',positions:[[30,22],[60,58],[78,70]]},
 'bayside-southern':{title:'Bayside 及南部\n商业物业维修与维护',lead:'兼顾营业店面、建筑外部与\n南部工业物业。',heading:'从临街门面，到室外公共场地',headingEn:'Maintenance for shopfronts and shared outdoor areas',panel:'外立面与入口维护',panelEn:'Façade and entrance maintenance',labels:['店面外立面','商铺出入口','工业停车区'],labelsEn:['Shopfront façade','Shop entrances','Industrial parking'],services:[F,S,K,G],variant:'facade',positions:[[45,20],[48,56],[19,83]]},
 'casey-cardinia':{title:'Casey 与 Cardinia\n商业物业维修与维护',lead:'结合物业正在使用、交接或更新的\n阶段，安排所需工作。',heading:'按物业阶段，组织维修与更新。',headingEn:'We plan maintenance around your next step.',panel:'我们协调恢复与交接',panelEn:'How we plan make good and handover',labels:['租户交接','使用中维修','园区维护'],labelsEn:['Tenant handover','Occupied premises','Business park care'],services:[M,E,G,B],variant:'stages',positions:[[30,40],[60,55],[75,70]]},
 'frankston-mornington-peninsula':{title:'Frankston 与莫宁顿半岛\n商业物业维修与维护',lead:'餐饮接待、工业物业与外部环境，\n按营业与场地条件安排。',heading:'围绕营业安排，衔接室内与室外维护。',headingEn:'We plan indoor and outdoor work around trading hours',panel:'接待空间与户外使用区',panelEn:'Reception & outdoor spaces',labels:['室内接待','外部场地','设备与排水'],labelsEn:['Indoor reception','Outdoor areas','Services & drainage'],services:[G,B,P,C],variant:'coastal',positions:[[29,40],[76,30],[62,82]]}
};
const regionIntroLinks={
 'cbd-inner': [
  ['办公楼','offices','/sectors/offices/'],
  ['办公楼可按楼层安排','stage work by office floor','/insights/maintenance-plan/']
 ],
 western: [
  ['仓库、物流中心','warehouses, logistics','/sectors/warehouses-logistics/'],
  ['屋面','roofing','/services/roofing-waterproofing/']
 ],
 'north-east': [
  ['诊所','clinics','/sectors/medical-health/'],
  ['学校','schools','/sectors/education-community/'],
  ['办公室','offices','/sectors/offices/'],
  ['门与墙面维修','door and wall repairs','/services/building-maintenance/']
 ],
 'north-west': [
  ['仓库','warehouses','/sectors/warehouses-logistics/'],
  ['屋面渗漏维修','roof leak repairs','/services/roofing-waterproofing/'],
  ['仓库地坪与建筑维修','warehouse floor and building repairs','/services/building-maintenance/']
 ],
 'bayside-southern': [['高处作业','plan access and protection','/insights/facade-cleaning/']]
};
const serviceInfo={
 [B]:['建筑与日常维修','Building & general maintenance','墙面、门窗、地面及公共设施的检查、维修与修复。','Repairs to walls, doors, floors and shared facilities.','building','wall-repair'],
 [H]:['空调与楼宇设备','HVAC & building systems','空调、通风等楼宇设备的检查、维护与保养。','Inspection and maintenance of HVAC and building equipment.','fan','hvac'],
 [R]:['屋顶与防水','Roofing & waterproofing','屋面、天沟与防水系统的检查、修补与维护。','Roof, gutter and waterproofing inspection and repairs.','layers','roof'],
 [E]:['商业电气与照明','Electrical & lighting','配电、照明及相关电气设备的检查、维修与更新。','Maintenance and upgrades for lighting and electrical equipment.','bolt','lighting'],
 [P]:['水管与排水','Plumbing & drainage','给排水管道、地漏与排水系统的检查与维护。','Checks and repairs for water supply and drainage.','droplet','plumbing'],
 [G]:['园林与灌溉','Landscaping & irrigation','绿化养护、植被修剪与灌溉系统的检查维护。','Grounds care, pruning and irrigation maintenance.','layers','garden'],
 [C]:['清洁与环境','Commercial cleaning','公共区域清洁、地面养护与整体环境维护。','Common-area cleaning, floor care and waste area maintenance.','sparkles','cleaning'],
 [F]:['外立面与高空清洁','Façade and high-access cleaning','玻璃、幕墙、檐口与高处表面清洁与维护。','Cleaning for glazing and hard-to-reach façades.','sparkles','facade'],
 [S]:['标识与导视','Signage & wayfinding','商铺招牌、导视标识的检查、维修与更新。','Maintenance and updates for signage and wayfinding.','pin','signage'],
 [K]:['停车场与室外工程','Car parks & external works','车位、路面、挡车设施及室外配套的维护与修复。','Repairs and upkeep for parking, surfaces and external facilities.','building','parking'],
 [M]:['商业翻新与退租恢复','Refurbishment & make good','办公与商铺的空间翻新、功能更新及退租恢复。','Refurbishment and end-of-lease make good for commercial premises.','wrench','fitout']
};
const existingPhoto={roof:'/assets/region-reference-v3/detail-roof.webp',hvac:'/assets/region-reference-v3/detail-hvac-equipment.webp',garden:'/assets/region-reference-v3/detail-garden.webp',cleaning:'/assets/region-reference-v3/detail-cleaning.webp',facade:'/assets/region-reference-v3/detail-facade.webp',signage:'/assets/region-reference-v3/detail-signage.webp',parking:'/assets/ellis-regions-v2/carpark.webp',fitout:'/assets/region-reference-v3/scene-casey-cardinia.webp'};
export function renderRegionReference({data,page:r,lang='zh'}){
 const zh=lang==='zh',t=(a,b)=>zh?a:b,u=referenceRegions[r.areaParam],copy=r.locales[lang];
 const service=slug=>`/services/${slug}/?lang=${lang}`;
 const contact=slug=>`/contact/?lang=${lang}#contact-enquiry-form?${new URLSearchParams(slug?{area:r.areaParam,service:slug}:{area:r.areaParam})}`;
 const photo=(name,alt,cls='',priority=false)=>`<img class="${cls}" src="/assets/region-reference-v3/${name}.webp" alt="${esc(alt)}" ${priority?'fetchpriority="high"':'loading="lazy"'} decoding="async" width="${name.startsWith('hero-')?1774:1536}" height="${name.startsWith('hero-')?887:1024}">`;
 const button=(label,href,kind='lime')=>`<a class="rr-button rr-button--${kind}" href="${esc(href)}">${esc(label)}${icon('arrow')}</a>`;
 const shortNames={'cbd-inner':'市中心及内城',eastern:'东区','south-east':'东南区',western:'西区',northern:'北区','north-east':'东北区','north-west':'西北区','bayside-southern':'Bayside 及南部','casey-cardinia':'Casey 与 Cardinia','frankston-mornington-peninsula':'Frankston 与莫宁顿半岛'};
 const regionName=t(shortNames[r.areaParam],r.nameEn);
 const insurance=`<span class="rr-insurance">${icon('shield')}$20M Public Liability Insurance</span>`;
 let hero=`<section class="rr-hero" aria-labelledby="page-heading"><div class="rr-hero-art">${photo('hero-'+r.areaParam,t('本区商业物业场景示意','Illustrative commercial property scene'),'rr-hero-photo',true)}<img class="rr-hero-ribbon" src="/assets/contact/contact-ribbon-v1.png" alt="" aria-hidden="true"><span class="rr-caption">${t('场景示意','Illustrative scene')}</span></div><div class="rr-hero-copy"><nav class="rr-breadcrumb" aria-label="${t('页面位置','Breadcrumb')}"><a href="/?lang=${lang}">${t('首页','Home')}</a> / <a href="${data.hub.route}?lang=${lang}">${t('地区','Areas')}</a> / ${esc(regionName)}</nav><p class="rr-eyebrow">ELLIS / MELBOURNE</p><h1 id="page-heading">${zh?u.title.split('\n').map(x=>`<span>${esc(x)}</span>`).join(''):`<span>Commercial property maintenance</span><span>in ${esc(r.areaParam==='cbd-inner'?'the '+regionName:regionName)}</span>`}</h1><p class="rr-lead">${esc((zh&&u.lead)||copy.heroLead).replaceAll('\n','<br>')}</p>${r.areaParam==='western'?button(t('查看服务','View services'),'#services'):''}${insurance}</div></section>`;
 if(u.variant==='coastal')hero=hero.replace('<span class="rr-caption">',`<div class="rr-hero-inset">${photo('hero-western',t('工业物业场景示意','Industrial property illustration'))}</div><span class="rr-caption">`);
 const nav=`<nav class="rr-rail" aria-label="${t('本页内容','On this page')}">${[['scenarios',t('物业场景','Property examples')],['services',t('服务项目','Services')],['planning',t('进场安排','Site planning')],['coverage',t('覆盖范围','Coverage')]].map(([id,label])=>`<a href="#${id}">${label}</a>`).join('<span aria-hidden="true">/</span>')}</nav>`;
 const labels=zh?u.labels:u.labelsEn;
 const select=(i,cls='')=>`<button type="button" class="rr-choice ${cls}${i===0?' is-active':''}" data-scene-select="${i}" aria-pressed="${i===0?'true':'false'}" aria-controls="rr-scene-${i}">${esc(labels[i])}</button>`;
 const mainScenePhoto={office:'scene-cbd-inner',retail:'scene-eastern',systems:'scene-south-east',warehouse:'scene-western',workorders:'scene-northern',community:'scene-north-east',showroom:'scene-north-west',facade:'scene-bayside-southern',stages:'scene-casey-cardinia',coastal:'scene-frankston-mornington-peninsula'};
 const stage=(opts='')=>`<div class="rr-scene-photo ${opts}">${photo(mainScenePhoto[u.variant],t('商业物业维护场景示意','Illustrative property maintenance scene'))}${u.positions.map(([x,y],i)=>`<span class="rr-hotspot" style="--x:${x}%;--y:${y}%">${select(i)}<i aria-hidden="true"></i></span>`).join('')}<span class="rr-caption">${t('场景示意','Illustrative scene')}</span></div>`;
 const firstSteps={
  office:[['现场问题','楼层设施故障、公共区域损耗、渗水与日常维护需求。'],['处理安排','我们明确维修范围与工序，统筹人员、材料与进场时段。'],['交付记录','我们提供维修记录与照片，便于存档与后续管理。']],
  retail:[['检查问题','我们盘查照明、门窗、墙面与室内设施的损耗情况。'],['分区维修','我们按营业需求划分施工区域，安排修复与更换。'],['收尾交付','我们清理现场并确认修复效果，交付可使用的空间。']],
  systems:[['确认楼宇范围','我们明确建筑、楼层与公共区域，界定施工边界。'],['协调设备停用','我们与物业确认停用时间与范围，减少运营干扰。'],['记录施工与恢复','我们完成作业记录与现场恢复，便于管理与查阅。']],
  warehouse:[['确认作业范围','我们结合车辆与步行路线，确认现场维修范围。'],['分区安排施工','我们协调通行与设备工作区，减少仓储作业干扰。'],['复核通道与收尾','我们检查维修结果，完成清理与通行恢复。']],
  workorders:[['问题位置','门窗闭门器松动、启闭不顺。'],['处理方法','我们调整闭门器、紧固连接件，检查门五金使用状况。'],['交付记录','我们记录处理内容与照片，便于后续跟踪管理。']],
  community:[['了解使用时段','我们结合接待与教学安排，选择合适施工时段。'],['隔离作业范围',copy.scenarios[0].approach],['检查恢复通行',copy.scenarios[0].handover]],
  facade:[['检查表面与连接','我们检查外立面、门窗与连接部位。'],['安排清洁和维修','我们结合店铺使用与进出条件，安排所需工作。'],['记录完成范围','我们检查完成面并记录维护范围。']],
  stages:[['检查现状','我们核对物业与空间状态，明确需修复或恢复的项目。'],['确认工作清单','我们根据现状与交接要求，整理施工内容与先后顺序。'],['留存交接记录','我们记录修复与更新内容，便于顺利交接。']],
  coastal:[['了解运营条件','我们确认营业安排、使用区域与设施运行状态。'],['确认施工范围','我们明确维修内容、施工顺序与现场配合要求。'],['做好收尾与交接','我们完成施工与现场整理，便于恢复正常营业。']]
 };
 const primaryLinks={office:[B,H],retail:[E,B],systems:[H],warehouse:[K],workorders:[B,P],community:[B,H],facade:[F],stages:[M],coastal:[B,G]};
 const panels=(kind='orange')=>`<div class="rr-solutions rr-solutions--${kind}">${copy.scenarios.map((s,i)=>{
  const steps=i===0&&zh&&firstSteps[u.variant]?firstSteps[u.variant].map(([label,body],j)=>[label,j===0?s.inspection:body,['pin','wrench','check'][j]]):[[t('了解现场条件','Understand the site'),s.inspection,'pin'],[t('确认施工范围','Agree on the scope'),s.approach,'wrench'],[t('做好收尾与交接','Complete the handover'),s.handover,'check']];
  const links=i===0&&primaryLinks[u.variant]?primaryLinks[u.variant]:s.serviceSlugs.slice(0,2);
  return `<article class="rr-solution" id="rr-scene-${i}" data-scene-panel="${i}" ${i?'hidden':''}><h3>${icon(i===0?'building':i===1?'wrench':'layers')}${esc(i===0?t(u.panel,u.panelEn):s.title)}</h3><p class="rr-solution-intro">${esc(s.problem)}</p><dl>${steps.map(([label,body,symbol])=>`<div>${icon(symbol)}<dt>${esc(label)}</dt><dd>${esc(body)}</dd></div>`).join('')}</dl><div class="rr-solution-actions">${u.variant==='showroom'?button(t('查看服务','View services'),'#services')+button(t('咨询本区项目','Discuss this region'),contact(),'cream'):links.map((slug,j)=>button(t(serviceInfo[slug]?.[0]||'查看服务',serviceInfo[slug]?.[1]||'View service'),service(slug),j?'cream':'lime')).join('')}</div></article>`;
 }).join('')}</div>`;
 let scene=stage()+panels(u.variant==='warehouse'?'blue':u.variant==='stages'?'cream':'orange');
 if(u.variant==='retail')scene=`<div class="rr-retail-stage">${stage()}<div class="rr-side-tabs" data-choice-group>${[1,0,2].map(i=>select(i)).join('')}</div></div>${panels()}`;
 if(u.variant==='community')scene=`<div class="rr-community-copy"><div class="rr-scene-tabs" data-choice-group>${labels.map((_,i)=>select(i)).join('')}</div>${panels()}</div>${stage()}`;
 if(u.variant==='showroom')scene=`<div class="rr-showroom-stage">${stage()}<div class="rr-scene-tabs" data-choice-group>${labels.map((_,i)=>select(i)).join('')}</div></div><div class="rr-showroom-side">${photo('detail-showroom',t('展厅与办公空间示意','Showroom and office illustration'))}${panels()}</div>`;
 if(u.variant==='facade')scene=`<div class="rr-facade-stage">${stage()}<div class="rr-detail-window">${photo('detail-sealing',t('门窗密封维护示意','Door sealing maintenance illustration'))}</div></div>${panels()}`;
 const topChoices=u.variant==='workorders'?`<div class="rr-workorder-choices" data-choice-group>${labels.map((label,i)=>`<button type="button" class="rr-workorder-card ${i===0?'is-active':''}" data-scene-select="${i}" aria-pressed="${i===0?'true':'false'}" aria-controls="rr-scene-${i}">${photo(['detail-door','detail-plumbing','detail-parking'][i],label)}<span>${esc(label)}${icon('right')}</span></button>`).join('')}</div>`:u.variant==='stages'?`<div class="rr-stage-choices" data-choice-group>${[1,0,2].map(i=>{const label=labels[i];return `<button type="button" class="rr-choice rr-tenancy-stage ${i===0?'is-active':''}" data-scene-select="${i}" aria-pressed="${i===0?'true':'false'}" aria-controls="rr-scene-${i}">${icon(['building','layers','sparkles'][i])}<strong>${esc(label)}</strong>${icon('right')}</button>`;}).join('')}</div>`:'';
 const views={retail:['/assets/region-reference-v3/scene-eastern.webp','/assets/region-reference-v3/hero-eastern.webp','/assets/region-reference-v3/detail-hvac-technician.webp'],workorders:['/assets/region-reference-v3/scene-northern.webp','/assets/region-reference-v3/detail-plumbing.webp','/assets/ellis-regions-v2/carpark.webp'],community:['/assets/region-reference-v3/scene-north-east.webp','/assets/ellis-regions-v2/education-interior.webp','/assets/ellis-regions-v2/common-interior.webp'],showroom:['/assets/ellis-regions-v2/warehouse-interior.webp','/assets/region-reference-v3/scene-western.webp','/assets/region-reference-v3/hero-north-west.webp'],stages:['/assets/region-reference-v3/scene-casey-cardinia.webp','/assets/ellis-regions-v2/office-interior.webp','/assets/region-reference-v3/hero-casey-cardinia.webp']};
 const scenes=`<section class="rr-scenes rr-variant-${u.variant}" id="scenarios" data-scenario-explorer data-region="${r.areaParam}" ${views[u.variant]?`data-scene-views="${esc(JSON.stringify(views[u.variant]))}"`:''}><h2>${esc(t(u.heading,u.headingEn))}</h2>${topChoices}<div class="rr-scene-grid">${scene}</div></section>`;
 const servicePhoto=slug=>{
  const info=serviceInfo[slug],file=existingPhoto[info[5]];
  return file?`<img src="${file}" alt="${esc(info[zh?0:1])}" loading="lazy" decoding="async" width="600" height="400">`:photo('detail-'+info[5],info[zh?0:1]);
 };
 let cards=`<section class="rr-services rr-services--${u.variant}" id="services"><div class="rr-section-heading"><h2>${t('本区常用服务项目','Services for this region')}</h2><a href="/services/?lang=${lang}">${t('查看全部服务','All services')} ↗</a></div><div class="rr-service-grid">${u.services.map((slug,i)=>{const info=serviceInfo[slug];return `<a class="rr-service-card rr-service-card--${i}" href="${service(slug)}" data-reveal>${servicePhoto(slug)}<div class="rr-service-copy"><span class="rr-service-icon">${icon(info[4])}</span><h3>${esc(info[zh?0:1])}</h3><p>${esc(info[zh?2:3])}</p>${icon('right')}</div></a>`;}).join('')}</div></section>`;
 if(u.variant==='warehouse')cards=`<section class="rr-western-services" id="services" aria-label="${t('西区常用服务','Western region services')}"><div class="rr-photo-collage">${servicePhoto(R)}${servicePhoto(K)}${servicePhoto(E)}</div><div class="rr-western-links">${u.services.map(slug=>{const info=serviceInfo[slug];return `<a class="rr-service-card" href="${service(slug)}">${servicePhoto(slug)}<div><h3>${esc(info[zh?0:1])}</h3><p>${esc(info[zh?2:3])}</p></div>${icon('right')}</a>`;}).join('')}</div></section>`;
 const planSummary={systems:[['确认施工与管理范围','我们确认施工涉及的建筑、区域与管理边界。'],['设备停用与出入','协调必要的停用窗口与进出场安排。'],['分区施工与验收','按功能分区施工，完成检查与恢复验收。']],office:[['确认楼宇要求','了解管理规定、进场条件与作业范围。'],['组织材料与进场','统筹材料、人员与设备，按约定时段施工。'],['记录修复与交接','完成维修并记录，与楼宇方确认交接。']],retail:[['确认营业时段','沟通营业与施工时间，尽量减少经营影响。'],['划分施工区域','按通行与使用需求，合理分区施工。'],['整理交付记录','我们记录维修内容，便于后续管理和维护。']],workorders:[['合并维修事项','梳理多处问题，形成清晰维修清单。'],['明确进场条件','协调施工范围、进场时间与配合。'],['安排复核交接','完工后我们复核结果，并交付维修记录。']],community:[['确认现场用途','了解使用安排，明确维修需求。'],['安排分区进场','结合使用时段，划定作业范围。'],['完成收尾记录','我们确认场地可恢复使用，并记录后续维护事项。']],showroom:[['车辆路线','明确进出货与卸货动线。'],['装卸窗口','结合运营时间，避开高峰时段。'],['施工边界','设置作业范围与安全隔离。']],facade:[['确认营业与通行','协调施工时段与现场动线。'],['查看设备进入条件','我们安排高处作业与设备进场。'],['安排施工与复核','按计划维修，完成后确认范围。']],stages:[['确认物业阶段','了解使用、交接或更新状态。'],['明确范围与顺序','我们确认修复与更新的优先顺序。'],['安排施工与交接','组织施工，形成记录并交接。']],coastal:[['确认物业位置','了解使用位置、出入口与场地条件。'],['了解进场与停车','明确人员、工具与设备进场。'],['商定工作窗口','结合营业时段，安排合适施工时间。']],warehouse:[['车辆动线','我们核对车辆和行人的通行路线。'],['设备工作区','划分作业范围与隔离条件。'],['可施工时段','协调运营与施工时间。']]};
 const briefPlan=zh&&planSummary[u.variant]?planSummary[u.variant].map(([title,body])=>({title,body})):copy.planning;
 let planning=`<section class="rr-planning" id="planning"><h2>${icon('check')}${t('维修工作安排流程','Planning the work')}</h2><ol>${briefPlan.map((step,i)=>`<li><span>0${i+1}</span><div><h3>${esc(step.title)}</h3><p>${esc(step.body)}</p></div>${i<2?icon('right'):''}</li>`).join('')}</ol></section>`;
 if(u.variant==='systems')planning=`<section class="rr-system-planning" id="planning"><div><h2>${t('进场前的现场与施工规划','Plan site access and the work')}</h2><ol>${briefPlan.map(step=>`<li>${icon('check')}<div><h3>${esc(step.title)}</h3><p>${esc(step.body)}</p></div></li>`).join('')}</ol></div>${photo('detail-hvac-technician',t('楼顶设备检查场景示意','Rooftop equipment inspection illustration'))}</section>`;
 const areaNames=r.coverageSuburbs;
 const related=r.relatedRegionSlugs.map(slug=>data.regions.find(x=>x.slug===slug)).filter(Boolean);
 const linkIntro=text=>{
  let html=esc(text);
  for(const [textZh,textEn,route] of regionIntroLinks[r.areaParam]||[]){
   const label=esc(t(textZh,textEn));
   html=html.replace(label,()=>`<a href="${route}?lang=${lang}">${label}</a>`);
  }
  return html;
 };
 const coverageLead=copy.coverageLead?linkIntro(copy.coverageLead):t('本区重点服务地区','Places we cover in this region');
 const localIntro=linkIntro(copy.localIntro);
 const coverage=`<section class="rr-coverage" id="coverage"><h2>${icon('pin')}${esc(regionName)}${t('覆盖范围',' coverage')}</h2><p>${coverageLead}</p><ul class="rr-suburbs">${areaNames.map(name=>`<li>${esc(name)}</li>`).join('')}</ul><details><summary>${t('完整地区与维护说明','Full region and maintenance information')}${icon('plus')}</summary><div class="rr-coverage-body"><p>${localIntro}</p>${copy.scenarios.map(scene=>`<section><h3>${esc(scene.title)}</h3><p>${esc(scene.problem)}</p><p>${esc(scene.approach)}</p><p>${esc(scene.handover)}</p></section>`).join('')}${copy.planning.map(step=>`<p><strong>${esc(step.title)}</strong> ${esc(step.body)}</p>`).join('')}${r.priorityServices.map(s=>`<p><a href="${service(s.slug)}">${esc(zh?s.anchorZh:s.anchorEn)} ↗</a> ${esc(zh?s.contextZh:s.contextEn)}</p>`).join('')}</div></details><nav aria-label="${t('相关地区','Nearby regions')}">${related.map(region=>button(t(shortNames[region.areaParam],region.nameEn),`${region.route}?lang=${lang}`,'cream')).join('')}</nav></section>`;
 const faq=`<section class="rr-faq" aria-labelledby="rr-faq-heading"><h2 id="rr-faq-heading">${t('常见问题','Common questions')}</h2>${copy.faq.map((item,i)=>`<details ${i===0?'open':''}><summary>${esc(item.question)}<span aria-hidden="true"></span></summary><p>${esc(item.answer)}</p></details>`).join('')}</section>`;
 const popular=`<nav class="rr-popular" aria-label="${t('本区重点地区','Region highlights')}"><strong>${t('重点地区','Local areas')}</strong>${areaNames.slice(0,4).map(name=>`<a href="#coverage">${esc(name)}</a>`).join('')}<a href="#coverage">${t('全部','All')} ${areaNames.length} ↗</a></nav>`;
 const cta=`<section class="rr-cta rr-cta--${u.variant}">${icon('building')}<div><h2>${esc(copy.cta.title)}</h2><p>${esc(copy.cta.body)}</p></div>${button(t('咨询本区项目','Discuss your project'),contact(),['workorders','retail','showroom'].includes(u.variant)?'blue':u.variant==='warehouse'?'orange':'lime')}<img src="/assets/region-reference-v3/clipboard.webp" alt="" aria-hidden="true" loading="lazy"></section>`;
 return hero+nav+`<div class="rr-content rr-content--${u.variant}">${popular}${scenes}${u.variant==='office'?planning+cards:cards+planning}<div class="rr-bottom">${coverage}${faq}</div></div>`+cta;
}


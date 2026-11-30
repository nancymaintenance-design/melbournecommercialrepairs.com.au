const business=require('../business.json');
const address=require('./public-address.cjs')(business);
const escape=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const text=(tag,zh,en,cls='',extra='')=>`<${tag} class="${cls}" data-zh="${escape(zh)}" data-en="${escape(en)}" ${extra}>${escape(zh)}</${tag}>`;
const field=(labelZh,labelEn,input,cls='')=>`<label class="contact-field ${cls}">${text('span',labelZh,labelEn)}${input}</label>`;
const options=items=>items.map((s,i)=>`<option value="${i}" data-zh="${escape(s.zh)}" data-en="${escape(s.en)}">${escape(s.zh)}</option>`).join('');
const headingLines=[
 ['墨尔本商业物业','Commercial'],
 ['维修与维护咨询','Repair Enquiries']
];
exports.titleZh=headingLines.map(([zh])=>zh).join('');
exports.titleEn='Commercial Maintenance & Repair Enquiries in Melbourne';
exports.noScript = language => {
 const phone = escape(business.telephoneHref), email = escape(business.email);
 const message = language === 'en'
  ? `The online form is unavailable. <a href="${phone}">Call us</a> or <a href="mailto:${email}">send us an email</a>.`
  : `在线表单暂不可用。<a href="${phone}">请致电我们</a>或<a href="mailto:${email}">发送邮件</a>。`;
 return `<noscript id="contact-form-fallback"><p>${message}</p></noscript>`;
};
exports.section=(services,sectors=[])=>`<section class="contact-first-screen" aria-labelledby="contact-heading">
<div class="contact-surface contact-surface-one" aria-hidden="true"></div><div class="contact-surface contact-surface-two" aria-hidden="true"></div><div class="contact-page-grid">
<div class="contact-introduction"><p class="contact-eyebrow">ELLIS / MELBOURNE</p><h1 id="contact-heading">${headingLines.map(([zh,en])=>text('span',zh,en)).join(' ')}<span class="contact-heading-underline" aria-hidden="true"></span></h1><p class="contact-intro-copy">${text('span','我们先了解物业位置与故障情况，','We review where the fault is and how it affects your property.')}${text('span','再安排检查与报价。','Then we arrange an inspection and quote.')}</p></div>
<div class="contact-form-stack"><section class="contact-form-card" aria-labelledby="contact-form-heading"><header class="contact-form-heading"><p>PROJECT ENQUIRY</p>${text('h2','告诉我们项目需求','Tell us about your project','','id="contact-form-heading"')}${text('span','我们按现场位置和维修事项安排初步沟通。','We review the site and repair details before getting in touch.','contact-form-intro')}${text('button','项目咨询 ↗','Enquire ↗','contact-form-pill','id="contact-start-enquiry" type="button"')}</header>
${exports.noScript('zh')}
<form id="contact-enquiry-form" method="post" action="/api/enquiry" inert><input type="hidden" name="region" value="Melbourne"><div class="contact-fields">
${field('联系人姓名','Your name','<input name="name" autocomplete="name" required maxlength="100" data-placeholder-zh="请输入姓名" data-placeholder-en="Your name" placeholder="请输入姓名">')}
${field('联系电话','Phone number','<input class="contact-phone" name="phone" type="tel" autocomplete="tel" maxlength="50" data-placeholder-zh="请输入联系电话" data-placeholder-en="Your phone number" placeholder="请输入联系电话">')}
${field('电子邮箱','Email address','<input name="email" type="email" autocomplete="email" required maxlength="150" data-placeholder-zh="请输入电子邮箱" data-placeholder-en="you@example.com" placeholder="请输入电子邮箱">')}
${field('项目所在区域','Property location','<input name="address" autocomplete="street-address" maxlength="250" data-placeholder-zh="填写物业所在区域" data-placeholder-en="Enter the property address or suburb" placeholder="填写物业所在区域">')}
${field('所属服务','Service required',`<select name="service" id="contact-service" required><option value="" data-zh="选择所属服务" data-en="Select a service">选择所属服务</option><option value="multi" data-zh="多项服务 / 综合维护" data-en="Multiple services / General maintenance">多项服务 / 综合维护</option>${options(services)}</select>`)}
${field('商业物业类型','Property type',`<select class="contact-sector" name="sector" id="contact-sector"><option value="" data-zh="选择物业类型" data-en="Select a property type">选择物业类型</option>${options(sectors)}</select>`)}
${field('项目需求','Project details','<textarea name="details" required rows="3" maxlength="3000" data-placeholder-zh="请描述需要维修、维护或翻新的内容…" data-placeholder-en="Describe the repair, maintenance or refurbishment…" placeholder="请描述需要维修、维护或翻新的内容…"></textarea>','contact-field-wide')}
<div class="contact-photo-field contact-field-wide"><label class="contact-photo-control" for="contact-photos"><span class="contact-photo-plus" aria-hidden="true">+</span>${text('span','添加现场照片','Add site photos','contact-photo-title')}${text('span','选填','Optional','contact-photo-note')}<input class="contact-photo-input" id="contact-photos" name="photos" data-aria-label-en="Add site photos" type="file" multiple accept="image/jpeg,image/png,image/webp" aria-label="添加现场照片"></label>${text('small','JPG / PNG / WebP，最多 5 张，自动压缩。','JPG / PNG / WebP, up to 5 photos, resized automatically.','contact-photo-format')}<ul class="contact-photo-list" id="contact-photo-list" aria-live="polite" hidden></ul></div>
</div><button class="contact-submit" type="submit">${text('span','提交项目需求','Send enquiry')}<span class="contact-submit-arrow" aria-hidden="true">↗</span></button></form></section>
<p class="contact-preview-note" hidden><span id="contact-form-status" role="status" aria-live="polite"></span></p></div>
<div class="contact-details-stack"><section class="contact-details-card" aria-labelledby="contact-details-heading">${text('h2','联系信息','Contact details','','id="contact-details-heading"')}<dl><div class="contact-detail-row">${text('dt','联系电话','Telephone')}<dd><a class="contact-value" href="${escape(business.telephoneHref)}">ellis ${escape(business.telephoneDisplay)}</a><a class="contact-small-action" href="${escape(business.telephoneHref)}">${text('span','电话联系 ↗','Call ellis ↗')}</a></dd></div><div class="contact-detail-row">${text('dt','电子邮箱','Email')}<dd><a class="contact-value contact-email" href="mailto:melbournecommercialrepairs.au@outlook.com">melbournecommercialrepairs.au@outlook.com</a><a class="contact-small-action contact-email-action" href="mailto:melbournecommercialrepairs.au@outlook.com">${text('span','发送邮件 ↗','Send email ↗')}</a></dd></div><div class="contact-detail-row">${text('dt','联系地址','Address')}<dd class="contact-street"><span>${escape(address.street)},</span><span>${escape(address.locality)}</span></dd></div><div class="contact-detail-row">${text('dt','营业时间','Opening hours')}<dd>${text('span','周一至周日 9:00–21:00','Monday–Sunday, 9:00 am–9:00 pm')}</dd></div></dl><div class="contact-insurance" role="group" aria-label="$20M Public Liability Insurance"><strong>$20M Public Liability Insurance</strong>${text('span','2000万澳币公众责任险','')}</div></section></div>
</div></section>`;

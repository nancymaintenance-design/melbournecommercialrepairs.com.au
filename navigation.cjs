const routes=['/','/services/','/sectors/','/areas/melbourne/','/insights/','/faq/','/about/','/contact/'];
exports.routes=routes;
exports.rewrite=html=>html.replace(/(<nav[^>]*id="main-nav"[^>]*>)([\s\S]*?)(<\/nav>)/,(all,start,links,end)=>{
 let i=0;
 return start+links.replace(/<a\b([^>]*)>([\s\S]*?)<\/a>/g,(tag,attrs,label)=>{
  const route=routes[i++];
  if(!route)throw Error('Unexpected navigation count');
  attrs=attrs.replace(/href="[^"]*"/,'href="'+route+'"').replace(/\sdata-nav-path="[^"]*"/g,'');
  if(route==='/insights/'){
   attrs=attrs.replace(/data-zh="[^"]*"/,'data-zh="维修指南"').replace(/data-en="[^"]*"/,'data-en="Repair Guides"');
   label='维修指南';
  }
  return '<a'+attrs+' data-nav-path="'+route+'">'+label+'</a>';
 })+end;
});

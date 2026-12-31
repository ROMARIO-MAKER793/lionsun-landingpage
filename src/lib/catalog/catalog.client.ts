import {getPublishedProducts,type ProductQuery} from './queries';
import type {PublishedProduct} from './schema';
import {catalogURL,readCriteria,parseSnapshot,storedContext,storeContext,type CatalogSnapshot} from './state';

const root=document.querySelector<HTMLElement>('[data-catalog]');
if(root){
 const items=Array.from(root.querySelectorAll<HTMLElement>('[data-catalog-item]'));
 const controls=root.querySelector<HTMLElement>('[data-catalog-controls]');
 const more=root.querySelector<HTMLButtonElement>('[data-catalog-more]');
 const empty=root.querySelector<HTMLElement>('[data-no-matches]');
 const count=root.querySelector<HTMLElement>('[data-result-count]');
 try{
  const products=JSON.parse(root.querySelector('[data-catalog-data]')?.textContent??'[]') as PublishedProduct[];
  if(products.length&&controls&&more&&empty&&count){
   const search=root.querySelector<HTMLInputElement>('#catalog-search')!;
   const dialog=root.querySelector<HTMLDialogElement>('[data-filter-dialog]')!;
   const draft=root.querySelector<HTMLFormElement>('[data-filter-form]')!;
   const trigger=root.querySelector<HTMLButtonElement>('[data-open-filters]')!;
   let criteria=readCriteria(new URLSearchParams(location.search));
   const returned=storedContext(new URLSearchParams(location.search).get('ctx'));
   const previous=returned??parseSnapshot(history.state?.lionsunCatalog);
   if(returned)criteria=readCriteria(new URLSearchParams(returned.url.split('?')[1]??''));
   let limit=previous?.limit??12;
   let id=previous?.id??crypto.randomUUID();
   let scrollTimer:ReturnType<typeof setTimeout>|undefined;
   let searchTimer:ReturnType<typeof setTimeout>|undefined;
   let originalOverflow='';
   const snapshot=(originCode?:string):CatalogSnapshot=>({version:1,id,url:catalogURL(criteria),limit,scrollY:window.scrollY,originCode});
   const checkpoint=()=>history.replaceState({...history.state,lionsunCatalog:snapshot()},'',catalogURL(criteria));
   const sync=()=>{
    search.value=criteria.search??'';
    root.querySelector<HTMLButtonElement>('[data-clear-search]')!.hidden=!criteria.search;
    root.querySelectorAll<HTMLButtonElement>('[data-audience]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.audience===(criteria.audience??''))));
    root.querySelectorAll<HTMLSelectElement>('[data-filter]').forEach(s=>{s.value=s.dataset.filter==='tipo'?criteria.type??'':criteria.fabric??'';s.dataset.active=String(!!s.value);});
    const additional=[criteria.type,criteria.fabric].filter(Boolean).length;
    const badge=root.querySelector<HTMLElement>('[data-filter-count]')!;
    badge.hidden=additional===0;badge.textContent=additional?String(additional):'';
    trigger.setAttribute('aria-label',additional?`Filtros, ${additional} adicionales activos`:'Filtros');
   };
   const render=()=>{
    const matches=getPublishedProducts(products,criteria),visible=new Set(matches.slice(0,limit).map(p=>p.code));
    items.forEach(item=>item.hidden=!visible.has(item.dataset.code!));
    count.textContent=`Mostrando ${Math.min(limit,matches.length)} de ${matches.length} modelos`;
    more.hidden=matches.length<=limit;
    empty.hidden=matches.length!==0;
    sync();
   };
   const apply=(next:ProductQuery,push=true)=>{
    if(catalogURL(next)===catalogURL(criteria)){sync();return;}
    checkpoint();criteria=next;limit=12;id=crypto.randomUUID();
    const state={...history.state,lionsunCatalog:snapshot()};
    (push?history.pushState.bind(history):history.replaceState.bind(history))(state,'',catalogURL(criteria));
    render();
   };
   controls.hidden=false;render();checkpoint();
   search.addEventListener('input',()=>{clearTimeout(searchTimer);searchTimer=setTimeout(()=>apply({...criteria,search:search.value.trim()||undefined},false),180);});
   root.querySelector('[data-catalog-search]')!.addEventListener('submit',e=>{e.preventDefault();clearTimeout(searchTimer);apply({...criteria,search:search.value.trim()||undefined},false);});
   root.querySelector('[data-clear-search]')!.addEventListener('click',()=>{clearTimeout(searchTimer);apply({...criteria,search:undefined},false);search.focus();});
   root.querySelectorAll<HTMLButtonElement>('[data-audience]').forEach(b=>b.addEventListener('click',()=>apply({...criteria,audience:readCriteria(new URLSearchParams({publico:b.dataset.audience??''})).audience})));
   root.querySelectorAll<HTMLSelectElement>('[data-filter]').forEach(s=>s.addEventListener('change',()=>apply({...criteria,...(s.dataset.filter==='tipo'?{type:readCriteria(new URLSearchParams({tipo:s.value})).type}:{fabric:readCriteria(new URLSearchParams({tejido:s.value})).fabric})})));
   root.querySelectorAll('[data-clear-filters]').forEach(b=>b.addEventListener('click',()=>apply({search:criteria.search})));
   root.querySelector('[data-clear-all]')!.addEventListener('click',()=>apply({}));
   document.querySelectorAll<HTMLAnchorElement>('[data-lionsun-header] a[href="/catalogo"]').forEach(link=>link.addEventListener('click',event=>{
    if(event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    event.preventDefault();checkpoint();criteria={};limit=12;id=crypto.randomUUID();
    history.pushState({...history.state,lionsunCatalog:snapshot()},'','/catalogo');render();scrollTo(0,0);checkpoint();
   }));
   more.addEventListener('click',()=>{
    const oldLimit=limit;limit+=12;render();checkpoint();
    if(more.hidden){const next=getPublishedProducts(products,criteria)[oldLimit];const card=items.find(i=>i.dataset.code===next?.code)?.querySelector<HTMLAnchorElement>('a');card?.focus({preventScroll:true});}
   });
   trigger.addEventListener('click',()=>{
    (draft.elements.namedItem('publico') as HTMLSelectElement).value=criteria.audience??'';
    (draft.elements.namedItem('tipo') as HTMLSelectElement).value=criteria.type??'';
    (draft.elements.namedItem('tejido') as HTMLSelectElement).value=criteria.fabric??'';
    originalOverflow=document.body.style.overflow;document.body.style.overflow='hidden';dialog.showModal();
   });
   root.querySelector('[data-clear-draft]')!.addEventListener('click',()=>draft.reset());
   root.querySelector('[data-cancel-filters]')!.addEventListener('click',()=>dialog.close());
   draft.addEventListener('submit',e=>{e.preventDefault();const values=new FormData(draft);apply({...readCriteria(new URLSearchParams({publico:String(values.get('publico')??''),tipo:String(values.get('tipo')??''),tejido:String(values.get('tejido')??'')})),search:criteria.search});dialog.close();});
   dialog.addEventListener('click',e=>{if(e.target===dialog){const b=dialog.getBoundingClientRect();const m=e as MouseEvent;if(m.clientX<b.left||m.clientX>b.right||m.clientY<b.top||m.clientY>b.bottom)dialog.close();}});
   dialog.addEventListener('close',()=>{document.body.style.overflow=originalOverflow;trigger.focus({preventScroll:true});});
   matchMedia('(min-width:768px)').addEventListener('change',e=>{if(e.matches&&dialog.open)dialog.close();});
   root.addEventListener('click',e=>{
    const link=(e.target as Element).closest<HTMLAnchorElement>('a[data-product-link]');if(!link)return;
    const s=snapshot(link.dataset.productCode);storeContext(s);history.replaceState({...history.state,lionsunCatalog:s},'',catalogURL(criteria));
    const url=new URL(link.href);url.searchParams.set('ctx',id);link.href=url.pathname+url.search;
   });
   addEventListener('scroll',()=>{clearTimeout(scrollTimer);scrollTimer=setTimeout(checkpoint,100);},{passive:true});
   addEventListener('pagehide',checkpoint);
   addEventListener('popstate',()=>{criteria=readCriteria(new URLSearchParams(location.search));const s=parseSnapshot(history.state?.lionsunCatalog);limit=s?.limit??12;id=s?.id??crypto.randomUUID();render();if(s)requestAnimationFrame(()=>scrollTo(0,s.scrollY));});
   if(previous)requestAnimationFrame(()=>requestAnimationFrame(()=>scrollTo(0,previous.scrollY)));
  }
 }catch{
  items.forEach(item=>item.hidden=false);
  if(controls)controls.hidden=true;if(more)more.hidden=true;if(empty)empty.hidden=true;
  if(count)count.textContent=`${items.length} modelos`;
 }
}

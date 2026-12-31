import type {ProductQuery} from './queries';
export function readCriteria(params:URLSearchParams):ProductQuery {
  const audience=params.get('publico'),type=params.get('tipo'),fabric=params.get('tejido');
  return {search:params.get('q')?.trim()||undefined,audience:audience==='varon'||audience==='dama'||audience==='ninos'?audience:undefined,type:type==='talonera'||type==='tobillera'?type:undefined,fabric:fabric==='felpa'||fabric==='delgado'?fabric:undefined};
}
export function catalogURL(criteria:ProductQuery):string {
  const params=new URLSearchParams();
  if(criteria.audience)params.set('publico',criteria.audience);
  if(criteria.type)params.set('tipo',criteria.type);
  if(criteria.fabric)params.set('tejido',criteria.fabric);
  if(criteria.search?.trim())params.set('q',criteria.search.trim());
  return '/catalogo'+(params.size?'?'+params:'');
}
export interface CatalogSnapshot {version:1;id:string;url:string;limit:number;scrollY:number;originCode?:string}
export const contextKey=(id:string)=>`lionsun:catalog:${id}`;
export const validContext=(id:string|null):id is string=>!!id&&/^[a-zA-Z0-9_-]{1,80}$/.test(id);
export function parseSnapshot(value:unknown):CatalogSnapshot|undefined {
  if(!value||typeof value!=='object')return;
  const s=value as Partial<CatalogSnapshot>;
  if(s.version!==1||!validContext(s.id??null)||typeof s.url!=='string'||!s.url.startsWith('/catalogo')||!Number.isFinite(s.limit)||!Number.isFinite(s.scrollY))return;
  return {version:1,id:s.id!,url:catalogURL(readCriteria(new URLSearchParams(s.url.split('?')[1]??''))),limit:Math.max(12,Math.min(10000,Math.floor(s.limit!))),scrollY:Math.max(0,Math.min(10000000,s.scrollY!)),originCode:typeof s.originCode==='string'?s.originCode:undefined};
}
export function storedContext(id:string|null):CatalogSnapshot|undefined {
  if(!validContext(id))return;
  try{return parseSnapshot(JSON.parse(sessionStorage.getItem(contextKey(id))??'null'));}catch{return;}
}
export function storeContext(snapshot:CatalogSnapshot) {
  try{
    const keys=Object.keys(sessionStorage).filter(k=>k.startsWith('lionsun:catalog:'));
    if(keys.length>=20)sessionStorage.removeItem(keys[0]);
    sessionStorage.setItem(contextKey(snapshot.id),JSON.stringify(snapshot));
  }catch{/* Navigation remains available when storage is blocked. */}
}

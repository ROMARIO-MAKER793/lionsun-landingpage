import base from '../../content/productos/TA1B/datos.json';
import photo from '../../content/productos/TA1B/01-principal.webp';
import {productSchema,type PublishedProduct} from './schema';
import {CatalogValidationSession} from './validation';

/** Imported dynamically only in DEV. These records never enter Content Collections. */
export function developmentCatalog() {
  const names=['clásica','urbana','esencial','diaria','casual','base','paseo','centro','origen','ritmo','camino','jornada','línea','ruta','encuentro'];
  const audiences=['varon','dama','ninos'] as const;
  const session=new CatalogValidationSession();
  const products=names.map((name,i)=>{
    const fabric=i%2===0?'felpa':'delgado';
    const type=i>=6&&i<12?'tobillera':'talonera';
    const code=`${type==='talonera'?'TA':'TO'}${fabric==='delgado'?'D':''}${i%3+1}B${i>=12?'-C6':''}`;
    const product=productSchema.options[1].parse({...base,code,slug:`catalogo-simulacion-${i+1}`,name:`${type==='talonera'?'Talonera':'Tobillera'} ${name}`,audience:audiences[i%3],fabric,type,presentation:i>=12?'surtido6':'basico',status:'published',order:i,description:'Modelo de simulación para revisar el catálogo. Los datos y tonos no constituyen una oferta comercial definitiva.'}) satisfies PublishedProduct;
    const validation=session.validate(code,code,product);
    if(!validation.accepted)throw new Error(validation.diagnostics.map(d=>d.message).join('; '));
    return product;
  });
  return {products,images:Object.fromEntries(products.map(p=>[p.code,[photo]])),development:true};
}

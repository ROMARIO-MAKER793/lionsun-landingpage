import { getCollection } from "astro:content";
import { getRoutableProducts, type RoutableProduct } from "./queries";
import type {ImageMetadata} from 'astro';
import catalogImages from 'virtual:lionsun-catalog-images';

/** Build/server only. Browser consumers import queries.ts with public data. */
export async function loadCatalogProducts(): Promise<RoutableProduct[]> {
  const entries = await getCollection("productos");
  return getRoutableProducts(entries.map((entry) => entry.data));
}

export async function loadCatalogData(): Promise<{products:RoutableProduct[];images:Record<string,ImageMetadata[]>;development:boolean}> {
  if(import.meta.env.DEV){
    const {developmentCatalog}=await import('./development');
    return developmentCatalog();
  }
  const products=await loadCatalogProducts();
  const images=Object.fromEntries(products.map(product=>[product.code,product.images.map(photo=>{
    const key=`/src/content/productos/${product.code}/${photo.src.replace(/^\.\//,'')}`;
    const image=catalogImages[key];
    if(!image)throw new Error(`No se pudo resolver la fotografía de ${product.code}: ${photo.src}`);
    return image;
  })]));
  return {products,images,development:false};
}

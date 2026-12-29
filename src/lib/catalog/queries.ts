import type { Audience, Product, PublishedProduct, RetiredProduct } from "./schema";

export type RoutableProduct = PublishedProduct | RetiredProduct;

export interface ProductQuery {
  search?: string;
  audience?: Audience;
  type?: PublishedProduct["type"];
  fabric?: PublishedProduct["fabric"];
}

const audienceNames: Record<Audience, string> = { varon: "Varón", dama: "Dama", ninos: "Niños" };
const normalize = (text: string) => text.normalize("NFD").replace(/\p{M}/gu, "").toLocaleLowerCase("es");
const commercialOrder = (a: RoutableProduct, b: RoutableProduct) =>
  a.order - b.order || (a.code < b.code ? -1 : a.code > b.code ? 1 : 0);

/** New array, ascending order then ASCII commercial code; never mutates input. */
export function sortProducts<T extends RoutableProduct>(products: readonly T[]): T[] {
  return [...products].sort(commercialOrder);
}

/** Entire matching active catalog. Presentation limits belong to the consumer. */
export function getPublishedProducts(products: readonly Product[], query: ProductQuery = {}): PublishedProduct[] {
  const terms = normalize(query.search ?? "").split(/\s+/).filter(Boolean);
  return sortProducts(products.filter((product): product is PublishedProduct => {
    if (product.status !== "published") return false;
    if (query.audience && product.audience !== query.audience) return false;
    if (query.type && product.type !== query.type) return false;
    if (query.fabric && product.fabric !== query.fabric) return false;
    const fields = [product.name, product.code, audienceNames[product.audience], product.type, product.fabric].map(normalize);
    return terms.every((term) => fields.some((field) => field.includes(term)));
  }));
}

/** Published and retired records for future static routes; no drafts. */
export function getRoutableProducts(products: readonly Product[]): RoutableProduct[] {
  return sortProducts(products.filter((product): product is RoutableProduct =>
    product.status === "published" || product.status === "retired"));
}

/** Exact canonical slug. Retired records remain available for historical pages. */
export function getProductBySlug(products: readonly Product[], slug: string): RoutableProduct | undefined {
  return products.find((product): product is RoutableProduct =>
    (product.status === "published" || product.status === "retired") && product.slug === slug);
}

export function getRelatedProducts(products: readonly Product[], current: RoutableProduct): PublishedProduct[] {
  const priority = (product: PublishedProduct) =>
    product.type === current.type ? (product.fabric === current.fabric ? 0 : 1) : 2;
  const candidates = getPublishedProducts(products)
    .filter((product) => product.audience === current.audience && product.code !== current.code)
    .sort((a, b) => priority(a) - priority(b) || commercialOrder(a, b));
  const seen = new Set<string>();
  return candidates.filter((product) => {
    if (seen.has(product.code)) return false;
    seen.add(product.code);
    return true;
  }).slice(0, 3);
}

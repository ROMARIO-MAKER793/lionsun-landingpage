import { getCollection } from "astro:content";
import { getRoutableProducts, type RoutableProduct } from "./queries";

/** Build/server only. Browser consumers import queries.ts with public data. */
export async function loadCatalogProducts(): Promise<RoutableProduct[]> {
  const entries = await getCollection("productos");
  return getRoutableProducts(entries.map((entry) => entry.data));
}

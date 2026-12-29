import { defineCollection } from "astro:content";
import { createProductLoader } from "./lib/catalog/loader";
import { productSchema } from "./lib/catalog/schema";

export const collections = {
  productos: defineCollection({
    loader: createProductLoader(),
    schema: productSchema,
  }),
};

import { z } from "astro/zod";

const text = z.string().min(1).refine((value) => value === value.trim(), "No leading or trailing whitespace");
export const productCodePattern = /^(TA|TO)(D?)([123])(B(?:-TRI|-C6)?|D[1-9][0-9]*)$/;
const code = text.regex(productCodePattern);
const slug = text.regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const swatch = z.string().regex(/^#[0-9a-fA-F]{6}$/);

export const colorSchema = z.object({
  label: text,
  swatches: z.array(swatch).min(1).refine(
    (values) => new Set(values.map((value) => value.toLowerCase())).size === values.length,
    "Repeated swatch",
  ),
}).strict();

// Declaration only. The loader checks confinement; existence, decoding and
// authenticity of the photograph are verified in B04.
const photoReference = text.refine((value) => {
  if (/[\\\\:%?#\u0000-\u001f\u007f]/.test(value) || value.startsWith("/")) return false;
  const parts = value.split("/");
  if (parts[0] === ".") parts.shift();
  return parts.length > 0 && parts.every((part) => part !== "" && part !== "." && part !== "..");
}, "Expected a local photo path confined to the product folder");

export const imageSchema = z.object({ src: photoReference, alt: text }).strict();

const fields = {
  code,
  slug,
  name: text,
  audience: z.enum(["varon", "dama", "ninos"]),
  type: z.enum(["talonera", "tobillera"]),
  fabric: z.enum(["felpa", "delgado"]),
  presentation: z.enum(["basico", "tricolor", "surtido6", "diseno"]),
  colors: z.array(colorSchema).min(1).refine(
    (values) => new Set(values.map((value) => value.label.toLocaleLowerCase("es"))).size === values.length,
    "Repeated color label",
  ),
  description: text,
  images: z.array(imageSchema).min(1).max(3).refine(
    (values) => new Set(values.map((value) => value.src.replace(/^\.\//, ""))).size === values.length,
    "Repeated photo declaration",
  ),
  order: z.number().int().nonnegative(),
};

const complete = z.object(fields);
export const productSchema = z.discriminatedUnion("status", [
  complete.partial().extend({ status: z.literal("draft") }).strict(),
  complete.extend({ status: z.literal("published") }).strict(),
  complete.extend({ status: z.literal("retired") }).strict(),
]);

export type Product = z.infer<typeof productSchema>;
export type DraftProduct = Extract<Product, { status: "draft" }>;
export type PublishedProduct = Extract<Product, { status: "published" }>;
export type RetiredProduct = Extract<Product, { status: "retired" }>;
export type ProductColor = z.infer<typeof colorSchema>;
export type ProductImage = z.infer<typeof imageSchema>;
export type Audience = NonNullable<Product["audience"]>;

const childSizes = ["2–5", "6–9", "10–13"] as const;
const adultSizes = [] as const;
export function getDerivedSizes(audience: Audience | undefined) {
  return audience === "ninos" ? childSizes : adultSizes;
}

import type { ImageMetadata } from "astro";

export type ImageUse = "hero" | "editorial" | "card" | "detail";

/** A small set of useful widths, always bounded by the actual source. */
export function responsiveImageOptions(src: ImageMetadata, use: ImageUse) {
  const targets = use === "hero" ? [640, 1280, 1920]
    : use === "detail" ? [480, 900, 1200] : [320, 480, 800];
  const max = Math.min(src.width, targets[targets.length - 1]);
  return {
    width: max,
    height: Math.max(1, Math.round(max * src.height / src.width)),
    widths: [...new Set([...targets.filter((width) => width < max), max])],
    sizes: use === "hero" ? "100vw" : use === "detail"
      ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
    format: "webp" as const,
    quality: 80,
  };
}

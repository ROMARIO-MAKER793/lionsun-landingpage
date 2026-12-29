import { readFile, stat } from "node:fs/promises";
import { dirname, resolve, basename } from "node:path";
import sharp from "sharp";
import { checkReferenceConfinement } from "./reference-safety.mjs";

/** Physical validation only. Commercial data and alt rules belong to B03.
 * @param {string} base @param {string} file
 * @param {ReadonlyArray<import('./schema').ProductImage>} images
 */
export async function validateProductPhotos(base, file, images) {
  await checkReferenceConfinement(base, file, images);
  const names = ["01-principal.webp", "02-detalle.webp", "03-acabados.webp"];
  const photos = [];
  let previous = -1;
  for (const image of images) {
    const index = names.indexOf(image.src.replace(/^\.\//, ""));
    if (index < 0 || index <= previous || (previous === -1 && index !== 0)) {
      throw new Error("Photos must start with 01-principal.webp, then optional 02-detalle.webp / 03-acabados.webp in order");
    }
    previous = index;
    const path = resolve(dirname(file), image.src);
    try {
      if (!(await stat(path)).isFile()) throw new Error("Not a regular photo");
      const bytes = await readFile(path);
      const decoder = sharp(bytes, { failOn: "warning" });
      const metadata = await decoder.metadata();
      if (metadata.format !== "webp" || !metadata.width || !metadata.height || (metadata.pages ?? 1) !== 1) {
        throw new Error("Expected a single-frame WebP with valid dimensions");
      }
      await decoder.stats(); // Decode pixels, not merely headers.
      const rotated = (metadata.orientation ?? 1) >= 5;
      photos.push({ src: image.src, width: rotated ? metadata.height : metadata.width,
        height: rotated ? metadata.width : metadata.height, bytes: bytes.length, format: metadata.format });
    } catch (error) {
      throw new Error("Invalid declared photo " + basename(path) + ": " + (error instanceof Error ? error.message : "unreadable"));
    }
  }
  return photos;
}

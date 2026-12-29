import { lstat, realpath } from "node:fs/promises";
import { dirname, basename, isAbsolute, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

/** @param {string} root @param {string} target */
const inside = (root, target) => {
  const path = relative(root, target);
  return !isAbsolute(path) && path !== ".." && !path.startsWith(".." + sep);
};

/** Runtime-only Node adapter; the installed project has no Node type package.
 * @param {string | URL} base @param {URL} root @returns {string}
 */
export function catalogBaseDirectory(base, root) {
  return fileURLToPath(new URL(base, root));
}

/** @param {string} file @returns {string} */
export function productFolder(file) {
  return basename(dirname(file));
}

/** @param {string} root @param {string} file @returns {string | undefined} */
export function removedEntry(root, file) {
  const entry = relative(root, file).replaceAll("\\", "/");
  return entry.startsWith("../") || isAbsolute(entry) ? undefined : entry;
}

/** Confinement only: not existence, decoding or authenticity of a photo.
 * @param {string} base
 * @param {string} file
 * @param {ReadonlyArray<import("./schema").ProductImage>} images
 * @returns {Promise<void>}
 */
export async function checkReferenceConfinement(base, file, images) {
  const [baseReal, folderReal, fileReal] = await Promise.all([
    realpath(base), realpath(dirname(file)), realpath(file),
  ]);
  if (!inside(baseReal, folderReal) || !inside(folderReal, fileReal)) {
    throw new Error("Product data escapes its declared source folder");
  }
  for (const image of images) {
    const target = resolve(dirname(file), image.src);
    if (!inside(dirname(file), target)) throw new Error("Photo reference escapes the product folder");
    let ancestor = target;
    for (;;) {
      try {
        await lstat(ancestor);
        break;
      } catch (error) {
        if (!error || typeof error !== "object" || !("code" in error) || error.code !== "ENOENT") throw error;
        const parent = dirname(ancestor);
        if (parent === ancestor) throw new Error("Unable to establish photo confinement");
        ancestor = parent;
      }
    }
    if (!inside(folderReal, await realpath(ancestor))) {
      throw new Error("Photo reference escapes through a symlink or junction");
    }
  }
}

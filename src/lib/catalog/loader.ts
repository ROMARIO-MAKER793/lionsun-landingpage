import { glob } from "astro/loaders";
import type { Loader } from "astro/loaders";
import { productSchema } from "./schema";
import { CatalogValidationError, CatalogValidationSession } from "./validation";
import { validateProductPhotos } from "./photo-validation.mjs";
import { catalogBaseDirectory, checkReferenceConfinement, productFolder, removedEntry } from "./reference-safety.mjs";

/** Full relative file path, independent of commercial code and slug. */
export function productEntryId({ entry }: { entry: string }): string {
  return entry.replaceAll("\\", "/");
}

export function createProductLoader(base: string | URL = "./src/content/productos"): Loader {
  return {
    name: "lionsun-validated-glob",
    async load(context) {
      const session = new CatalogValidationSession();
      const excluded = new Set<string>();
      const nativeErrors: string[] = [];
      const logger = new Proxy(context.logger, {
        get(target, property) {
          if (property === "error") return (message: string) => {
            nativeErrors.push(message);
            target.error(message);
          };
          if (property === "warn") return (message: string) => {
            if (message.startsWith("No contents found") || message.startsWith("No entry type found")) {
              nativeErrors.push(message);
            }
            target.warn(message);
          };
          const value = Reflect.get(target, property);
          return typeof value === "function" ? value.bind(target) : value;
        },
      });
      const root = catalogBaseDirectory(base, context.config.root);
      const store = new Proxy(context.store, {
        get(target, property) {
          // Global checks must run even when native entry digests are unchanged.
          if (property === "get") return () => undefined;
          if (property === "set") return (entry: Parameters<typeof target.set>[0]) => {
            if (excluded.has(entry.id) || entry.data.status === "draft") target.delete(entry.id);
            else target.set(entry);
          };
          const value = Reflect.get(target, property);
          return typeof value === "function" ? value.bind(target) : value;
        },
      });
      const native = glob({ base, pattern: "*/datos.json", generateId: productEntryId, retainBody: false });
      await native.load({
        ...context,
        store,
        logger,
        async parseData(options) {
          if (!options.filePath) throw new Error("Catalog records require a source file path");
          excluded.delete(options.id);
          const result = session.validate(options.id, productFolder(options.filePath), options.data);
          if (result.diagnostics.some((diagnostic) => diagnostic.blocking)) {
            throw new CatalogValidationError(result.diagnostics);
          }
          if (!result.accepted) {
            await checkReferenceConfinement(root, options.filePath, []);
            excluded.add(options.id);
            context.store.delete(options.id);
            context.logger.warn(new CatalogValidationError(result.diagnostics).message + "\nDraft isolated; source unchanged.");
            // Native glob needs a return value, but the proxy never persists this
            // invalid draft. No fields are repaired or converted.
            return options.data;
          }
          const parsed = productSchema.parse(options.data);
          try {
            await checkReferenceConfinement(root, options.filePath, parsed.images ?? []);
          } catch (error) {
            throw new CatalogValidationError([{
              entry: options.id, field: "images", rule: "reference-confinement",
              severity: "error", blocking: true,
              message: error instanceof Error ? error.message : "Unsafe reference",
            }]);
          }
          if (parsed.status !== "draft") {
            try { await validateProductPhotos(root, options.filePath, parsed.images); }
            catch (error) {
              throw new CatalogValidationError([{
                entry: options.id, field: "images", rule: "photo-integrity", severity: "error", blocking: true,
                message: error instanceof Error ? error.message : "Invalid declared photograph",
              }]);
            }
          }
          if (parsed.status === "draft") context.logger.info(options.id + ": draft validated; kept out of the content store.");
          return context.parseData(options);
        },
      });
      if (nativeErrors.length) throw new Error("Catalog load failed:\n" + nativeErrors.join("\n"));
      context.watcher?.on("unlink", (file) => {
        const entry = removedEntry(root, file);
        if (entry !== undefined) session.remove(entry);
      });
    },
  };
}

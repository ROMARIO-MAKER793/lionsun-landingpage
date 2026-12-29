import { productCodePattern, productSchema, type Product } from "./schema";

export interface CatalogDiagnostic {
  entry: string;
  field: string;
  rule: string;
  message: string;
  severity: "error";
  blocking: boolean;
}

export class CatalogValidationError extends Error {
  constructor(public readonly diagnostics: readonly CatalogDiagnostic[]) {
    super(diagnostics.map((d) => `${d.entry}: ${d.field} [${d.rule}] ${d.message}`).join("\n"));
    this.name = "CatalogValidationError";
  }
}

const basicColors = ["blanco", "plomo", "negro", "azul noche", "charcoal", "acero"] as const;
const labelKey = (label: string) => label.toLocaleLowerCase("es");

/** Ephemeral current-load uniqueness, including drafts and retired entries.
 * This is not a historical identity register between approved revisions.
 */
export class CatalogValidationSession {
  private codes = new Map<string, string>();
  private slugs = new Map<string, string>();
  private identities = new Map<string, { code?: string; slug?: string }>();

  remove(entry: string) {
    const previous = this.identities.get(entry);
    if (previous?.code && this.codes.get(previous.code) === entry) this.codes.delete(previous.code);
    if (previous?.slug && this.slugs.get(previous.slug) === entry) this.slugs.delete(previous.slug);
    this.identities.delete(entry);
  }

  validate(entry: string, folder: string, input: unknown) {
    const diagnostics: CatalogDiagnostic[] = [];
    const raw = input !== null && typeof input === "object" && !Array.isArray(input)
      ? input as Record<string, unknown> : {};
    const draft = raw.status === "draft";
    const issue = (field: string, rule: string, message: string, blocking = !draft) => {
      diagnostics.push({ entry, field, rule, message, blocking, severity: "error" });
    };

    this.remove(entry);
    const identity: { code?: string; slug?: string } = {};
    for (const [field, owners] of [["code", this.codes], ["slug", this.slugs]] as const) {
      const value = raw[field];
      if (typeof value !== "string" || !value.trim()) continue;
      // Normalization detects duplicates; it never changes the record itself.
      const key = value.trim().toLocaleLowerCase("es");
      identity[field] = key;
      const owner = owners.get(key);
      if (owner && owner !== entry) issue(field, "duplicate-" + field, `Identity already assigned to ${owner}`, true);
      else owners.set(key, entry);
    }
    this.identities.set(entry, identity);
    if (typeof raw.code === "string" && raw.code !== folder) {
      issue("code", "folder-code", "Folder must equal the assigned code", true);
    }

    const parsed = productSchema.safeParse(input);
    if (!parsed.success) {
      for (const error of parsed.error.issues) {
        const field = error.path.map(String).join(".") || "record";
        const identityError = ["code", "slug", "status"].includes(String(error.path[0]));
        issue(field, "schema", error.message, !draft || identityError);
      }
      return { diagnostics, accepted: false };
    }

    const data: Product = parsed.data;
    if (data.code !== undefined) {
      const parts = productCodePattern.exec(data.code);
      if (parts) {
        const expected = {
          type: parts[1] === "TA" ? "talonera" : "tobillera",
          fabric: parts[2] === "D" ? "delgado" : "felpa",
          audience: ({ "1": "varon", "2": "dama", "3": "ninos" } as Record<string, string>)[parts[3]],
          presentation: parts[4] === "B" ? "basico"
            : parts[4] === "B-TRI" ? "tricolor" : parts[4] === "B-C6" ? "surtido6" : "diseno",
        };
        for (const field of ["type", "fabric", "audience", "presentation"] as const) {
          if (data[field] !== undefined && data[field] !== expected[field]) {
            issue(field, "code-" + field, "Attribute contradicts the assigned commercial code", true);
          }
        }
      }
    }

    if (data.presentation !== undefined && data.colors !== undefined) {
      const labels = data.colors.map((color) => labelKey(color.label));
      if (data.presentation === "diseno") {
        if (labels.length !== 6) issue("colors", "design-count", "A design set requires six distinguishable combinations");
        // The schema already ensures distinct labels. Physical fidelity and
        // patterns sharing the same palette require commercial review, not fabricated HEX rules.
      } else {
        const positions = labels.map((label) => basicColors.indexOf(label as typeof basicColors[number]));
        if (positions.some((position) => position < 0)) issue("colors", "basic-palette", "Only confirmed basic color names are permitted");
        if (positions.some((position, index) => index > 0 && position <= positions[index - 1])) {
          issue("colors", "basic-order", "Use the approved canonical order");
        }
        if (data.presentation === "basico" && labels.length > 6) issue("colors", "basic-count", "Basic offers have one to six colors");
        if (data.presentation === "tricolor" && labels.join("|") !== "blanco|plomo|negro") {
          issue("colors", "tricolor", "Tricolor must contain blanco, plomo, negro");
        }
        if (data.presentation === "surtido6" && labels.join("|") !== basicColors.join("|")) {
          issue("colors", "surtido6", "C6 must contain the six confirmed basic colors");
        }
      }
    }
    return { diagnostics, accepted: diagnostics.length === 0 };
  }
}

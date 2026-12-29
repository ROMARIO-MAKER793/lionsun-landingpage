import type { Product } from "./schema";

export interface HistoricalRecord {
  path: string;
  data: Product;
}

export interface HistoricalIssue {
  rule: string;
  path: string;
  field: string;
  message: string;
}

export const historicalIdentityAttributes = ["audience", "type", "fabric", "presentation"] as const;

/** Pure comparison of already validated snapshots. Never writes or repairs data. */
export function compareHistoricalIdentity(
  reference: readonly HistoricalRecord[],
  candidate: readonly HistoricalRecord[],
) {
  const errors: HistoricalIssue[] = [];
  const commercialReview: HistoricalIssue[] = [];
  const currentCodes = new Map(candidate.filter((r) => r.data.code).map((r) => [r.data.code, r]));
  const priorSlugs = new Map(reference.filter((r) => r.data.status !== "draft").map((r) => [r.data.slug, r]));
  const issue = (rule: string, path: string, field: string, message: string) => {
    errors.push({ rule, path, field, message });
  };

  for (const previous of reference) {
    if (previous.data.status === "draft") continue;
    const old = previous.data;
    const current = currentCodes.get(old.code);
    if (!current) {
      issue("historical-missing", previous.path, "code", "Previously published/retired identity must remain in the candidate");
      continue;
    }
    if (current.path !== previous.path) {
      issue("historical-record", current.path, "path", "Identity must retain its corresponding product record");
    }
    const next = current.data;
    if (next.status === "draft") {
      issue("historical-draft", current.path, "status", "Published/retired identity cannot regress to draft");
      continue;
    }
    if (next.slug !== old.slug) {
      issue("historical-slug", current.path, "slug", "Historical slug change requires a separately authorized redirect integration");
    }
    for (const field of historicalIdentityAttributes) {
      if (next[field] !== old[field]) {
        issue("historical-attribute", current.path, field, "Commercial identity attributes are immutable");
      }
    }
    if (JSON.stringify(next.colors) !== JSON.stringify(old.colors)) {
      commercialReview.push({
        rule: "colors-commercial-review", path: current.path, field: "colors",
        message: "PO must review color/design changes on this exact candidate; data comparison cannot establish physical identity",
      });
    }
  }

  for (const current of candidate) {
    if (!current.data.slug) continue;
    const owner = priorSlugs.get(current.data.slug);
    if (owner && owner.data.code !== current.data.code) {
      issue("historical-slug-reuse", current.path, "slug", "Slug is reserved by another historical commercial identity");
    }
  }
  return { errors, commercialReview };
}

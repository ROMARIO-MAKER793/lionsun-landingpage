import { readFile, writeFile, mkdtemp } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL, fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import ts from "typescript";
import { HistoryControlError, readRevision, verifyCandidateCorrespondence } from "./history-git.mjs";

let rulesPromise;
/** Reuse the actual TS rules with the installed compiler. Only derived runtime
 * modules are written to OS Temp; no alternate catalog or source is persisted.
 */
function loadRules() {
  return rulesPromise ??= (async () => {
    const directory = await mkdtemp(join(tmpdir(), "lionsun-history-runtime-"));
    const zod = pathToFileURL(createRequire(import.meta.url).resolve("astro/zod")).href;
    for (const name of ["schema", "validation", "history"]) {
      const source = await readFile(new URL(name + ".ts", import.meta.url), "utf8");
      const compiled = ts.transpileModule(source, {
        compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
      }).outputText.replaceAll('"astro/zod"', JSON.stringify(zod)).replaceAll('"./schema"', '"./schema.mjs"');
      await writeFile(join(directory, name + ".mjs"), compiled);
    }
    const schema = await import(pathToFileURL(join(directory, "schema.mjs")).href);
    const validation = await import(pathToFileURL(join(directory, "validation.mjs")).href);
    const history = await import(pathToFileURL(join(directory, "history.mjs")).href);
    return { ...schema, ...validation, ...history };
  })();
}

async function validatedSnapshot(repository, commit, rules) {
  const snapshot = await readRevision(repository, commit);
  const session = new rules.CatalogValidationSession();
  const diagnostics = [], records = [];
  for (const record of snapshot.records) {
    const result = session.validate(record.path, record.folder, record.data);
    diagnostics.push(...result.diagnostics);
    // Invalid draft content remains isolated, but its assigned identity must
    // still participate in history to detect regressions to draft.
    const data = result.accepted ? rules.productSchema.parse(record.data)
      : { status: "draft", code: record.data?.code, slug: record.data?.slug };
    records.push({ path: record.path, data });
  }
  if (diagnostics.some((d) => d.blocking)) {
    throw new HistoryControlError("snapshot-validation", "Invalid commercial snapshot at " + commit, diagnostics);
  }
  return { ...snapshot, validatedRecords: records, diagnostics };
}

/** Independent pre-publication data gate. Explicit hashes are operator assertions,
 * not proof of PO authorization. B11/B12 must custody the initial approval and
 * complete approved chain, bind the artifact, and enforce this control.
 * Never updates references, stages files, commits, or authorizes a deployment.
 */
export async function checkHistoricalPublication(options) {
  const allowed = ["repository", "candidate", "initialApprovedReference", "approvedReferences", "firstPublicationApprovedCandidate"];
  if (!options || Object.keys(options).some((key) => !allowed.includes(key))) {
    throw new HistoryControlError("options", "Unknown historical control option");
  }
  const { candidate, initialApprovedReference, firstPublicationApprovedCandidate } = options;
  const repository = resolve(options.repository ?? process.cwd());
  const approvedReferences = options.approvedReferences ?? [];
  if (!Array.isArray(approvedReferences)) throw new HistoryControlError("references", "Approved references must be an ordered list");
  if (!initialApprovedReference && !firstPublicationApprovedCandidate) {
    throw new HistoryControlError("reference-required", "An explicit approved initial reference or explicit first-publication approval for this candidate is mandatory");
  }
  if (firstPublicationApprovedCandidate && (initialApprovedReference || approvedReferences.length)) {
    throw new HistoryControlError("approval-mode", "First-publication approval cannot be combined with a historical chain");
  }
  if (firstPublicationApprovedCandidate && firstPublicationApprovedCandidate !== candidate) {
    throw new HistoryControlError("initial-approval-mismatch", "First-publication approval must identify this exact full candidate commit");
  }
  const chain = initialApprovedReference ? [initialApprovedReference, ...approvedReferences] : [];
  if (new Set(chain).size !== chain.length) throw new HistoryControlError("reference-repeat", "Repeated references do not establish an ordered approved chain");
  const rules = await loadRules();
  const current = await validatedSnapshot(repository, candidate, rules);
  const manifest = await verifyCandidateCorrespondence(repository, current);
  const commercialReview = [], draftDiagnostics = [...current.diagnostics];
  let previous;
  for (const commit of chain) {
    const reference = await validatedSnapshot(repository, commit, rules);
    draftDiagnostics.push(...reference.diagnostics);
    if (!previous && !reference.validatedRecords.some((r) => r.data.status !== "draft")) {
      throw new HistoryControlError("initial-reference-empty", "Initial approved reference must contain published/retired commercial identities");
    }
    if (previous) compare(previous, reference);
    previous = reference;
  }
  if (previous) compare(previous, current);
  else if (!current.validatedRecords.some((r) => r.data.status !== "draft")) {
    throw new HistoryControlError("initial-catalog-empty", "First publication must establish actual commercial identities");
  }
  function compare(before, after) {
    const result = rules.compareHistoricalIdentity(before.validatedRecords, after.validatedRecords);
    if (result.errors.length) {
      throw new HistoryControlError("historical-identity", "Identity violations between " + before.commit + " and " + after.commit,
        result.errors.map((d) => ({ ...d, reference: before.commit, candidate: after.commit })));
    }
    commercialReview.push(...result.commercialReview.map((d) => ({ ...d, reference: before.commit, candidate: after.commit })));
  }
  // Recheck after reading the chain, rather than accepting intervening edits.
  await verifyCandidateCorrespondence(repository, current);
  return {
    status: "PASS", mode: previous ? "historical" : "explicit-first-publication",
    candidate, initialApprovedReference: initialApprovedReference ?? null, approvedReferences,
    manifest, commercialReview, draftDiagnostics,
    commercialApprovalVerified: false, releaseAuthorized: false,
    scope: "Committed catalog JSON and current-data correspondence only. PO approval, complete approved-chain custody, media and artifact binding require B11/B12 integration.",
  };
}

export const usage = `Historical catalog data control (local, offline):
node src/lib/catalog/history-control.mjs --candidate <FULL_COMMIT> --initial-approved-reference <FULL_INITIAL_APPROVED_COMMIT> [--approved-reference <FULL_SUCCESSOR_COMMIT> ...]
Explicit first publication, ONLY after PO approval of this exact candidate:
node src/lib/catalog/history-control.mjs --candidate <FULL_COMMIT> --first-publication-approved-candidate <SAME_FULL_COMMIT>
Optional: --repo <LOCAL_REPOSITORY>. Success reports mechanical checks, never PO authorization.
No implicit reference, reference update, redirect exception or deployment is performed.`;

function argumentsToOptions(args) {
  const options = { approvedReferences: [] };
  const mapping = { "--repo": "repository", "--candidate": "candidate", "--initial-approved-reference": "initialApprovedReference", "--first-publication-approved-candidate": "firstPublicationApprovedCandidate" };
  for (let i = 0; i < args.length; i++) {
    const flag = args[i], value = args[++i];
    if (!value || value.startsWith("--")) throw new HistoryControlError("arguments", "Every option requires an explicit value");
    if (flag === "--approved-reference") options.approvedReferences.push(value);
    else if (mapping[flag] && options[mapping[flag]] === undefined) options[mapping[flag]] = value;
    else throw new HistoryControlError("arguments", "Unknown or repeated option: " + flag);
  }
  return options;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (process.argv.length === 3 && process.argv[2] === "--help") console.log(usage);
  else {
    try { console.log(JSON.stringify(await checkHistoricalPublication(argumentsToOptions(process.argv.slice(2))), null, 2)); }
    catch (error) {
      console.error(JSON.stringify({ status: "FAIL", rule: error.rule ?? "control-error", message: error.message, diagnostics: error.diagnostics ?? [] }, null, 2));
      process.exitCode = 1;
    }
  }
}

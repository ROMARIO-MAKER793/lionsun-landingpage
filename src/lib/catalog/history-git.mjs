import { execFileSync } from "node:child_process";
import { lstat, readdir, readFile, realpath } from "node:fs/promises";
import { resolve, relative, isAbsolute, sep } from "node:path";
import { createHash } from "node:crypto";

const base = "src/content/productos";
const recordPattern = /^src\/content\/productos\/([^/]+)\/datos\.json$/;
const fullHash = /^(?:[0-9a-f]{40}|[0-9a-f]{64})$/;
const decode = (bytes) => new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(bytes);
const canonicalText = (bytes) => decode(bytes).replace(/\r\n/g, "\n");

export class HistoryControlError extends Error {
  constructor(rule, message, diagnostics = []) {
    super(message);
    this.name = "HistoryControlError";
    this.rule = rule;
    this.diagnostics = diagnostics;
  }
}

export function gitRead(repository, args) {
  const env = { ...process.env, GIT_NO_REPLACE_OBJECTS: "1", GIT_NO_LAZY_FETCH: "1", GIT_OPTIONAL_LOCKS: "0", GIT_TERMINAL_PROMPT: "0" };
  for (const key of ["GIT_DIR", "GIT_WORK_TREE", "GIT_COMMON_DIR", "GIT_INDEX_FILE", "GIT_OBJECT_DIRECTORY", "GIT_ALTERNATE_OBJECT_DIRECTORIES"]) delete env[key];
  try {
    return execFileSync("git", ["--no-replace-objects", "-C", repository, ...args], {
      env, windowsHide: true, stdio: ["pipe", "pipe", "pipe"], maxBuffer: 32 * 1024 * 1024,
    });
  } catch {
    throw new HistoryControlError("git-read", "Unable to read the requested local Git object or repository");
  }
}

export function verifyCommit(repository, commit) {
  if (typeof commit !== "string" || !fullHash.test(commit)) {
    throw new HistoryControlError("full-commit-required", "Supply an explicit complete commit hash, never a branch, tag or abbreviated reference");
  }
  if (gitRead(repository, ["cat-file", "-t", commit]).toString().trim() !== "commit") {
    throw new HistoryControlError("not-a-commit", "The supplied hash is not a commit object");
  }
  if (gitRead(repository, ["rev-parse", "--verify", commit + "^{commit}"]).toString().trim() !== commit) {
    throw new HistoryControlError("commit-mismatch", "The requested commit identity could not be verified exactly");
  }
}

export async function readRevision(repository, commit) {
  verifyCommit(repository, commit);
  for (const path of ["src", "src/content", base]) {
    const line = gitRead(repository, ["ls-tree", "-z", "--full-tree", commit, "--", path]).toString();
    if (line && !line.startsWith("040000 tree ")) {
      throw new HistoryControlError("source-tree", "Catalog source ancestors must be Git trees");
    }
  }
  const tree = gitRead(repository, ["ls-tree", "-rz", "--full-tree", commit, "--", base]).toString("utf8");
  const records = [];
  for (const line of tree.split("\0").filter(Boolean)) {
    const tab = line.indexOf("\t"), [mode, kind, blob] = line.slice(0, tab).split(" "), path = line.slice(tab + 1);
    if (mode === "160000" || (mode === "120000" && path.split("/").length === 4)) {
      throw new HistoryControlError("source-tree", "Submodules and linked product directories cannot establish a catalog snapshot");
    }
    if (!path.endsWith("/datos.json")) continue;
    const match = recordPattern.exec(path);
    if (!match || kind !== "blob" || !["100644", "100755"].includes(mode)) {
      throw new HistoryControlError("record-layout", "Historical records must be regular <code>/datos.json files");
    }
    const bytes = gitRead(repository, ["cat-file", "blob", blob]);
    let data;
    try { data = JSON.parse(decode(bytes).replace(/^\uFEFF/, "")); }
    catch { throw new HistoryControlError("record-unreadable", "Invalid UTF-8 or JSON at " + path); }
    records.push({ path, folder: match[1], blob, bytes, data });
  }
  records.sort((a, b) => a.path.localeCompare(b.path));
  return { commit, records };
}

/** Require the explicitly supplied candidate to be HEAD and match all current
 * datos.json, including untracked/ignored records. Only Git CRLF normalization
 * is tolerated; data, whitespace and inventory drift otherwise fail.
 */
export async function verifyCandidateCorrespondence(repository, snapshot) {
  const root = await realpath(gitRead(repository, ["rev-parse", "--show-toplevel"]).toString().trim());
  if (gitRead(repository, ["rev-parse", "HEAD"]).toString().trim() !== snapshot.commit) {
    throw new HistoryControlError("candidate-not-head", "Candidate must be the explicit current HEAD; it is never selected automatically");
  }
  const files = new Map();
  async function walk(path, depth) {
    let entries;
    try { entries = await readdir(path, { withFileTypes: true }); }
    catch (error) {
      if (depth === 0 && error && error.code === "ENOENT") return;
      throw new HistoryControlError("working-record-unreadable", "Unable to inspect current catalog sources");
    }
    for (const entry of entries) {
      const file = resolve(path, entry.name), stat = await lstat(file);
      const key = relative(root, file).split(sep).join("/");
      if (stat.isSymbolicLink()) {
        if (depth === 0 || entry.name === "datos.json") throw new HistoryControlError("working-record-link", "Linked product data cannot establish candidate correspondence");
        continue;
      }
      if (stat.isDirectory()) await walk(file, depth + 1);
      else if (entry.name === "datos.json") {
        if (!recordPattern.test(key) || !stat.isFile()) throw new HistoryControlError("record-layout", "Unexpected current datos.json layout");
        files.set(key, await readFile(file));
      }
    }
  }
  const source = resolve(root, base);
  try {
    const actual = await realpath(source), delta = relative(root, actual);
    if (isAbsolute(delta) || delta === ".." || delta.startsWith(".." + sep)) {
      throw new HistoryControlError("working-source-escape", "Current catalog source escapes the repository");
    }
  } catch (error) { if (!error || error.code !== "ENOENT") throw error; }
  await walk(source, 0);
  if (files.size !== snapshot.records.length || snapshot.records.some((r) => !files.has(r.path))) {
    throw new HistoryControlError("candidate-inventory-drift", "Current record inventory does not match the candidate commit");
  }
  for (const record of snapshot.records) {
    try {
      if (canonicalText(files.get(record.path)) !== canonicalText(record.bytes)) {
        throw new Error("different content");
      }
    } catch {
      throw new HistoryControlError("candidate-data-drift", "Current data differs from candidate Git blob: " + record.path);
    }
  }
  return snapshot.records.map((r) => ({
    path: r.path, gitBlob: r.blob, sha256: createHash("sha256").update(r.bytes).digest("hex"),
  }));
}

#!/usr/bin/env node
// Resumable, polite bulk downloader for public reui.io pages and registry items.
//
// CLI:    node fetch.mjs <manifest.json> [--concurrency N] [--delay <ms>] [--force]
// Import: import { fetchManifest } from "./fetch.mjs"
//
// manifest: { baseDir?, items: [{ url, out, type? }] }  (out is relative to baseDir)
// type (optional) checks what came back: md | json | html | text
//
// - existing non-empty files are skipped, so a run can be resumed
// - 429 / 5xx / network errors are retried with backoff; 404 and 401/403 are not
// - the registry route (/r/...) rate-limits: fetch it with --concurrency 1 --delay 1000
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const UA = "Mozilla/5.0 (compatible; reui-skill-builder/0.1)";
const RETRIABLE = new Set([408, 425, 429, 500, 502, 503, 504, 522, 524]);
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function matches(type, contentType, text) {
  if (!type) return true;
  if (type === "md") return /text\/markdown/i.test(contentType);
  if (type === "html") return /text\/html/i.test(contentType);
  if (type === "json") {
    try {
      JSON.parse(text);
      return true;
    } catch {
      return false;
    }
  }
  return true;
}

// The registry route limits requests like a leaking bucket: a burst passes, then only a
// steady rate. Each worker adapts its pause to that - longer after a 429, shorter again
// after a run of successes - so the pace settles just under the limit instead of guessing.
function createPace(delay) {
  return { current: delay, base: delay };
}

async function fetchOne(item, file, { force, pace }) {
  if (!force && fs.existsSync(file) && fs.statSync(file).size > 0) return { status: "skipped" };

  let streak = 0;
  for (let attempt = 0, throttled = 0; ; attempt++) {
    if (pace.current) await sleep(pace.current);
    let res;
    try {
      res = await fetch(item.url, {
        headers: { "user-agent": UA, accept: item.type === "md" ? "text/markdown, */*" : "*/*" },
        redirect: "follow",
        signal: AbortSignal.timeout(45000),
      });
    } catch (err) {
      if (attempt >= 4) return { status: "network-error", detail: String(err.cause?.code || err.message) };
      await sleep(500 * 2 ** attempt + Math.random() * 250);
      continue;
    }
    if (RETRIABLE.has(res.status)) {
      const retryAfter = Number(res.headers.get("retry-after"));
      await res.text();
      streak = 0;
      if (res.status === 429) {
        pace.current = Math.min(Math.max(pace.current * 1.6, 1000), 6000);
        // A 429 is the server asking for a slower pace, not a failed download: keep waiting for it.
        throttled++;
        if (throttled > 12) return { status: "http-429" };
        await sleep(Math.min(Number.isFinite(retryAfter) && retryAfter > 0 ? retryAfter * 1000 : 1000 * 2 ** Math.min(throttled, 5) + Math.random() * 500, 45000));
        continue;
      }
      if (attempt >= 5) return { status: `http-${res.status}` };
      await sleep(500 * 2 ** attempt + Math.random() * 250);
      continue;
    }
    const text = await res.text();
    if (res.status !== 200) return { status: `http-${res.status}` };
    if (!text.trim()) return { status: "empty" };
    if (!matches(item.type, res.headers.get("content-type") || "", text)) return { status: "wrong-type", detail: res.headers.get("content-type") };
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, text);
    if (++streak >= 25) {
      pace.current = Math.max(pace.base, pace.current * 0.9);
      streak = 0;
    }
    return { status: "ok" };
  }
}

/** Downloads every item of the manifest; returns { tally, problems }. */
export async function fetchManifest(manifest, { concurrency = 5, delay = 0, force = false, log = () => {} } = {}) {
  const baseDir = path.resolve(manifest.baseDir || ".");
  const items = manifest.items;
  const pace = createPace(delay);
  const results = new Array(items.length);
  let cursor = 0;
  let finished = 0;

  async function worker() {
    while (cursor < items.length) {
      const index = cursor++;
      results[index] = await fetchOne(items[index], path.resolve(baseDir, items[index].out), { force, pace });
      finished++;
      if (finished % 250 === 0 || finished === items.length) {
        const bad = results.filter((r) => r && r.status !== "ok" && r.status !== "skipped").length;
        log(`${finished}/${items.length} (problems so far: ${bad})`);
      }
    }
  }
  await Promise.all(Array.from({ length: concurrency }, worker));

  const tally = {};
  for (const r of results) tally[r.status] = (tally[r.status] || 0) + 1;
  const problems = items.map((item, i) => ({ url: item.url, out: item.out, ...results[i] })).filter((r) => r.status !== "ok" && r.status !== "skipped");
  return { tally, problems };
}

// ---- CLI ---------------------------------------------------------------------
const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const [manifestPath, ...argv] = process.argv.slice(2);
  if (!manifestPath) {
    console.error("usage: node fetch.mjs <manifest.json> [--concurrency N] [--delay <ms>] [--force]");
    process.exit(1);
  }
  const arg = (name, fallback) => {
    const i = argv.indexOf(name);
    return i === -1 ? fallback : Number(argv[i + 1]);
  };
  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  const started = Date.now();
  const { tally, problems } = await fetchManifest(manifest, {
    concurrency: arg("--concurrency", 5),
    delay: arg("--delay", 0),
    force: argv.includes("--force"),
    log: (line) => console.log(line),
  });
  fs.writeFileSync(`${manifestPath}.report.json`, JSON.stringify({ seconds: Math.round((Date.now() - started) / 1000), tally, problems }, null, 2));
  console.log(JSON.stringify(tally), `in ${Math.round((Date.now() - started) / 1000)}s`);
  for (const key of ["network-error", "http-429", "http-401", "http-403", "wrong-type", "empty", "http-404"]) {
    const hits = problems.filter((p) => p.status === key);
    if (hits.length) console.log(`${key}: ${hits.length} (e.g. ${hits[0].url})`);
  }
  if (tally["network-error"] || tally["http-429"]) process.exitCode = 2;
}

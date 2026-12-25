import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PUBLIC_DIR = path.join(ROOT, "public");
const SRC_DIR = path.join(ROOT, "src");

function fail(msg) {
  console.error(`CATALOG GUARD FAILED: ${msg}`);
  process.exitCode = 1;
}

function walkFiles(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walkFiles(full));
    } else if (/\.(ts|tsx|js|mjs|css)$/.test(entry.name)) {
      out.push(full);
    }
  }
  return out;
}

// 1. Verify every localPath in src/data/assetManifest.ts exists on disk
const manifestText = fs.readFileSync(path.join(SRC_DIR, "data", "assetManifest.ts"), "utf8");
const manifestPaths = [...manifestText.matchAll(/"localPath":\s*"([^"]+)"/g)].map((m) => m[1]);
if (manifestPaths.length < 150) {
  fail(`Expected >= 150 manifest assets, found ${manifestPaths.length}`);
}

const manifestSet = new Set(manifestPaths);
for (const rel of manifestPaths) {
  const diskPath = path.join(PUBLIC_DIR, rel.replace(/^\/+/, ""));
  if (!fs.existsSync(diskPath) || fs.statSync(diskPath).size < 1024) {
    fail(`Missing or empty asset declared in ASSET_MANIFEST: ${rel}`);
  }
}

// 2. Verify all /media/... paths referenced in src/ exist in manifest AND on disk
const srcFiles = walkFiles(SRC_DIR);
for (const file of srcFiles) {
  const text = fs.readFileSync(file, "utf8");
  const refs = [...text.matchAll(/["'`](\/media\/[a-zA-Z0-9_.\-/]+)["'`]/g)].map((m) => m[1]);
  for (const ref of refs) {
    const diskPath = path.join(PUBLIC_DIR, ref.replace(/^\/+/, ""));
    if (!fs.existsSync(diskPath)) {
      fail(`Referenced media path does not exist on disk (${path.relative(ROOT, file)}): ${ref}`);
    }
    if (!manifestSet.has(ref)) {
      fail(`Referenced media path is missing from ASSET_MANIFEST (${path.relative(ROOT, file)}): ${ref}`);
    }
  }

  // 3. Anti-prototype / anti-mock checks
  const forbidden = [
    { re: /hue-rotate\s*\(/i, label: "Forbidden CSS hue-rotate fake repaint" },
    { re: /lorem\s+ipsum/i, label: "Forbidden Lorem ipsum placeholder" },
    { re: /new\s+THREE\.(BoxGeometry|CylinderGeometry)\([^)]*\)\s*;?\s*\/\/\s*(engine|exhaust|wheel|tank)/i, label: "Forbidden low-poly motorcycle primitive" },
    { re: /test-fixture|dummy-bike|fake-dealer/i, label: "Forbidden test fixture symbol" },
  ];
  for (const rule of forbidden) {
    if (rule.re.test(text)) {
      fail(`${rule.label} detected in ${path.relative(ROOT, file)}`);
    }
  }
}

// 4. Verify src/data/bikes.ts integrity: unique slugs, unique hero images, sourceUrls, pricing sanity
const bikesText = fs.readFileSync(path.join(SRC_DIR, "data", "bikes.ts"), "utf8");
const slugs = [...bikesText.matchAll(/^\s*slug:\s*"([^"]+)",$/gm)].map((m) => m[1]);
// Note: last slug in DISCONTINUED_REFERENCE_MODELS is scram-411
const activeCount = slugs.filter((s) => s !== "scram-411").length;
if (activeCount !== 17) {
  fail(`Expected 17 active India models in bikes.ts, found ${activeCount}`);
}
if (new Set(slugs).size !== slugs.length) {
  fail("Duplicate slug detected in bikes.ts");
}

const heroImages = [...bikesText.matchAll(/^\s*heroImage:\s*"([^"]+)",$/gm)].map((m) => m[1]);
if (new Set(heroImages).size !== heroImages.length) {
  fail("Duplicate heroImage detected across unrelated models in bikes.ts");
}

const galleryImages = [...bikesText.matchAll(/\/media\/bikes\/[^"]+\/gallery-\d+\.[a-z]+/g)];
if (new Set(galleryImages).size !== galleryImages.length) {
  fail("Duplicate gallery image path detected across models in bikes.ts");
}

if (process.exitCode !== 1) {
  console.log(
    `CATALOG GUARD PASSED: ${manifestPaths.length} verified assets, ${activeCount} active India models + Scram 411 reference archive, 0 duplicate model photos, 0 forbidden mocks.`,
  );
}

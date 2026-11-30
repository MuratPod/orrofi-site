#!/usr/bin/env node
/**
 * Validate that every frame in frames.json has an on-disk PNG.
 * Does not rewrite assets/screens/index.md or last-run.json.
 * Usage: npm run render:check
 */
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '../..');
const OUT_DIR = join(ROOT, 'assets/screens');
const cfg = JSON.parse(readFileSync(join(__dirname, 'frames.json'), 'utf8'));

const missing = [];
const seen = new Set();
for (const frame of cfg.frames || []) {
  if (!frame.file || seen.has(frame.file)) continue;
  seen.add(frame.file);
  const path = join(OUT_DIR, frame.file);
  if (!existsSync(path)) {
    missing.push({ file: frame.file, screenId: frame.screenId || frame.drawnHtml || '?' });
  }
}

if (missing.length) {
  console.error(`Missing ${missing.length} PNG(s):`);
  for (const m of missing) {
    console.error(`- ${m.file} (${m.screenId})`);
  }
  process.exit(1);
}

console.log(`OK: ${seen.size} frame PNG(s) present in ${OUT_DIR}`);

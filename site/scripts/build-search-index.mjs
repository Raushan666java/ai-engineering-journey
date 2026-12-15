#!/usr/bin/env node
/**
 * Build `search-index.json` in its own process.
 *
 * `@easyops-cn/docusaurus-search-local` builds the index in a postBuild hook,
 * inside the same Node process that just server-rendered 1,485 pages. On this
 * corpus that peak does not fit: the build dies with a native V8 crash
 * (0xC0000409) after the pages are on disk and before the index is written, so
 * the site ships without search and `npm run build` looks like a random
 * failure that only reproduces on low-memory machines.
 *
 * This script redoes exactly that one step, using the plugin's own
 * `scanDocuments` + `buildIndex`, so the output is the same file the plugin
 * would have written. Running it in a fresh process with nothing else loaded
 * keeps the peak well under what the full build needs.
 *
 *   node scripts/build-search-index.mjs
 *
 * Run it after `docusaurus build` when build/search-index.json is missing, then
 * `node scripts/trim-search-index.mjs` as usual.
 */
import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';

const require = createRequire(import.meta.url);
const pkg = '@easyops-cn/docusaurus-search-local/dist/server/server/utils';
const {scanDocuments} = require(`${pkg}/scanDocuments.js`);
const {buildIndex} = require(`${pkg}/buildIndex.js`);

// Must match docusaurus.config.ts: the site is a GitHub project page.
const BASE = process.env.DOCUSAURUS_BASE_URL ?? '/ai-engineering-journey/';
const BUILD = path.resolve('build');

if (!fs.existsSync(path.join(BUILD, 'index.html'))) {
  console.error(`no build at ${BUILD} - run the docusaurus build first`);
  process.exit(1);
}

/**
 * The plugin's own option defaults, as resolved by processPluginOptions().
 * Only `language` and the two stop-word switches reach buildIndex().
 */
const config = {language: ['en'], removeDefaultStopWordFilter: [], removeDefaultStemmer: false};

// processDocInfos() indexes every route except the homepage, the error page and
// the search page itself, and `docsRouteBasePath: '/'` makes them all "docs".
const skipped = new Set(['', '404', 'search']);
const docInfos = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
    } else if (entry.name === 'index.html') {
      const route = path.relative(BUILD, path.dirname(full)).split(path.sep).join('/');
      if (skipped.has(route)) continue;
      docInfos.push({
        filePath: full,
        url: `${BASE}${route ? `${route}/` : ''}`,
        type: 'docs',
      });
    }
  }
}

console.time('scan');
walk(BUILD);
docInfos.sort((a, b) => (a.url < b.url ? -1 : a.url > b.url ? 1 : 0));
const allDocuments = await scanDocuments(docInfos, config);
console.timeEnd('scan');
console.log(`  ${docInfos.length} pages`);

console.time('index');
// Only the groups the site actually ships. `trim-search-index.mjs` throws away
// Keywords and Content after the fact, but Content is every word of 9.5 million
// (~262 MB of lunr postings) and building it is what needs the memory this
// script exists to avoid spending. Group 0 must stay the page-title set: the
// search worker resolves every result's parent page through index 0.
const KEPT_TYPES = 3;
const searchIndex = buildIndex(allDocuments.slice(0, KEPT_TYPES), config);
console.timeEnd('index');
console.log(
  `  title ${searchIndex[0].documents.length} | heading ${searchIndex[1].documents.length}` +
    ` | description ${searchIndex[2].documents.length}`,
);

const out = path.join(BUILD, 'search-index.json');
fs.writeFileSync(out, JSON.stringify(searchIndex), 'utf8');
console.log(`  wrote ${out} (${(fs.statSync(out).size / 1024 / 1024).toFixed(1)} MB)`);

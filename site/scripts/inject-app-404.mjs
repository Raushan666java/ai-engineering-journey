/**
 * Teach the site's 404 page about the study reader.
 *
 * GitHub Pages serves exactly one fallback for a missing path: the root
 * `404.html`. The reader is a single-page app exported by Expo Router, so a
 * refresh on `/app/chapter/xyz` asks Pages for a file that does not exist and
 * lands on the docs 404 - a dead end for a link the reader may have bookmarked
 * or shared.
 *
 * The fix is deliberately small: if the missing path is under the app, send the
 * browser to the app root with the intended route in the query, where
 * `app/_layout.tsx` hands it back to the router. Everything else on the site
 * keeps Docusaurus's own 404, because this only rewrites the head of that page
 * rather than replacing it.
 *
 *   node scripts/inject-app-404.mjs            # patches build/404.html
 *   node scripts/inject-app-404.mjs path.html  # patches any 404 page
 *
 * Idempotent: the marker keeps a second run from stacking copies.
 */
import fs from 'node:fs';

const APP_PATH = process.env.APP_PATH ?? '/ai-engineering-journey/app/';
const MARKER = 'data-app-route-restore';

const SNIPPET = `<script ${MARKER}="1">
(function () {
  var base = ${JSON.stringify(APP_PATH)};
  var here = location.pathname + location.search + location.hash;
  if (here.indexOf(base) !== 0) return;
  var route = location.pathname.slice(base.length - 1) + location.search + location.hash;
  location.replace(base + '?route=' + encodeURIComponent(route));
})();
</script>
`;

const file = process.argv[2] ?? 'build/404.html';
if (!fs.existsSync(file)) {
  console.error(`no 404 page at ${file} - build the site first`);
  process.exit(1);
}

const html = fs.readFileSync(file, 'utf8');
if (html.includes(MARKER)) {
  console.log('already patched: ' + file);
  process.exit(0);
}

const head = html.indexOf('</head>');
if (head < 0) {
  console.error('no </head> in ' + file);
  process.exit(1);
}

fs.writeFileSync(file, html.slice(0, head) + SNIPPET + html.slice(head), 'utf8');
console.log('patched ' + file + ' (' + SNIPPET.trim().split('\n')[0] + ')');

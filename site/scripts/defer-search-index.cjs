/**
 * Defer the search index to its own process.
 *
 * `@easyops-cn/docusaurus-search-local` builds `search-index.json` in a
 * postBuild hook that runs inside the same Node process that just server
 * rendered ~1,485 pages. Its Content group is every word of a 9.5 million word
 * corpus, and the site throws that group away anyway (see
 * scripts/trim-search-index.mjs), so the build pays ~3 GB of heap for a file it
 * never ships and dies with a native V8 crash (0xC0000409) on a machine with
 * less than about 6 GB free.
 *
 * Preloading this file replaces that hook with a no-op. scripts/build-search-index.mjs
 * then writes the index in a fresh process, building only the three groups the
 * site keeps.
 *
 *   node --require ./scripts/defer-search-index.cjs \
 *        ./node_modules/@docusaurus/core/bin/docusaurus.mjs build
 */
const target = require.resolve(
  '@easyops-cn/docusaurus-search-local/dist/server/server/utils/postBuildFactory.js',
);

const mod = require(target);

if (!mod.__deferredToOwnProcess) {
  mod.postBuildFactory = () => async () => {};
  // Other plugin modules share this object, so a second preload must not wrap
  // the already-stubbed factory again.
  Object.defineProperty(mod, '__deferredToOwnProcess', {value: true});
}

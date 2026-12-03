"use strict";
(self["webpackChunksite"] = self["webpackChunksite"] || []).push([["15067"], {
25724(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  metadata: () => (/* reexport */ site_docs_courses_cyber_security_visual_notes_md_1f1_namespaceObject),
  "default": () => (/* binding */ MDXContent),
  frontMatter: () => (/* binding */ frontMatter),
  contentTitle: () => (/* binding */ contentTitle),
  toc: () => (/* binding */ toc),
  assets: () => (/* binding */ assets)
});

;// CONCATENATED MODULE: ./.docusaurus/docusaurus-plugin-content-docs/default/site-docs-courses-cyber-security-visual-notes-md-1f1.json
var site_docs_courses_cyber_security_visual_notes_md_1f1_namespaceObject = JSON.parse('{"id":"courses/cyber-security/visual-notes","title":"Visual Notes - Cyber Security","description":"Visual notes - Cyber Security. One diagram, the full picture: glance at it before the first chapter and again before the exam or interview.","source":"@site/docs/courses/cyber-security/visual-notes.md","sourceDirName":"courses/cyber-security","slug":"/cyber-security/visual-notes","permalink":"/ai-engineering-journey/cyber-security/visual-notes","draft":false,"unlisted":false,"editUrl":"https://github.com/Raushan666java/ai-engineering-journey/tree/main/site/docs/docs/courses/cyber-security/visual-notes.md","tags":[],"version":"current","lastUpdatedAt":1796214614000,"sidebarPosition":0,"frontMatter":{"id":"visual-notes","slug":"/cyber-security/visual-notes","title":"Visual Notes - Cyber Security","sidebar_label":"Visual Notes","sidebar_position":0,"description":"Visual notes - Cyber Security. One diagram, the full picture: glance at it before the first chapter and again before the exam or interview."},"sidebar":"course-cyber-security","next":{"title":"Chapter 1: Security Fundamentals","permalink":"/ai-engineering-journey/cyber-security/01-fundamentals"}}')
// EXTERNAL MODULE: ./node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(74848);
// EXTERNAL MODULE: ./node_modules/@mdx-js/react/lib/index.js
var lib = __webpack_require__(28453);
;// CONCATENATED MODULE: ./docs/courses/cyber-security/visual-notes.md


const frontMatter = {
	id: 'visual-notes',
	slug: '/cyber-security/visual-notes',
	title: 'Visual Notes - Cyber Security',
	sidebar_label: 'Visual Notes',
	sidebar_position: 0,
	description: 'Visual notes - Cyber Security. One diagram, the full picture: glance at it before the first chapter and again before the exam or interview.'
};
const contentTitle = 'Visual Notes - Cyber Security';

const assets = {

};



const toc = [{
  "value": "What the diagram shows",
  "id": "what-the-diagram-shows",
  "level": 2
}, {
  "value": "How to use it",
  "id": "how-to-use-it",
  "level": 2
}];
function _createMdxContent(props) {
  const _components = {
    blockquote: "blockquote",
    h1: "h1",
    h2: "h2",
    header: "header",
    img: "img",
    li: "li",
    ol: "ol",
    p: "p",
    ...(0,lib/* .useMDXComponents */.R)(),
    ...props.components
  };
  return (0,jsx_runtime.jsxs)(jsx_runtime.Fragment, {
    children: [(0,jsx_runtime.jsx)(_components.header, {
      children: (0,jsx_runtime.jsx)(_components.h1, {
        id: "visual-notes---cyber-security",
        children: "Visual Notes - Cyber Security"
      })
    }), "\n", (0,jsx_runtime.jsxs)(_components.blockquote, {
      children: ["\n", (0,jsx_runtime.jsx)(_components.p, {
        children: "One diagram, the whole course. Read it before chapter one, then again the week before the paper or interview."
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: (0,jsx_runtime.jsx)(_components.img, {
        alt: "Five defence layers from perimeter through network, host and application to identity",
        src: (__webpack_require__(30875)/* ["default"] */.A) + "",
        width: "1000",
        height: "600"
      })
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "what-the-diagram-shows",
      children: "What the diagram shows"
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "A breach is a chain, not a single mistake, and the five layers are the places the chain can be cut. The perimeter absorbs noise, the network limits how far a foothold travels, the host limits what a compromised process can do, the application decides whether the input was trusted, and identity decides whether the stolen credential was worth stealing. Identity is focal because almost every modern breach ends there: phishing, token theft, over-privileged service accounts, and missing MFA."
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "how-to-use-it",
      children: "How to use it"
    }), "\n", (0,jsx_runtime.jsxs)(_components.ol, {
      children: ["\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Look at the diagram for sixty seconds and say the shape out loud before you read anything."
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Read the course chapters, then come back and point at the part each chapter just explained."
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "In the last week, cover the labels with a sheet of paper and redraw the shape from memory. If you cannot, that is the chapter to reread."
      }), "\n"]
    })]
  });
}
function MDXContent(props = {}) {
  const {wrapper: MDXLayout} = {
    ...(0,lib/* .useMDXComponents */.R)(),
    ...props.components
  };
  return MDXLayout ? (0,jsx_runtime.jsx)(MDXLayout, {
    ...props,
    children: (0,jsx_runtime.jsx)(_createMdxContent, {
      ...props
    })
  }) : _createMdxContent(props);
}



},
30875(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.d(__webpack_exports__, {
  A: () => (__rspack_default_export)
});
/* export default */ const __rspack_default_export = ("data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTAwMCA2MDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgcm9sZT0iaW1nIiBhcmlhLWxhYmVsbGVkYnk9ImN5YmVyLXNlY3VyaXR5LWxheWVycy10aXRsZSBjeWJlci1zZWN1cml0eS1sYXllcnMtZGVzYyI+CiAgICAgIDx0aXRsZSBpZD0iY3liZXItc2VjdXJpdHktbGF5ZXJzLXRpdGxlIj5GaXZlIGxheWVycyBhbiBhdHRhY2tlciBoYXMgdG8gY3Jvc3M8L3RpdGxlPgogICAgICA8ZGVzYyBpZD0iY3liZXItc2VjdXJpdHktbGF5ZXJzLWRlc2MiPkZpdmUgZGVmZW5jZSBsYXllcnM6IHBlcmltZXRlciwgbmV0d29yaywgaG9zdCwgYXBwbGljYXRpb24sIGFuZCBpZGVudGl0eSwgd2l0aCBpZGVudGl0eSBtYXJrZWQgYXMgZm9jYWwuPC9kZXNjPgogICAgICA8ZGVmcz4KICAgICAgICA8bWFya2VyIGlkPSJjeWJlci1zZWN1cml0eS1sYXllcnMtYXJyb3ciIG1hcmtlcldpZHRoPSI4IiBtYXJrZXJIZWlnaHQ9IjYiIHJlZlg9IjciIHJlZlk9IjMiIG9yaWVudD0iYXV0byI+PHBvbHlnb24gcG9pbnRzPSIwIDAsIDggMywgMCA2IiBmaWxsPSIjNGY1ZDc1Ii8+PC9tYXJrZXI+CiAgICAgICAgPG1hcmtlciBpZD0iY3liZXItc2VjdXJpdHktbGF5ZXJzLWFycm93LWFjY2VudCIgbWFya2VyV2lkdGg9IjgiIG1hcmtlckhlaWdodD0iNiIgcmVmWD0iNyIgcmVmWT0iMyIgb3JpZW50PSJhdXRvIj48cG9seWdvbiBwb2ludHM9IjAgMCwgOCAzLCAwIDYiIGZpbGw9IiMyZTg1NTUiLz48L21hcmtlcj4KICAgICAgICA8bWFya2VyIGlkPSJjeWJlci1zZWN1cml0eS1sYXllcnMtYXJyb3ctbGluayIgbWFya2VyV2lkdGg9IjgiIG1hcmtlckhlaWdodD0iNiIgcmVmWD0iNyIgcmVmWT0iMyIgb3JpZW50PSJhdXRvIj48cG9seWdvbiBwb2ludHM9IjAgMCwgOCAzLCAwIDYiIGZpbGw9IiMyZTVhYTgiLz48L21hcmtlcj4KICAgICAgPC9kZWZzPgoKICAgICAgPHJlY3Qgd2lkdGg9IjEwMDAiIGhlaWdodD0iNjAwIiBmaWxsPSIjZmZmZmZmIi8+CgogICAgICA8cmVjdCB4PSIxMjAiIHk9IjcyIiB3aWR0aD0iODQwIiBoZWlnaHQ9IjY0IiBmaWxsPSJyZ2JhKDQ2LDEzMyw4NSwwLjA4KSIvPgogICAgICA8cmVjdCB4PSIxMjAiIHk9IjcyIiB3aWR0aD0iODQwIiBoZWlnaHQ9IjY0IiBmaWxsPSJub25lIiBzdHJva2U9IiMyZTg1NTUiIHN0cm9rZS13aWR0aD0iMSIvPgogICAgICA8bGluZSB4MT0iMTIwIiB5MT0iNzIiIHgyPSI5NjAiIHkyPSI3MiIgc3Ryb2tlPSJyZ2JhKDI2LDI3LDM1LDAuMTIpIiBzdHJva2Utd2lkdGg9IjEiLz4KICAgICAgPHRleHQgeD0iMTQwIiB5PSIxMDgiIGZpbGw9IiMyZTg1NTUiIGZvbnQtc2l6ZT0iOCIgZm9udC13ZWlnaHQ9IjYwMCIgZm9udC1mYW1pbHk9IidHZWlzdCBNb25vJywgdWktbW9ub3NwYWNlLCBtb25vc3BhY2UiIGxldHRlci1zcGFjaW5nPSIwLjE0ZW0iPkw1PC90ZXh0PgogICAgICA8dGV4dCB4PSIyMDQiIHk9IjEwOSIgZmlsbD0iIzFhMWIyMyIgZm9udC1zaXplPSIxNiIgZm9udC13ZWlnaHQ9IjYwMCIgZm9udC1mYW1pbHk9IidHZWlzdCcsIHN5c3RlbS11aSwgLWFwcGxlLXN5c3RlbSwgJ1NlZ29lIFVJJywgUm9ib3RvLCBzYW5zLXNlcmlmIj5JZGVudGl0eTwvdGV4dD4KICAgICAgPHRleHQgeD0iOTQwIiB5PSIxMDgiIGZpbGw9IiMyZTg1NTUiIGZvbnQtc2l6ZT0iOCIgZm9udC1mYW1pbHk9IidHZWlzdCBNb25vJywgdWktbW9ub3NwYWNlLCBtb25vc3BhY2UiIHRleHQtYW5jaG9yPSJlbmQiIGxldHRlci1zcGFjaW5nPSIwLjA4ZW0iPndobyB5b3UgYXJlLCB3aGF0IHlvdSBtYXkgZG88L3RleHQ+CiAgICAgIDxyZWN0IHg9IjEyMCIgeT0iMTM2IiB3aWR0aD0iODQwIiBoZWlnaHQ9IjY0IiBmaWxsPSIjZmZmZmZmIi8+CiAgICAgIDxsaW5lIHgxPSIxMjAiIHkxPSIxMzYiIHgyPSI5NjAiIHkyPSIxMzYiIHN0cm9rZT0icmdiYSgyNiwyNywzNSwwLjEyKSIgc3Ryb2tlLXdpZHRoPSIxIi8+CiAgICAgIDx0ZXh0IHg9IjE0MCIgeT0iMTcyIiBmaWxsPSIjN2E4Mzk5IiBmb250LXNpemU9IjgiIGZvbnQtd2VpZ2h0PSI2MDAiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiBsZXR0ZXItc3BhY2luZz0iMC4xNGVtIj5MNDwvdGV4dD4KICAgICAgPHRleHQgeD0iMjA0IiB5PSIxNzMiIGZpbGw9IiMxYTFiMjMiIGZvbnQtc2l6ZT0iMTYiIGZvbnQtd2VpZ2h0PSI2MDAiIGZvbnQtZmFtaWx5PSInR2Vpc3QnLCBzeXN0ZW0tdWksIC1hcHBsZS1zeXN0ZW0sICdTZWdvZSBVSScsIFJvYm90bywgc2Fucy1zZXJpZiI+QXBwbGljYXRpb248L3RleHQ+CiAgICAgIDx0ZXh0IHg9Ijk0MCIgeT0iMTcyIiBmaWxsPSIjNGY1ZDc1IiBmb250LXNpemU9IjgiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiB0ZXh0LWFuY2hvcj0iZW5kIiBsZXR0ZXItc3BhY2luZz0iMC4wOGVtIj5pbnB1dCB2YWxpZGF0aW9uLCBhdXRoeiwgc2Vzc2lvbnM8L3RleHQ+CiAgICAgIDxyZWN0IHg9IjEyMCIgeT0iMjAwIiB3aWR0aD0iODQwIiBoZWlnaHQ9IjY0IiBmaWxsPSIjZjVmNmY4Ii8+CiAgICAgIDxsaW5lIHgxPSIxMjAiIHkxPSIyMDAiIHgyPSI5NjAiIHkyPSIyMDAiIHN0cm9rZT0icmdiYSgyNiwyNywzNSwwLjEyKSIgc3Ryb2tlLXdpZHRoPSIxIi8+CiAgICAgIDx0ZXh0IHg9IjE0MCIgeT0iMjM2IiBmaWxsPSIjN2E4Mzk5IiBmb250LXNpemU9IjgiIGZvbnQtd2VpZ2h0PSI2MDAiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiBsZXR0ZXItc3BhY2luZz0iMC4xNGVtIj5MMzwvdGV4dD4KICAgICAgPHRleHQgeD0iMjA0IiB5PSIyMzciIGZpbGw9IiMxYTFiMjMiIGZvbnQtc2l6ZT0iMTYiIGZvbnQtd2VpZ2h0PSI2MDAiIGZvbnQtZmFtaWx5PSInR2Vpc3QnLCBzeXN0ZW0tdWksIC1hcHBsZS1zeXN0ZW0sICdTZWdvZSBVSScsIFJvYm90bywgc2Fucy1zZXJpZiI+SG9zdDwvdGV4dD4KICAgICAgPHRleHQgeD0iOTQwIiB5PSIyMzYiIGZpbGw9IiM0ZjVkNzUiIGZvbnQtc2l6ZT0iOCIgZm9udC1mYW1pbHk9IidHZWlzdCBNb25vJywgdWktbW9ub3NwYWNlLCBtb25vc3BhY2UiIHRleHQtYW5jaG9yPSJlbmQiIGxldHRlci1zcGFjaW5nPSIwLjA4ZW0iPnBhdGNoaW5nLCBoYXJkZW5pbmcsIGxlYXN0IHByaXZpbGVnZTwvdGV4dD4KICAgICAgPHJlY3QgeD0iMTIwIiB5PSIyNjQiIHdpZHRoPSI4NDAiIGhlaWdodD0iNjQiIGZpbGw9IiNmZmZmZmYiLz4KICAgICAgPGxpbmUgeDE9IjEyMCIgeTE9IjI2NCIgeDI9Ijk2MCIgeTI9IjI2NCIgc3Ryb2tlPSJyZ2JhKDI2LDI3LDM1LDAuMTIpIiBzdHJva2Utd2lkdGg9IjEiLz4KICAgICAgPHRleHQgeD0iMTQwIiB5PSIzMDAiIGZpbGw9IiM3YTgzOTkiIGZvbnQtc2l6ZT0iOCIgZm9udC13ZWlnaHQ9IjYwMCIgZm9udC1mYW1pbHk9IidHZWlzdCBNb25vJywgdWktbW9ub3NwYWNlLCBtb25vc3BhY2UiIGxldHRlci1zcGFjaW5nPSIwLjE0ZW0iPkwyPC90ZXh0PgogICAgICA8dGV4dCB4PSIyMDQiIHk9IjMwMSIgZmlsbD0iIzFhMWIyMyIgZm9udC1zaXplPSIxNiIgZm9udC13ZWlnaHQ9IjYwMCIgZm9udC1mYW1pbHk9IidHZWlzdCcsIHN5c3RlbS11aSwgLWFwcGxlLXN5c3RlbSwgJ1NlZ29lIFVJJywgUm9ib3RvLCBzYW5zLXNlcmlmIj5OZXR3b3JrPC90ZXh0PgogICAgICA8dGV4dCB4PSI5NDAiIHk9IjMwMCIgZmlsbD0iIzRmNWQ3NSIgZm9udC1zaXplPSI4IiBmb250LWZhbWlseT0iJ0dlaXN0IE1vbm8nLCB1aS1tb25vc3BhY2UsIG1vbm9zcGFjZSIgdGV4dC1hbmNob3I9ImVuZCIgbGV0dGVyLXNwYWNpbmc9IjAuMDhlbSI+c2VnbWVudGF0aW9uLCBUTFMsIGZpcmV3YWxsczwvdGV4dD4KICAgICAgPHJlY3QgeD0iMTIwIiB5PSIzMjgiIHdpZHRoPSI4NDAiIGhlaWdodD0iNjQiIGZpbGw9IiNmNWY2ZjgiLz4KICAgICAgPGxpbmUgeDE9IjEyMCIgeTE9IjMyOCIgeDI9Ijk2MCIgeTI9IjMyOCIgc3Ryb2tlPSJyZ2JhKDI2LDI3LDM1LDAuMTIpIiBzdHJva2Utd2lkdGg9IjEiLz4KICAgICAgPHRleHQgeD0iMTQwIiB5PSIzNjQiIGZpbGw9IiM3YTgzOTkiIGZvbnQtc2l6ZT0iOCIgZm9udC13ZWlnaHQ9IjYwMCIgZm9udC1mYW1pbHk9IidHZWlzdCBNb25vJywgdWktbW9ub3NwYWNlLCBtb25vc3BhY2UiIGxldHRlci1zcGFjaW5nPSIwLjE0ZW0iPkwxPC90ZXh0PgogICAgICA8dGV4dCB4PSIyMDQiIHk9IjM2NSIgZmlsbD0iIzFhMWIyMyIgZm9udC1zaXplPSIxNiIgZm9udC13ZWlnaHQ9IjYwMCIgZm9udC1mYW1pbHk9IidHZWlzdCcsIHN5c3RlbS11aSwgLWFwcGxlLXN5c3RlbSwgJ1NlZ29lIFVJJywgUm9ib3RvLCBzYW5zLXNlcmlmIj5QZXJpbWV0ZXI8L3RleHQ+CiAgICAgIDx0ZXh0IHg9Ijk0MCIgeT0iMzY0IiBmaWxsPSIjNGY1ZDc1IiBmb250LXNpemU9IjgiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiB0ZXh0LWFuY2hvcj0iZW5kIiBsZXR0ZXItc3BhY2luZz0iMC4wOGVtIj5XQUYsIEREb1MsIEROUywgZW1haWw8L3RleHQ+CiAgICAgIDxsaW5lIHgxPSIxMjAiIHkxPSIzOTIiIHgyPSI5NjAiIHkyPSIzOTIiIHN0cm9rZT0icmdiYSgyNiwyNywzNSwwLjEyKSIgc3Ryb2tlLXdpZHRoPSIxIi8+CgogICAgICA8bGluZSB4MT0iODAiIHkxPSI1MjgiIHgyPSI5MjAiIHkyPSI1MjgiIHN0cm9rZT0icmdiYSgyNiwyNywzNSwwLjA4KSIgc3Ryb2tlLXdpZHRoPSIxIi8+CiAgICAgIDx0ZXh0IHg9IjgwIiB5PSI1NTYiIGZpbGw9IiM3YTgzOTkiIGZvbnQtc2l6ZT0iOCIgZm9udC1mYW1pbHk9IidHZWlzdCBNb25vJywgdWktbW9ub3NwYWNlLCBtb25vc3BhY2UiIGxldHRlci1zcGFjaW5nPSIwLjE0ZW0iPkxFR0VORDwvdGV4dD4KICAgICAgPHJlY3QgeD0iMTU2IiB5PSI1NDYiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxMiIgcng9IjIiIGZpbGw9InJnYmEoNDYsMTMzLDg1LDAuMDgpIiBzdHJva2U9IiMyZTg1NTUiIHN0cm9rZS13aWR0aD0iMSIvPgogICAgICA8dGV4dCB4PSIxODAiIHk9IjU1NSIgZmlsbD0iIzRmNWQ3NSIgZm9udC1zaXplPSI4IiBmb250LWZhbWlseT0iJ0dlaXN0IE1vbm8nLCB1aS1tb25vc3BhY2UsIG1vbm9zcGFjZSIgbGV0dGVyLXNwYWNpbmc9IjAuMDZlbSI+VEhFIExBWUVSIFRIQVQgRkFJTFMgTEFTVDwvdGV4dD4KICAgICAgPHJlY3QgeD0iMzM2IiB5PSI1NDYiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxMiIgcng9IjIiIGZpbGw9IiNmZmZmZmYiIHN0cm9rZT0iIzFhMWIyMyIgc3Ryb2tlLXdpZHRoPSIxIi8+CiAgICAgIDx0ZXh0IHg9IjM2MCIgeT0iNTU1IiBmaWxsPSIjNGY1ZDc1IiBmb250LXNpemU9IjgiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiBsZXR0ZXItc3BhY2luZz0iMC4wNmVtIj5ERUZFTkNFIExBWUVSPC90ZXh0PgogICAgPC9zdmc+");

},
28453(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.d(__webpack_exports__, {
  R: () => (useMDXComponents),
  x: () => (MDXProvider)
});
/* import */ var react__rspack_import_0 = __webpack_require__(96540);
/**
 * @import {MDXComponents} from 'mdx/types.js'
 * @import {Component, ReactElement, ReactNode} from 'react'
 */

/**
 * @callback MergeComponents
 *   Custom merge function.
 * @param {Readonly<MDXComponents>} currentComponents
 *   Current components from the context.
 * @returns {MDXComponents}
 *   Additional components.
 *
 * @typedef Props
 *   Configuration for `MDXProvider`.
 * @property {ReactNode | null | undefined} [children]
 *   Children (optional).
 * @property {Readonly<MDXComponents> | MergeComponents | null | undefined} [components]
 *   Additional components to use or a function that creates them (optional).
 * @property {boolean | null | undefined} [disableParentContext=false]
 *   Turn off outer component context (default: `false`).
 */



/** @type {Readonly<MDXComponents>} */
const emptyComponents = {}

const MDXContext = react__rspack_import_0.createContext(emptyComponents)

/**
 * Get current components from the MDX Context.
 *
 * @param {Readonly<MDXComponents> | MergeComponents | null | undefined} [components]
 *   Additional components to use or a function that creates them (optional).
 * @returns {MDXComponents}
 *   Current components.
 */
function useMDXComponents(components) {
  const contextComponents = react__rspack_import_0.useContext(MDXContext)

  // Memoize to avoid unnecessary top-level context changes
  return react__rspack_import_0.useMemo(
    function () {
      // Custom merge via a function prop
      if (typeof components === 'function') {
        return components(contextComponents)
      }

      return {...contextComponents, ...components}
    },
    [contextComponents, components]
  )
}

/**
 * Provider for MDX context.
 *
 * @param {Readonly<Props>} properties
 *   Properties.
 * @returns {ReactElement}
 *   Element.
 * @satisfies {Component}
 */
function MDXProvider(properties) {
  /** @type {Readonly<MDXComponents>} */
  let allComponents

  if (properties.disableParentContext) {
    allComponents =
      typeof properties.components === 'function'
        ? properties.components(emptyComponents)
        : properties.components || emptyComponents
  } else {
    allComponents = useMDXComponents(properties.components)
  }

  return react__rspack_import_0.createElement(
    MDXContext.Provider,
    {value: allComponents},
    properties.children
  )
}


},

}]);
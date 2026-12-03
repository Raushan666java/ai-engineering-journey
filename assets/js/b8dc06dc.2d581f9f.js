"use strict";
(self["webpackChunksite"] = self["webpackChunksite"] || []).push([["38200"], {
16384(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  metadata: () => (/* reexport */ site_docs_courses_information_security_visual_notes_md_b8d_namespaceObject),
  "default": () => (/* binding */ MDXContent),
  frontMatter: () => (/* binding */ frontMatter),
  contentTitle: () => (/* binding */ contentTitle),
  toc: () => (/* binding */ toc),
  assets: () => (/* binding */ assets)
});

;// CONCATENATED MODULE: ./.docusaurus/docusaurus-plugin-content-docs/default/site-docs-courses-information-security-visual-notes-md-b8d.json
var site_docs_courses_information_security_visual_notes_md_b8d_namespaceObject = JSON.parse('{"id":"courses/information-security/visual-notes","title":"Visual Notes - Information Security","description":"Visual notes - Information Security. One diagram, the full picture: glance at it before the first chapter and again before the exam or interview.","source":"@site/docs/courses/information-security/visual-notes.md","sourceDirName":"courses/information-security","slug":"/information-security/visual-notes","permalink":"/ai-engineering-journey/information-security/visual-notes","draft":false,"unlisted":false,"editUrl":"https://github.com/Raushan666java/ai-engineering-journey/tree/main/site/docs/docs/courses/information-security/visual-notes.md","tags":[],"version":"current","lastUpdatedAt":1796214614000,"sidebarPosition":0,"frontMatter":{"id":"visual-notes","slug":"/information-security/visual-notes","title":"Visual Notes - Information Security","sidebar_label":"Visual Notes","sidebar_position":0,"description":"Visual notes - Information Security. One diagram, the full picture: glance at it before the first chapter and again before the exam or interview."},"sidebar":"course-information-security","next":{"title":"Chapter 1: Cryptography Fundamentals","permalink":"/ai-engineering-journey/information-security/01-cryptography-fundamentals"}}')
// EXTERNAL MODULE: ./node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(74848);
// EXTERNAL MODULE: ./node_modules/@mdx-js/react/lib/index.js
var lib = __webpack_require__(28453);
;// CONCATENATED MODULE: ./docs/courses/information-security/visual-notes.md


const frontMatter = {
	id: 'visual-notes',
	slug: '/information-security/visual-notes',
	title: 'Visual Notes - Information Security',
	sidebar_label: 'Visual Notes',
	sidebar_position: 0,
	description: 'Visual notes - Information Security. One diagram, the full picture: glance at it before the first chapter and again before the exam or interview.'
};
const contentTitle = 'Visual Notes - Information Security';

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
        id: "visual-notes---information-security",
        children: "Visual Notes - Information Security"
      })
    }), "\n", (0,jsx_runtime.jsxs)(_components.blockquote, {
      children: ["\n", (0,jsx_runtime.jsx)(_components.p, {
        children: "One diagram, the whole course. Read it before chapter one, then again the week before the paper or interview."
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: (0,jsx_runtime.jsx)(_components.img, {
        alt: "Five stages of a protected message: plaintext, encryption, ciphertext, channel, decryption",
        src: (__webpack_require__(19877)/* ["default"] */.A) + "",
        width: "1000",
        height: "600"
      })
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "what-the-diagram-shows",
      children: "What the diagram shows"
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "Every security control in the course is a variation on this one path. Plaintext goes into a cipher with a key, the output is indistinguishable from random, the channel is assumed hostile, and the receiver reverses the operation with the same key or its pair. Symmetric and asymmetric ciphers differ only in which keys exist, hashing drops the reverse step, and PKI is the problem of trusting the key you were given. Encryption is focal because confidentiality, integrity, signatures, and banking security are all arguments about that one box."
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
19877(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.d(__webpack_exports__, {
  A: () => (__rspack_default_export)
});
/* export default */ const __rspack_default_export = ("data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTAwMCA2MDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgcm9sZT0iaW1nIiBhcmlhLWxhYmVsbGVkYnk9ImluZm9ybWF0aW9uLXNlY3VyaXR5LWNyeXB0by1wYXRoLXRpdGxlIGluZm9ybWF0aW9uLXNlY3VyaXR5LWNyeXB0by1wYXRoLWRlc2MiPgogICAgICA8dGl0bGUgaWQ9ImluZm9ybWF0aW9uLXNlY3VyaXR5LWNyeXB0by1wYXRoLXRpdGxlIj5XaGF0IGhhcHBlbnMgdG8gYSBtZXNzYWdlPC90aXRsZT4KICAgICAgPGRlc2MgaWQ9ImluZm9ybWF0aW9uLXNlY3VyaXR5LWNyeXB0by1wYXRoLWRlc2MiPkZpdmUgc3RhZ2VzOiBwbGFpbnRleHQsIGVuY3J5cHRpb24gd2l0aCBhIGtleSwgY2lwaGVydGV4dCwgdGhlIGNoYW5uZWwsIGFuZCBkZWNyeXB0aW9uIGF0IHRoZSByZWNlaXZlci48L2Rlc2M+CiAgICAgIDxkZWZzPgogICAgICAgIDxtYXJrZXIgaWQ9ImluZm9ybWF0aW9uLXNlY3VyaXR5LWNyeXB0by1wYXRoLWFycm93IiBtYXJrZXJXaWR0aD0iOCIgbWFya2VySGVpZ2h0PSI2IiByZWZYPSI3IiByZWZZPSIzIiBvcmllbnQ9ImF1dG8iPjxwb2x5Z29uIHBvaW50cz0iMCAwLCA4IDMsIDAgNiIgZmlsbD0iIzRmNWQ3NSIvPjwvbWFya2VyPgogICAgICAgIDxtYXJrZXIgaWQ9ImluZm9ybWF0aW9uLXNlY3VyaXR5LWNyeXB0by1wYXRoLWFycm93LWFjY2VudCIgbWFya2VyV2lkdGg9IjgiIG1hcmtlckhlaWdodD0iNiIgcmVmWD0iNyIgcmVmWT0iMyIgb3JpZW50PSJhdXRvIj48cG9seWdvbiBwb2ludHM9IjAgMCwgOCAzLCAwIDYiIGZpbGw9IiMyZTg1NTUiLz48L21hcmtlcj4KICAgICAgICA8bWFya2VyIGlkPSJpbmZvcm1hdGlvbi1zZWN1cml0eS1jcnlwdG8tcGF0aC1hcnJvdy1saW5rIiBtYXJrZXJXaWR0aD0iOCIgbWFya2VySGVpZ2h0PSI2IiByZWZYPSI3IiByZWZZPSIzIiBvcmllbnQ9ImF1dG8iPjxwb2x5Z29uIHBvaW50cz0iMCAwLCA4IDMsIDAgNiIgZmlsbD0iIzJlNWFhOCIvPjwvbWFya2VyPgogICAgICA8L2RlZnM+CgogICAgICA8cmVjdCB3aWR0aD0iMTAwMCIgaGVpZ2h0PSI2MDAiIGZpbGw9IiNmZmZmZmYiLz4KCiAgICAgIDxsaW5lIHgxPSIxODQiIHkxPSIxODgiIHgyPSIyMTgiIHkyPSIxODgiIHN0cm9rZT0iIzRmNWQ3NSIgc3Ryb2tlLXdpZHRoPSIxIiBtYXJrZXItZW5kPSJ1cmwoI2luZm9ybWF0aW9uLXNlY3VyaXR5LWNyeXB0by1wYXRoLWFycm93KSIvPgogICAgICA8bGluZSB4MT0iMzc2IiB5MT0iMTg4IiB4Mj0iNDEwIiB5Mj0iMTg4IiBzdHJva2U9IiM0ZjVkNzUiIHN0cm9rZS13aWR0aD0iMSIgbWFya2VyLWVuZD0idXJsKCNpbmZvcm1hdGlvbi1zZWN1cml0eS1jcnlwdG8tcGF0aC1hcnJvdykiLz4KICAgICAgPGxpbmUgeDE9IjU4NCIgeTE9IjE4OCIgeDI9IjYxOCIgeTI9IjE4OCIgc3Ryb2tlPSIjNGY1ZDc1IiBzdHJva2Utd2lkdGg9IjEiIG1hcmtlci1lbmQ9InVybCgjaW5mb3JtYXRpb24tc2VjdXJpdHktY3J5cHRvLXBhdGgtYXJyb3cpIi8+CiAgICAgIDxsaW5lIHgxPSI3NzYiIHkxPSIxODgiIHgyPSI4MTAiIHkyPSIxODgiIHN0cm9rZT0iIzRmNWQ3NSIgc3Ryb2tlLXdpZHRoPSIxIiBtYXJrZXItZW5kPSJ1cmwoI2luZm9ybWF0aW9uLXNlY3VyaXR5LWNyeXB0by1wYXRoLWFycm93KSIvPgogICAgICA8cmVjdCB4PSIzMiIgeT0iMTQwIiB3aWR0aD0iMTUyIiBoZWlnaHQ9Ijk2IiByeD0iNiIgZmlsbD0icmdiYSg3OSw5MywxMTcsMC4xMCkiIHN0cm9rZT0iIzdhODM5OSIgc3Ryb2tlLXdpZHRoPSIxIi8+CiAgICAgIDx0ZXh0IHg9IjQ4IiB5PSIxNjAiIGZpbGw9IiM0ZjVkNzUiIGZvbnQtc2l6ZT0iNyIgZm9udC13ZWlnaHQ9IjYwMCIgZm9udC1mYW1pbHk9IidHZWlzdCBNb25vJywgdWktbW9ub3NwYWNlLCBtb25vc3BhY2UiIGxldHRlci1zcGFjaW5nPSIwLjE2ZW0iPlNUQUdFIDE8L3RleHQ+CiAgICAgIDx0ZXh0IHg9IjQ4IiB5PSIxOTIiIGZpbGw9IiMxYTFiMjMiIGZvbnQtc2l6ZT0iMTQiIGZvbnQtd2VpZ2h0PSI2MDAiIGZvbnQtZmFtaWx5PSInR2Vpc3QnLCBzeXN0ZW0tdWksIC1hcHBsZS1zeXN0ZW0sICdTZWdvZSBVSScsIFJvYm90bywgc2Fucy1zZXJpZiI+UGxhaW50ZXh0PC90ZXh0PgogICAgICA8dGV4dCB4PSI0OCIgeT0iMjEwIiBmaWxsPSIjNGY1ZDc1IiBmb250LXNpemU9IjgiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiBsZXR0ZXItc3BhY2luZz0iMC4wNGVtIj50aGUgbWVzc2FnZTwvdGV4dD4KICAgICAgPHJlY3QgeD0iMjI0IiB5PSIxNDAiIHdpZHRoPSIxNTIiIGhlaWdodD0iOTYiIHJ4PSI2IiBmaWxsPSJyZ2JhKDQ2LDEzMyw4NSwwLjA4KSIgc3Ryb2tlPSIjMmU4NTU1IiBzdHJva2Utd2lkdGg9IjEuMiIvPgogICAgICA8dGV4dCB4PSIyNDAiIHk9IjE2MCIgZmlsbD0iIzJlODU1NSIgZm9udC1zaXplPSI3IiBmb250LXdlaWdodD0iNjAwIiBmb250LWZhbWlseT0iJ0dlaXN0IE1vbm8nLCB1aS1tb25vc3BhY2UsIG1vbm9zcGFjZSIgbGV0dGVyLXNwYWNpbmc9IjAuMTZlbSI+U1RBR0UgMjwvdGV4dD4KICAgICAgPHRleHQgeD0iMjQwIiB5PSIxOTIiIGZpbGw9IiMxYTFiMjMiIGZvbnQtc2l6ZT0iMTQiIGZvbnQtd2VpZ2h0PSI2MDAiIGZvbnQtZmFtaWx5PSInR2Vpc3QnLCBzeXN0ZW0tdWksIC1hcHBsZS1zeXN0ZW0sICdTZWdvZSBVSScsIFJvYm90bywgc2Fucy1zZXJpZiI+RW5jcnlwdDwvdGV4dD4KICAgICAgPHRleHQgeD0iMjQwIiB5PSIyMTAiIGZpbGw9IiMyZTg1NTUiIGZvbnQtc2l6ZT0iOCIgZm9udC1mYW1pbHk9IidHZWlzdCBNb25vJywgdWktbW9ub3NwYWNlLCBtb25vc3BhY2UiIGxldHRlci1zcGFjaW5nPSIwLjA0ZW0iPmNpcGhlciBwbHVzIGtleTwvdGV4dD4KICAgICAgPHJlY3QgeD0iNDE2IiB5PSIxNDAiIHdpZHRoPSIxNjgiIGhlaWdodD0iOTYiIHJ4PSI2IiBmaWxsPSJyZ2JhKDI2LDI3LDM1LDAuMDUpIiBzdHJva2U9IiM0ZjVkNzUiIHN0cm9rZS13aWR0aD0iMSIvPgogICAgICA8dGV4dCB4PSI0MzIiIHk9IjE2MCIgZmlsbD0iIzRmNWQ3NSIgZm9udC1zaXplPSI3IiBmb250LXdlaWdodD0iNjAwIiBmb250LWZhbWlseT0iJ0dlaXN0IE1vbm8nLCB1aS1tb25vc3BhY2UsIG1vbm9zcGFjZSIgbGV0dGVyLXNwYWNpbmc9IjAuMTZlbSI+U1RBR0UgMzwvdGV4dD4KICAgICAgPHRleHQgeD0iNDMyIiB5PSIxOTIiIGZpbGw9IiMxYTFiMjMiIGZvbnQtc2l6ZT0iMTQiIGZvbnQtd2VpZ2h0PSI2MDAiIGZvbnQtZmFtaWx5PSInR2Vpc3QnLCBzeXN0ZW0tdWksIC1hcHBsZS1zeXN0ZW0sICdTZWdvZSBVSScsIFJvYm90bywgc2Fucy1zZXJpZiI+Q2lwaGVydGV4dDwvdGV4dD4KICAgICAgPHRleHQgeD0iNDMyIiB5PSIyMTAiIGZpbGw9IiM0ZjVkNzUiIGZvbnQtc2l6ZT0iOCIgZm9udC1mYW1pbHk9IidHZWlzdCBNb25vJywgdWktbW9ub3NwYWNlLCBtb25vc3BhY2UiIGxldHRlci1zcGFjaW5nPSIwLjA0ZW0iPmluZGlzdGluZ3Vpc2hhYmxlIGJ5dGVzPC90ZXh0PgogICAgICA8cmVjdCB4PSI2MjQiIHk9IjE0MCIgd2lkdGg9IjE1MiIgaGVpZ2h0PSI5NiIgcng9IjYiIGZpbGw9InJnYmEoMjYsMjcsMzUsMC4wMykiIHN0cm9rZT0icmdiYSgyNiwyNywzNSwwLjMwKSIgc3Ryb2tlLXdpZHRoPSIxIi8+CiAgICAgIDx0ZXh0IHg9IjY0MCIgeT0iMTYwIiBmaWxsPSIjNGY1ZDc1IiBmb250LXNpemU9IjciIGZvbnQtd2VpZ2h0PSI2MDAiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiBsZXR0ZXItc3BhY2luZz0iMC4xNmVtIj5TVEFHRSA0PC90ZXh0PgogICAgICA8dGV4dCB4PSI2NDAiIHk9IjE5MiIgZmlsbD0iIzFhMWIyMyIgZm9udC1zaXplPSIxNCIgZm9udC13ZWlnaHQ9IjYwMCIgZm9udC1mYW1pbHk9IidHZWlzdCcsIHN5c3RlbS11aSwgLWFwcGxlLXN5c3RlbSwgJ1NlZ29lIFVJJywgUm9ib3RvLCBzYW5zLXNlcmlmIj5DaGFubmVsPC90ZXh0PgogICAgICA8dGV4dCB4PSI2NDAiIHk9IjIxMCIgZmlsbD0iIzRmNWQ3NSIgZm9udC1zaXplPSI4IiBmb250LWZhbWlseT0iJ0dlaXN0IE1vbm8nLCB1aS1tb25vc3BhY2UsIG1vbm9zcGFjZSIgbGV0dGVyLXNwYWNpbmc9IjAuMDRlbSI+YXNzdW1lIGl0IGlzIHdhdGNoZWQ8L3RleHQ+CiAgICAgIDxyZWN0IHg9IjgxNiIgeT0iMTQwIiB3aWR0aD0iMTU2IiBoZWlnaHQ9Ijk2IiByeD0iNiIgZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSIjMWExYjIzIiBzdHJva2Utd2lkdGg9IjEiLz4KICAgICAgPHRleHQgeD0iODMyIiB5PSIxNjAiIGZpbGw9IiM0ZjVkNzUiIGZvbnQtc2l6ZT0iNyIgZm9udC13ZWlnaHQ9IjYwMCIgZm9udC1mYW1pbHk9IidHZWlzdCBNb25vJywgdWktbW9ub3NwYWNlLCBtb25vc3BhY2UiIGxldHRlci1zcGFjaW5nPSIwLjE2ZW0iPlNUQUdFIDU8L3RleHQ+CiAgICAgIDx0ZXh0IHg9IjgzMiIgeT0iMTkyIiBmaWxsPSIjMWExYjIzIiBmb250LXNpemU9IjE0IiBmb250LXdlaWdodD0iNjAwIiBmb250LWZhbWlseT0iJ0dlaXN0Jywgc3lzdGVtLXVpLCAtYXBwbGUtc3lzdGVtLCAnU2Vnb2UgVUknLCBSb2JvdG8sIHNhbnMtc2VyaWYiPkRlY3J5cHQ8L3RleHQ+CiAgICAgIDx0ZXh0IHg9IjgzMiIgeT0iMjEwIiBmaWxsPSIjNGY1ZDc1IiBmb250LXNpemU9IjgiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiBsZXR0ZXItc3BhY2luZz0iMC4wNGVtIj5zYW1lIGtleSwgb3IgdGhlIHBhaXI8L3RleHQ+CgogICAgICA8bGluZSB4MT0iODAiIHkxPSI1MjgiIHgyPSI5MjAiIHkyPSI1MjgiIHN0cm9rZT0icmdiYSgyNiwyNywzNSwwLjA4KSIgc3Ryb2tlLXdpZHRoPSIxIi8+CiAgICAgIDx0ZXh0IHg9IjgwIiB5PSI1NTYiIGZpbGw9IiM3YTgzOTkiIGZvbnQtc2l6ZT0iOCIgZm9udC1mYW1pbHk9IidHZWlzdCBNb25vJywgdWktbW9ub3NwYWNlLCBtb25vc3BhY2UiIGxldHRlci1zcGFjaW5nPSIwLjE0ZW0iPkxFR0VORDwvdGV4dD4KICAgICAgPHJlY3QgeD0iMTU2IiB5PSI1NDYiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxMiIgcng9IjIiIGZpbGw9InJnYmEoNDYsMTMzLDg1LDAuMDgpIiBzdHJva2U9IiMyZTg1NTUiIHN0cm9rZS13aWR0aD0iMSIvPgogICAgICA8dGV4dCB4PSIxODAiIHk9IjU1NSIgZmlsbD0iIzRmNWQ3NSIgZm9udC1zaXplPSI4IiBmb250LWZhbWlseT0iJ0dlaXN0IE1vbm8nLCB1aS1tb25vc3BhY2UsIG1vbm9zcGFjZSIgbGV0dGVyLXNwYWNpbmc9IjAuMDZlbSI+VEhFIE9ORSBPUEVSQVRJT04gVEhBVCBNQVRURVJTPC90ZXh0PgogICAgICA8cmVjdCB4PSIzNjAiIHk9IjU0NiIgd2lkdGg9IjE2IiBoZWlnaHQ9IjEyIiByeD0iMiIgZmlsbD0icmdiYSgyNiwyNywzNSwwLjAzKSIgc3Ryb2tlPSJyZ2JhKDI2LDI3LDM1LDAuMzApIiBzdHJva2Utd2lkdGg9IjEiLz4KICAgICAgPHRleHQgeD0iMzg0IiB5PSI1NTUiIGZpbGw9IiM0ZjVkNzUiIGZvbnQtc2l6ZT0iOCIgZm9udC1mYW1pbHk9IidHZWlzdCBNb25vJywgdWktbW9ub3NwYWNlLCBtb25vc3BhY2UiIGxldHRlci1zcGFjaW5nPSIwLjA2ZW0iPlVOVFJVU1RFRDwvdGV4dD4KICAgICAgPHJlY3QgeD0iNDYwIiB5PSI1NDYiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxMiIgcng9IjIiIGZpbGw9InJnYmEoMjYsMjcsMzUsMC4wNSkiIHN0cm9rZT0iIzRmNWQ3NSIgc3Ryb2tlLXdpZHRoPSIxIi8+CiAgICAgIDx0ZXh0IHg9IjQ4NCIgeT0iNTU1IiBmaWxsPSIjNGY1ZDc1IiBmb250LXNpemU9IjgiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiBsZXR0ZXItc3BhY2luZz0iMC4wNmVtIj5QUk9URUNURUQgREFUQTwvdGV4dD4KICAgIDwvc3ZnPg==");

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
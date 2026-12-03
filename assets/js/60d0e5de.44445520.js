"use strict";
(self["webpackChunksite"] = self["webpackChunksite"] || []).push([["76783"], {
77954(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  metadata: () => (/* reexport */ site_docs_courses_theory_of_computation_visual_notes_md_60d_namespaceObject),
  "default": () => (/* binding */ MDXContent),
  frontMatter: () => (/* binding */ frontMatter),
  contentTitle: () => (/* binding */ contentTitle),
  toc: () => (/* binding */ toc),
  assets: () => (/* binding */ assets)
});

;// CONCATENATED MODULE: ./.docusaurus/docusaurus-plugin-content-docs/default/site-docs-courses-theory-of-computation-visual-notes-md-60d.json
var site_docs_courses_theory_of_computation_visual_notes_md_60d_namespaceObject = JSON.parse('{"id":"courses/theory-of-computation/visual-notes","title":"Visual Notes - Theory of Computation","description":"Visual notes - Theory of Computation. One diagram, the full picture: glance at it before the first chapter and again before the exam or interview.","source":"@site/docs/courses/theory-of-computation/visual-notes.md","sourceDirName":"courses/theory-of-computation","slug":"/theory-of-computation/visual-notes","permalink":"/ai-engineering-journey/theory-of-computation/visual-notes","draft":false,"unlisted":false,"editUrl":"https://github.com/Raushan666java/ai-engineering-journey/tree/main/site/docs/docs/courses/theory-of-computation/visual-notes.md","tags":[],"version":"current","lastUpdatedAt":1796214517000,"sidebarPosition":0,"frontMatter":{"id":"visual-notes","slug":"/theory-of-computation/visual-notes","title":"Visual Notes - Theory of Computation","sidebar_label":"Visual Notes","sidebar_position":0,"description":"Visual notes - Theory of Computation. One diagram, the full picture: glance at it before the first chapter and again before the exam or interview."},"sidebar":"course-theory-of-computation","next":{"title":"Chapter 1: Introduction to the Theory of Computation","permalink":"/ai-engineering-journey/theory-of-computation/01-introduction"}}')
// EXTERNAL MODULE: ./node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(74848);
// EXTERNAL MODULE: ./node_modules/@mdx-js/react/lib/index.js
var lib = __webpack_require__(28453);
;// CONCATENATED MODULE: ./docs/courses/theory-of-computation/visual-notes.md


const frontMatter = {
	id: 'visual-notes',
	slug: '/theory-of-computation/visual-notes',
	title: 'Visual Notes - Theory of Computation',
	sidebar_label: 'Visual Notes',
	sidebar_position: 0,
	description: 'Visual notes - Theory of Computation. One diagram, the full picture: glance at it before the first chapter and again before the exam or interview.'
};
const contentTitle = 'Visual Notes - Theory of Computation';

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
        id: "visual-notes---theory-of-computation",
        children: "Visual Notes - Theory of Computation"
      })
    }), "\n", (0,jsx_runtime.jsxs)(_components.blockquote, {
      children: ["\n", (0,jsx_runtime.jsx)(_components.p, {
        children: "One diagram, the whole course. Read it before chapter one, then again the week before the paper or interview."
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: (0,jsx_runtime.jsx)(_components.img, {
        alt: "The language hierarchy from regular languages through context-free to recursively enumerable",
        src: (__webpack_require__(95589)/* ["default"] */.A) + "",
        width: "1000",
        height: "600"
      })
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "what-the-diagram-shows",
      children: "What the diagram shows"
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "The hierarchy is five answers to one question: how much memory does a machine need to recognise a language? A regular language needs none beyond its current state, so a DFA suffices and no regex can count to two. A context-free language needs a stack, which is why a PDA and a CFG describe the same class and why nested brackets work but equal counts do not. Everything above needs an unbounded tape, and the top level is the one where the machine might never stop. Context-free is focal because grammars, parsing, and the pumping lemma questions all live there."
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
95589(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.d(__webpack_exports__, {
  A: () => (__rspack_default_export)
});
/* export default */ const __rspack_default_export = ("data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTAwMCA2MDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgcm9sZT0iaW1nIiBhcmlhLWxhYmVsbGVkYnk9InRoZW9yeS1vZi1jb21wdXRhdGlvbi1oaWVyYXJjaHktdGl0bGUgdGhlb3J5LW9mLWNvbXB1dGF0aW9uLWhpZXJhcmNoeS1kZXNjIj4KICAgICAgPHRpdGxlIGlkPSJ0aGVvcnktb2YtY29tcHV0YXRpb24taGllcmFyY2h5LXRpdGxlIj5GaXZlIG1hY2hpbmVzLCBmaXZlIGxhbmd1YWdlczwvdGl0bGU+CiAgICAgIDxkZXNjIGlkPSJ0aGVvcnktb2YtY29tcHV0YXRpb24taGllcmFyY2h5LWRlc2MiPkZpdmUgbGV2ZWxzIG9mIHRoZSBsYW5ndWFnZSBoaWVyYXJjaHk6IHJlZ3VsYXIsIGNvbnRleHQtZnJlZSwgY29udGV4dC1zZW5zaXRpdmUsIHJlY3Vyc2l2ZSwgYW5kIHJlY3Vyc2l2ZWx5IGVudW1lcmFibGUsIHdpdGggY29udGV4dC1mcmVlIG1hcmtlZCBmb2NhbC48L2Rlc2M+CiAgICAgIDxkZWZzPgogICAgICAgIDxtYXJrZXIgaWQ9InRoZW9yeS1vZi1jb21wdXRhdGlvbi1oaWVyYXJjaHktYXJyb3ciIG1hcmtlcldpZHRoPSI4IiBtYXJrZXJIZWlnaHQ9IjYiIHJlZlg9IjciIHJlZlk9IjMiIG9yaWVudD0iYXV0byI+PHBvbHlnb24gcG9pbnRzPSIwIDAsIDggMywgMCA2IiBmaWxsPSIjNGY1ZDc1Ii8+PC9tYXJrZXI+CiAgICAgICAgPG1hcmtlciBpZD0idGhlb3J5LW9mLWNvbXB1dGF0aW9uLWhpZXJhcmNoeS1hcnJvdy1hY2NlbnQiIG1hcmtlcldpZHRoPSI4IiBtYXJrZXJIZWlnaHQ9IjYiIHJlZlg9IjciIHJlZlk9IjMiIG9yaWVudD0iYXV0byI+PHBvbHlnb24gcG9pbnRzPSIwIDAsIDggMywgMCA2IiBmaWxsPSIjMmU4NTU1Ii8+PC9tYXJrZXI+CiAgICAgICAgPG1hcmtlciBpZD0idGhlb3J5LW9mLWNvbXB1dGF0aW9uLWhpZXJhcmNoeS1hcnJvdy1saW5rIiBtYXJrZXJXaWR0aD0iOCIgbWFya2VySGVpZ2h0PSI2IiByZWZYPSI3IiByZWZZPSIzIiBvcmllbnQ9ImF1dG8iPjxwb2x5Z29uIHBvaW50cz0iMCAwLCA4IDMsIDAgNiIgZmlsbD0iIzJlNWFhOCIvPjwvbWFya2VyPgogICAgICA8L2RlZnM+CgogICAgICA8cmVjdCB3aWR0aD0iMTAwMCIgaGVpZ2h0PSI2MDAiIGZpbGw9IiNmZmZmZmYiLz4KCiAgICAgIDxyZWN0IHg9IjEyMCIgeT0iNzIiIHdpZHRoPSI4NDAiIGhlaWdodD0iNjQiIGZpbGw9IiNmNWY2ZjgiLz4KICAgICAgPGxpbmUgeDE9IjEyMCIgeTE9IjcyIiB4Mj0iOTYwIiB5Mj0iNzIiIHN0cm9rZT0icmdiYSgyNiwyNywzNSwwLjEyKSIgc3Ryb2tlLXdpZHRoPSIxIi8+CiAgICAgIDx0ZXh0IHg9IjE0MCIgeT0iMTA4IiBmaWxsPSIjN2E4Mzk5IiBmb250LXNpemU9IjgiIGZvbnQtd2VpZ2h0PSI2MDAiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiBsZXR0ZXItc3BhY2luZz0iMC4xNGVtIj5MNTwvdGV4dD4KICAgICAgPHRleHQgeD0iMjA0IiB5PSIxMDkiIGZpbGw9IiMxYTFiMjMiIGZvbnQtc2l6ZT0iMTYiIGZvbnQtd2VpZ2h0PSI2MDAiIGZvbnQtZmFtaWx5PSInR2Vpc3QnLCBzeXN0ZW0tdWksIC1hcHBsZS1zeXN0ZW0sICdTZWdvZSBVSScsIFJvYm90bywgc2Fucy1zZXJpZiI+UmVjdXJzaXZlbHkgZW51bWVyYWJsZTwvdGV4dD4KICAgICAgPHRleHQgeD0iOTQwIiB5PSIxMDgiIGZpbGw9IiM0ZjVkNzUiIGZvbnQtc2l6ZT0iOCIgZm9udC1mYW1pbHk9IidHZWlzdCBNb25vJywgdWktbW9ub3NwYWNlLCBtb25vc3BhY2UiIHRleHQtYW5jaG9yPSJlbmQiIGxldHRlci1zcGFjaW5nPSIwLjA4ZW0iPlR1cmluZyBtYWNoaW5lIC0gbWF5IG5vdCBoYWx0PC90ZXh0PgogICAgICA8cmVjdCB4PSIxMjAiIHk9IjEzNiIgd2lkdGg9Ijg0MCIgaGVpZ2h0PSI2NCIgZmlsbD0iI2ZmZmZmZiIvPgogICAgICA8bGluZSB4MT0iMTIwIiB5MT0iMTM2IiB4Mj0iOTYwIiB5Mj0iMTM2IiBzdHJva2U9InJnYmEoMjYsMjcsMzUsMC4xMikiIHN0cm9rZS13aWR0aD0iMSIvPgogICAgICA8dGV4dCB4PSIxNDAiIHk9IjE3MiIgZmlsbD0iIzdhODM5OSIgZm9udC1zaXplPSI4IiBmb250LXdlaWdodD0iNjAwIiBmb250LWZhbWlseT0iJ0dlaXN0IE1vbm8nLCB1aS1tb25vc3BhY2UsIG1vbm9zcGFjZSIgbGV0dGVyLXNwYWNpbmc9IjAuMTRlbSI+TDQ8L3RleHQ+CiAgICAgIDx0ZXh0IHg9IjIwNCIgeT0iMTczIiBmaWxsPSIjMWExYjIzIiBmb250LXNpemU9IjE2IiBmb250LXdlaWdodD0iNjAwIiBmb250LWZhbWlseT0iJ0dlaXN0Jywgc3lzdGVtLXVpLCAtYXBwbGUtc3lzdGVtLCAnU2Vnb2UgVUknLCBSb2JvdG8sIHNhbnMtc2VyaWYiPlJlY3Vyc2l2ZTwvdGV4dD4KICAgICAgPHRleHQgeD0iOTQwIiB5PSIxNzIiIGZpbGw9IiM0ZjVkNzUiIGZvbnQtc2l6ZT0iOCIgZm9udC1mYW1pbHk9IidHZWlzdCBNb25vJywgdWktbW9ub3NwYWNlLCBtb25vc3BhY2UiIHRleHQtYW5jaG9yPSJlbmQiIGxldHRlci1zcGFjaW5nPSIwLjA4ZW0iPlR1cmluZyBtYWNoaW5lIHRoYXQgYWx3YXlzIGhhbHRzPC90ZXh0PgogICAgICA8cmVjdCB4PSIxMjAiIHk9IjIwMCIgd2lkdGg9Ijg0MCIgaGVpZ2h0PSI2NCIgZmlsbD0iI2Y1ZjZmOCIvPgogICAgICA8bGluZSB4MT0iMTIwIiB5MT0iMjAwIiB4Mj0iOTYwIiB5Mj0iMjAwIiBzdHJva2U9InJnYmEoMjYsMjcsMzUsMC4xMikiIHN0cm9rZS13aWR0aD0iMSIvPgogICAgICA8dGV4dCB4PSIxNDAiIHk9IjIzNiIgZmlsbD0iIzdhODM5OSIgZm9udC1zaXplPSI4IiBmb250LXdlaWdodD0iNjAwIiBmb250LWZhbWlseT0iJ0dlaXN0IE1vbm8nLCB1aS1tb25vc3BhY2UsIG1vbm9zcGFjZSIgbGV0dGVyLXNwYWNpbmc9IjAuMTRlbSI+TDM8L3RleHQ+CiAgICAgIDx0ZXh0IHg9IjIwNCIgeT0iMjM3IiBmaWxsPSIjMWExYjIzIiBmb250LXNpemU9IjE2IiBmb250LXdlaWdodD0iNjAwIiBmb250LWZhbWlseT0iJ0dlaXN0Jywgc3lzdGVtLXVpLCAtYXBwbGUtc3lzdGVtLCAnU2Vnb2UgVUknLCBSb2JvdG8sIHNhbnMtc2VyaWYiPkNvbnRleHQtc2Vuc2l0aXZlPC90ZXh0PgogICAgICA8dGV4dCB4PSI5NDAiIHk9IjIzNiIgZmlsbD0iIzRmNWQ3NSIgZm9udC1zaXplPSI4IiBmb250LWZhbWlseT0iJ0dlaXN0IE1vbm8nLCB1aS1tb25vc3BhY2UsIG1vbm9zcGFjZSIgdGV4dC1hbmNob3I9ImVuZCIgbGV0dGVyLXNwYWNpbmc9IjAuMDhlbSI+bGluZWFyIGJvdW5kZWQgYXV0b21hdG9uPC90ZXh0PgogICAgICA8cmVjdCB4PSIxMjAiIHk9IjI2NCIgd2lkdGg9Ijg0MCIgaGVpZ2h0PSI2NCIgZmlsbD0icmdiYSg0NiwxMzMsODUsMC4wOCkiLz4KICAgICAgPHJlY3QgeD0iMTIwIiB5PSIyNjQiIHdpZHRoPSI4NDAiIGhlaWdodD0iNjQiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzJlODU1NSIgc3Ryb2tlLXdpZHRoPSIxIi8+CiAgICAgIDxsaW5lIHgxPSIxMjAiIHkxPSIyNjQiIHgyPSI5NjAiIHkyPSIyNjQiIHN0cm9rZT0icmdiYSgyNiwyNywzNSwwLjEyKSIgc3Ryb2tlLXdpZHRoPSIxIi8+CiAgICAgIDx0ZXh0IHg9IjE0MCIgeT0iMzAwIiBmaWxsPSIjMmU4NTU1IiBmb250LXNpemU9IjgiIGZvbnQtd2VpZ2h0PSI2MDAiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiBsZXR0ZXItc3BhY2luZz0iMC4xNGVtIj5MMjwvdGV4dD4KICAgICAgPHRleHQgeD0iMjA0IiB5PSIzMDEiIGZpbGw9IiMxYTFiMjMiIGZvbnQtc2l6ZT0iMTYiIGZvbnQtd2VpZ2h0PSI2MDAiIGZvbnQtZmFtaWx5PSInR2Vpc3QnLCBzeXN0ZW0tdWksIC1hcHBsZS1zeXN0ZW0sICdTZWdvZSBVSScsIFJvYm90bywgc2Fucy1zZXJpZiI+Q29udGV4dC1mcmVlPC90ZXh0PgogICAgICA8dGV4dCB4PSI5NDAiIHk9IjMwMCIgZmlsbD0iIzJlODU1NSIgZm9udC1zaXplPSI4IiBmb250LWZhbWlseT0iJ0dlaXN0IE1vbm8nLCB1aS1tb25vc3BhY2UsIG1vbm9zcGFjZSIgdGV4dC1hbmNob3I9ImVuZCIgbGV0dGVyLXNwYWNpbmc9IjAuMDhlbSI+Q0ZHLCBQREEgLSBuZXN0ZWQgc3RydWN0dXJlPC90ZXh0PgogICAgICA8cmVjdCB4PSIxMjAiIHk9IjMyOCIgd2lkdGg9Ijg0MCIgaGVpZ2h0PSI2NCIgZmlsbD0iI2Y1ZjZmOCIvPgogICAgICA8bGluZSB4MT0iMTIwIiB5MT0iMzI4IiB4Mj0iOTYwIiB5Mj0iMzI4IiBzdHJva2U9InJnYmEoMjYsMjcsMzUsMC4xMikiIHN0cm9rZS13aWR0aD0iMSIvPgogICAgICA8dGV4dCB4PSIxNDAiIHk9IjM2NCIgZmlsbD0iIzdhODM5OSIgZm9udC1zaXplPSI4IiBmb250LXdlaWdodD0iNjAwIiBmb250LWZhbWlseT0iJ0dlaXN0IE1vbm8nLCB1aS1tb25vc3BhY2UsIG1vbm9zcGFjZSIgbGV0dGVyLXNwYWNpbmc9IjAuMTRlbSI+TDE8L3RleHQ+CiAgICAgIDx0ZXh0IHg9IjIwNCIgeT0iMzY1IiBmaWxsPSIjMWExYjIzIiBmb250LXNpemU9IjE2IiBmb250LXdlaWdodD0iNjAwIiBmb250LWZhbWlseT0iJ0dlaXN0Jywgc3lzdGVtLXVpLCAtYXBwbGUtc3lzdGVtLCAnU2Vnb2UgVUknLCBSb2JvdG8sIHNhbnMtc2VyaWYiPlJlZ3VsYXI8L3RleHQ+CiAgICAgIDx0ZXh0IHg9Ijk0MCIgeT0iMzY0IiBmaWxsPSIjNGY1ZDc1IiBmb250LXNpemU9IjgiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiB0ZXh0LWFuY2hvcj0iZW5kIiBsZXR0ZXItc3BhY2luZz0iMC4wOGVtIj5ERkEsIE5GQSwgcmVnZXggLSBubyBjb3VudGluZzwvdGV4dD4KICAgICAgPGxpbmUgeDE9IjEyMCIgeTE9IjM5MiIgeDI9Ijk2MCIgeTI9IjM5MiIgc3Ryb2tlPSJyZ2JhKDI2LDI3LDM1LDAuMTIpIiBzdHJva2Utd2lkdGg9IjEiLz4KCiAgICAgIDxsaW5lIHgxPSI4MCIgeTE9IjUyOCIgeDI9IjkyMCIgeTI9IjUyOCIgc3Ryb2tlPSJyZ2JhKDI2LDI3LDM1LDAuMDgpIiBzdHJva2Utd2lkdGg9IjEiLz4KICAgICAgPHRleHQgeD0iODAiIHk9IjU1NiIgZmlsbD0iIzdhODM5OSIgZm9udC1zaXplPSI4IiBmb250LWZhbWlseT0iJ0dlaXN0IE1vbm8nLCB1aS1tb25vc3BhY2UsIG1vbm9zcGFjZSIgbGV0dGVyLXNwYWNpbmc9IjAuMTRlbSI+TEVHRU5EPC90ZXh0PgogICAgICA8cmVjdCB4PSIxNTYiIHk9IjU0NiIgd2lkdGg9IjE2IiBoZWlnaHQ9IjEyIiByeD0iMiIgZmlsbD0icmdiYSg0NiwxMzMsODUsMC4wOCkiIHN0cm9rZT0iIzJlODU1NSIgc3Ryb2tlLXdpZHRoPSIxIi8+CiAgICAgIDx0ZXh0IHg9IjE4MCIgeT0iNTU1IiBmaWxsPSIjNGY1ZDc1IiBmb250LXNpemU9IjgiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiBsZXR0ZXItc3BhY2luZz0iMC4wNmVtIj5USEUgTU9TVCBBU0tFRCBMRVZFTDwvdGV4dD4KICAgICAgPHJlY3QgeD0iMzEyIiB5PSI1NDYiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxMiIgcng9IjIiIGZpbGw9IiNmZmZmZmYiIHN0cm9rZT0iIzFhMWIyMyIgc3Ryb2tlLXdpZHRoPSIxIi8+CiAgICAgIDx0ZXh0IHg9IjMzNiIgeT0iNTU1IiBmaWxsPSIjNGY1ZDc1IiBmb250LXNpemU9IjgiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiBsZXR0ZXItc3BhY2luZz0iMC4wNmVtIj5MQU5HVUFHRSBDTEFTUzwvdGV4dD4KICAgIDwvc3ZnPg==");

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
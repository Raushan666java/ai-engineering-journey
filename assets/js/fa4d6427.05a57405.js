"use strict";
(self["webpackChunksite"] = self["webpackChunksite"] || []).push([["1172"], {
78888(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  metadata: () => (/* reexport */ site_docs_courses_laravel_visual_notes_md_fa4_namespaceObject),
  "default": () => (/* binding */ MDXContent),
  frontMatter: () => (/* binding */ frontMatter),
  contentTitle: () => (/* binding */ contentTitle),
  toc: () => (/* binding */ toc),
  assets: () => (/* binding */ assets)
});

;// CONCATENATED MODULE: ./.docusaurus/docusaurus-plugin-content-docs/default/site-docs-courses-laravel-visual-notes-md-fa4.json
var site_docs_courses_laravel_visual_notes_md_fa4_namespaceObject = JSON.parse('{"id":"courses/laravel/visual-notes","title":"Visual Notes - Laravel","description":"Visual notes - Laravel. One diagram, the full picture: glance at it before the first chapter and again before the exam or interview.","source":"@site/docs/courses/laravel/visual-notes.md","sourceDirName":"courses/laravel","slug":"/laravel/visual-notes","permalink":"/ai-engineering-journey/laravel/visual-notes","draft":false,"unlisted":false,"editUrl":"https://github.com/Raushan666java/ai-engineering-journey/tree/main/site/docs/docs/courses/laravel/visual-notes.md","tags":[],"version":"current","lastUpdatedAt":1796277034000,"sidebarPosition":0,"frontMatter":{"id":"visual-notes","slug":"/laravel/visual-notes","title":"Visual Notes - Laravel","sidebar_label":"Visual Notes","sidebar_position":0,"description":"Visual notes - Laravel. One diagram, the full picture: glance at it before the first chapter and again before the exam or interview."},"sidebar":"course-laravel","next":{"title":"Chapter 1: Introduction to Laravel 13","permalink":"/ai-engineering-journey/laravel/01-introduction"}}')
// EXTERNAL MODULE: ./node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(74848);
// EXTERNAL MODULE: ./node_modules/@mdx-js/react/lib/index.js
var lib = __webpack_require__(28453);
;// CONCATENATED MODULE: ./docs/courses/laravel/visual-notes.md


const frontMatter = {
	id: 'visual-notes',
	slug: '/laravel/visual-notes',
	title: 'Visual Notes - Laravel',
	sidebar_label: 'Visual Notes',
	sidebar_position: 0,
	description: 'Visual notes - Laravel. One diagram, the full picture: glance at it before the first chapter and again before the exam or interview.'
};
const contentTitle = 'Visual Notes - Laravel';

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
        id: "visual-notes---laravel",
        children: "Visual Notes - Laravel"
      })
    }), "\n", (0,jsx_runtime.jsxs)(_components.blockquote, {
      children: ["\n", (0,jsx_runtime.jsx)(_components.p, {
        children: "One diagram, the whole course. Read it before chapter one, then again the week before the paper or interview."
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: (0,jsx_runtime.jsx)(_components.img, {
        alt: "Six stages of a Laravel request: request, router, middleware, controller, Eloquent, response",
        src: (__webpack_require__(99906)/* ["default"] */.A) + "",
        width: "1000",
        height: "600"
      })
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "what-the-diagram-shows",
      children: "What the diagram shows"
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "Laravel is a request pipeline, and every framework question is a question about one stage. The router picks the handler, middleware decides whether the request is allowed to continue, the controller validates and decides, Eloquent loads the data, and the response renders it. Eloquent is focal because the N+1 query, lazy versus eager loading, and the cost of a relationship are the mistakes that reach production, and they are all made in that one box."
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
99906(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.d(__webpack_exports__, {
  A: () => (__rspack_default_export)
});
/* export default */ const __rspack_default_export = ("data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTAwMCA2MDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgcm9sZT0iaW1nIiBhcmlhLWxhYmVsbGVkYnk9ImxhcmF2ZWwtcmVxdWVzdC1saWZlY3ljbGUtdGl0bGUgbGFyYXZlbC1yZXF1ZXN0LWxpZmVjeWNsZS1kZXNjIj4KICAgICAgPHRpdGxlIGlkPSJsYXJhdmVsLXJlcXVlc3QtbGlmZWN5Y2xlLXRpdGxlIj5PbmUgcmVxdWVzdCB0aHJvdWdoIExhcmF2ZWw8L3RpdGxlPgogICAgICA8ZGVzYyBpZD0ibGFyYXZlbC1yZXF1ZXN0LWxpZmVjeWNsZS1kZXNjIj5TaXggc3RhZ2VzOiB0aGUgaW5jb21pbmcgcmVxdWVzdCwgdGhlIHJvdXRlciwgbWlkZGxld2FyZSwgdGhlIGNvbnRyb2xsZXIsIEVsb3F1ZW50LCBhbmQgdGhlIHJlc3BvbnNlLjwvZGVzYz4KICAgICAgPGRlZnM+CiAgICAgICAgPG1hcmtlciBpZD0ibGFyYXZlbC1yZXF1ZXN0LWxpZmVjeWNsZS1hcnJvdyIgbWFya2VyV2lkdGg9IjgiIG1hcmtlckhlaWdodD0iNiIgcmVmWD0iNyIgcmVmWT0iMyIgb3JpZW50PSJhdXRvIj48cG9seWdvbiBwb2ludHM9IjAgMCwgOCAzLCAwIDYiIGZpbGw9IiM0ZjVkNzUiLz48L21hcmtlcj4KICAgICAgICA8bWFya2VyIGlkPSJsYXJhdmVsLXJlcXVlc3QtbGlmZWN5Y2xlLWFycm93LWFjY2VudCIgbWFya2VyV2lkdGg9IjgiIG1hcmtlckhlaWdodD0iNiIgcmVmWD0iNyIgcmVmWT0iMyIgb3JpZW50PSJhdXRvIj48cG9seWdvbiBwb2ludHM9IjAgMCwgOCAzLCAwIDYiIGZpbGw9IiMyZTg1NTUiLz48L21hcmtlcj4KICAgICAgICA8bWFya2VyIGlkPSJsYXJhdmVsLXJlcXVlc3QtbGlmZWN5Y2xlLWFycm93LWxpbmsiIG1hcmtlcldpZHRoPSI4IiBtYXJrZXJIZWlnaHQ9IjYiIHJlZlg9IjciIHJlZlk9IjMiIG9yaWVudD0iYXV0byI+PHBvbHlnb24gcG9pbnRzPSIwIDAsIDggMywgMCA2IiBmaWxsPSIjMmU1YWE4Ii8+PC9tYXJrZXI+CiAgICAgIDwvZGVmcz4KCiAgICAgIDxyZWN0IHdpZHRoPSIxMDAwIiBoZWlnaHQ9IjYwMCIgZmlsbD0iI2ZmZmZmZiIvPgoKICAgICAgPGxpbmUgeDE9IjM3MCIgeTE9IjE4NiIgeDI9IjQyMCIgeTI9IjE4NiIgc3Ryb2tlPSIjNGY1ZDc1IiBzdHJva2Utd2lkdGg9IjEiIG1hcmtlci1lbmQ9InVybCgjbGFyYXZlbC1yZXF1ZXN0LWxpZmVjeWNsZS1hcnJvdykiLz4KICAgICAgPGxpbmUgeDE9IjU3NiIgeTE9IjE4NiIgeDI9IjYyNiIgeTI9IjE4NiIgc3Ryb2tlPSIjNGY1ZDc1IiBzdHJva2Utd2lkdGg9IjEiIG1hcmtlci1lbmQ9InVybCgjbGFyYXZlbC1yZXF1ZXN0LWxpZmVjeWNsZS1hcnJvdykiLz4KICAgICAgPHBhdGggZD0iTSA3MDggMjMyIEwgNzA4IDI0OCBRIDcwOCAyNDggNzA4IDI0OCBMIDI3OSAyNDggUSAyNzkgMjQ4IDI3OSAyNDggTCAyNzkgMjU0IiBmaWxsPSJub25lIiBzdHJva2U9IiM0ZjVkNzUiIHN0cm9rZS13aWR0aD0iMSIgbWFya2VyLWVuZD0idXJsKCNsYXJhdmVsLXJlcXVlc3QtbGlmZWN5Y2xlLWFycm93KSIvPgogICAgICA8bGluZSB4MT0iMzU0IiB5MT0iMzA2IiB4Mj0iNDA0IiB5Mj0iMzA2IiBzdHJva2U9IiM0ZjVkNzUiIHN0cm9rZS13aWR0aD0iMSIgbWFya2VyLWVuZD0idXJsKCNsYXJhdmVsLXJlcXVlc3QtbGlmZWN5Y2xlLWFycm93KSIvPgogICAgICA8bGluZSB4MT0iNTk0IiB5MT0iMzA2IiB4Mj0iNjQ0IiB5Mj0iMzA2IiBzdHJva2U9IiM0ZjVkNzUiIHN0cm9rZS13aWR0aD0iMSIgbWFya2VyLWVuZD0idXJsKCNsYXJhdmVsLXJlcXVlc3QtbGlmZWN5Y2xlLWFycm93KSIvPgogICAgICA8cmVjdCB4PSIyMjAiIHk9IjE0MCIgd2lkdGg9IjE1MCIgaGVpZ2h0PSI5MiIgcng9IjYiIGZpbGw9InJnYmEoNzksOTMsMTE3LDAuMTApIiBzdHJva2U9IiM3YTgzOTkiIHN0cm9rZS13aWR0aD0iMSIvPgogICAgICA8dGV4dCB4PSIyMzYiIHk9IjE2MCIgZmlsbD0iIzRmNWQ3NSIgZm9udC1zaXplPSI3IiBmb250LXdlaWdodD0iNjAwIiBmb250LWZhbWlseT0iJ0dlaXN0IE1vbm8nLCB1aS1tb25vc3BhY2UsIG1vbm9zcGFjZSIgbGV0dGVyLXNwYWNpbmc9IjAuMTZlbSI+U1RFUCAxPC90ZXh0PgogICAgICA8dGV4dCB4PSIyMzYiIHk9IjE5MCIgZmlsbD0iIzFhMWIyMyIgZm9udC1zaXplPSIxNCIgZm9udC13ZWlnaHQ9IjYwMCIgZm9udC1mYW1pbHk9IidHZWlzdCcsIHN5c3RlbS11aSwgLWFwcGxlLXN5c3RlbSwgJ1NlZ29lIFVJJywgUm9ib3RvLCBzYW5zLXNlcmlmIj5SZXF1ZXN0PC90ZXh0PgogICAgICA8dGV4dCB4PSIyMzYiIHk9IjIwOCIgZmlsbD0iIzRmNWQ3NSIgZm9udC1zaXplPSI4IiBmb250LWZhbWlseT0iJ0dlaXN0IE1vbm8nLCB1aS1tb25vc3BhY2UsIG1vbm9zcGFjZSIgbGV0dGVyLXNwYWNpbmc9IjAuMDRlbSI+SFRUUCBpbjwvdGV4dD4KICAgICAgPHJlY3QgeD0iNDI2IiB5PSIxNDAiIHdpZHRoPSIxNTAiIGhlaWdodD0iOTIiIHJ4PSI2IiBmaWxsPSIjZmZmZmZmIiBzdHJva2U9IiMxYTFiMjMiIHN0cm9rZS13aWR0aD0iMSIvPgogICAgICA8dGV4dCB4PSI0NDIiIHk9IjE2MCIgZmlsbD0iIzRmNWQ3NSIgZm9udC1zaXplPSI3IiBmb250LXdlaWdodD0iNjAwIiBmb250LWZhbWlseT0iJ0dlaXN0IE1vbm8nLCB1aS1tb25vc3BhY2UsIG1vbm9zcGFjZSIgbGV0dGVyLXNwYWNpbmc9IjAuMTZlbSI+U1RFUCAyPC90ZXh0PgogICAgICA8dGV4dCB4PSI0NDIiIHk9IjE5MCIgZmlsbD0iIzFhMWIyMyIgZm9udC1zaXplPSIxNCIgZm9udC13ZWlnaHQ9IjYwMCIgZm9udC1mYW1pbHk9IidHZWlzdCcsIHN5c3RlbS11aSwgLWFwcGxlLXN5c3RlbSwgJ1NlZ29lIFVJJywgUm9ib3RvLCBzYW5zLXNlcmlmIj5Sb3V0ZXI8L3RleHQ+CiAgICAgIDx0ZXh0IHg9IjQ0MiIgeT0iMjA4IiBmaWxsPSIjNGY1ZDc1IiBmb250LXNpemU9IjgiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiBsZXR0ZXItc3BhY2luZz0iMC4wNGVtIj5yb3V0ZSB0byBhIGhhbmRsZXI8L3RleHQ+CiAgICAgIDxyZWN0IHg9IjYzMiIgeT0iMTQwIiB3aWR0aD0iMTUyIiBoZWlnaHQ9IjkyIiByeD0iNiIgZmlsbD0icmdiYSg0NiwxMzMsODUsMC4wNSkiIHN0cm9rZT0icmdiYSg0NiwxMzMsODUsMC41MCkiIHN0cm9rZS13aWR0aD0iMSIgc3Ryb2tlLWRhc2hhcnJheT0iNCw0Ii8+CiAgICAgIDx0ZXh0IHg9IjY0OCIgeT0iMTYwIiBmaWxsPSIjNGY1ZDc1IiBmb250LXNpemU9IjciIGZvbnQtd2VpZ2h0PSI2MDAiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiBsZXR0ZXItc3BhY2luZz0iMC4xNmVtIj5TVEVQIDM8L3RleHQ+CiAgICAgIDx0ZXh0IHg9IjY0OCIgeT0iMTkwIiBmaWxsPSIjMWExYjIzIiBmb250LXNpemU9IjE0IiBmb250LXdlaWdodD0iNjAwIiBmb250LWZhbWlseT0iJ0dlaXN0Jywgc3lzdGVtLXVpLCAtYXBwbGUtc3lzdGVtLCAnU2Vnb2UgVUknLCBSb2JvdG8sIHNhbnMtc2VyaWYiPk1pZGRsZXdhcmU8L3RleHQ+CiAgICAgIDx0ZXh0IHg9IjY0OCIgeT0iMjA4IiBmaWxsPSIjNGY1ZDc1IiBmb250LXNpemU9IjgiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiBsZXR0ZXItc3BhY2luZz0iMC4wNGVtIj5hdXRoLCB0aHJvdHRsZSwgQ09SUzwvdGV4dD4KICAgICAgPHJlY3QgeD0iMjA0IiB5PSIyNjAiIHdpZHRoPSIxNTAiIGhlaWdodD0iOTIiIHJ4PSI2IiBmaWxsPSIjZmZmZmZmIiBzdHJva2U9IiMxYTFiMjMiIHN0cm9rZS13aWR0aD0iMSIvPgogICAgICA8dGV4dCB4PSIyMjAiIHk9IjI4MCIgZmlsbD0iIzRmNWQ3NSIgZm9udC1zaXplPSI3IiBmb250LXdlaWdodD0iNjAwIiBmb250LWZhbWlseT0iJ0dlaXN0IE1vbm8nLCB1aS1tb25vc3BhY2UsIG1vbm9zcGFjZSIgbGV0dGVyLXNwYWNpbmc9IjAuMTZlbSI+U1RFUCA0PC90ZXh0PgogICAgICA8dGV4dCB4PSIyMjAiIHk9IjMxMCIgZmlsbD0iIzFhMWIyMyIgZm9udC1zaXplPSIxNCIgZm9udC13ZWlnaHQ9IjYwMCIgZm9udC1mYW1pbHk9IidHZWlzdCcsIHN5c3RlbS11aSwgLWFwcGxlLXN5c3RlbSwgJ1NlZ29lIFVJJywgUm9ib3RvLCBzYW5zLXNlcmlmIj5Db250cm9sbGVyPC90ZXh0PgogICAgICA8dGV4dCB4PSIyMjAiIHk9IjMyOCIgZmlsbD0iIzRmNWQ3NSIgZm9udC1zaXplPSI4IiBmb250LWZhbWlseT0iJ0dlaXN0IE1vbm8nLCB1aS1tb25vc3BhY2UsIG1vbm9zcGFjZSIgbGV0dGVyLXNwYWNpbmc9IjAuMDRlbSI+dmFsaWRhdGUgYW5kIGRlY2lkZTwvdGV4dD4KICAgICAgPHJlY3QgeD0iNDEwIiB5PSIyNjAiIHdpZHRoPSIxODQiIGhlaWdodD0iOTIiIHJ4PSI2IiBmaWxsPSJyZ2JhKDQ2LDEzMyw4NSwwLjA4KSIgc3Ryb2tlPSIjMmU4NTU1IiBzdHJva2Utd2lkdGg9IjEuMiIvPgogICAgICA8dGV4dCB4PSI0MjYiIHk9IjI4MCIgZmlsbD0iIzJlODU1NSIgZm9udC1zaXplPSI3IiBmb250LXdlaWdodD0iNjAwIiBmb250LWZhbWlseT0iJ0dlaXN0IE1vbm8nLCB1aS1tb25vc3BhY2UsIG1vbm9zcGFjZSIgbGV0dGVyLXNwYWNpbmc9IjAuMTZlbSI+U1RFUCA1PC90ZXh0PgogICAgICA8dGV4dCB4PSI0MjYiIHk9IjMxMCIgZmlsbD0iIzFhMWIyMyIgZm9udC1zaXplPSIxNCIgZm9udC13ZWlnaHQ9IjYwMCIgZm9udC1mYW1pbHk9IidHZWlzdCcsIHN5c3RlbS11aSwgLWFwcGxlLXN5c3RlbSwgJ1NlZ29lIFVJJywgUm9ib3RvLCBzYW5zLXNlcmlmIj5FbG9xdWVudDwvdGV4dD4KICAgICAgPHRleHQgeD0iNDI2IiB5PSIzMjgiIGZpbGw9IiMyZTg1NTUiIGZvbnQtc2l6ZT0iOCIgZm9udC1mYW1pbHk9IidHZWlzdCBNb25vJywgdWktbW9ub3NwYWNlLCBtb25vc3BhY2UiIGxldHRlci1zcGFjaW5nPSIwLjA0ZW0iPm1vZGVscywgcmVsYXRpb25zLCBxdWVyaWVzPC90ZXh0PgogICAgICA8cmVjdCB4PSI2NTAiIHk9IjI2MCIgd2lkdGg9IjE1MCIgaGVpZ2h0PSI5MiIgcng9IjYiIGZpbGw9InJnYmEoMjYsMjcsMzUsMC4wNSkiIHN0cm9rZT0iIzRmNWQ3NSIgc3Ryb2tlLXdpZHRoPSIxIi8+CiAgICAgIDx0ZXh0IHg9IjY2NiIgeT0iMjgwIiBmaWxsPSIjNGY1ZDc1IiBmb250LXNpemU9IjciIGZvbnQtd2VpZ2h0PSI2MDAiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiBsZXR0ZXItc3BhY2luZz0iMC4xNmVtIj5TVEVQIDY8L3RleHQ+CiAgICAgIDx0ZXh0IHg9IjY2NiIgeT0iMzEwIiBmaWxsPSIjMWExYjIzIiBmb250LXNpemU9IjE0IiBmb250LXdlaWdodD0iNjAwIiBmb250LWZhbWlseT0iJ0dlaXN0Jywgc3lzdGVtLXVpLCAtYXBwbGUtc3lzdGVtLCAnU2Vnb2UgVUknLCBSb2JvdG8sIHNhbnMtc2VyaWYiPlJlc3BvbnNlPC90ZXh0PgogICAgICA8dGV4dCB4PSI2NjYiIHk9IjMyOCIgZmlsbD0iIzRmNWQ3NSIgZm9udC1zaXplPSI4IiBmb250LWZhbWlseT0iJ0dlaXN0IE1vbm8nLCB1aS1tb25vc3BhY2UsIG1vbm9zcGFjZSIgbGV0dGVyLXNwYWNpbmc9IjAuMDRlbSI+SlNPTiBvciBCbGFkZSB2aWV3PC90ZXh0PgoKICAgICAgPGxpbmUgeDE9IjgwIiB5MT0iNTI4IiB4Mj0iOTIwIiB5Mj0iNTI4IiBzdHJva2U9InJnYmEoMjYsMjcsMzUsMC4wOCkiIHN0cm9rZS13aWR0aD0iMSIvPgogICAgICA8dGV4dCB4PSI4MCIgeT0iNTU2IiBmaWxsPSIjN2E4Mzk5IiBmb250LXNpemU9IjgiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiBsZXR0ZXItc3BhY2luZz0iMC4xNGVtIj5MRUdFTkQ8L3RleHQ+CiAgICAgIDxyZWN0IHg9IjE1NiIgeT0iNTQ2IiB3aWR0aD0iMTYiIGhlaWdodD0iMTIiIHJ4PSIyIiBmaWxsPSJyZ2JhKDQ2LDEzMyw4NSwwLjA4KSIgc3Ryb2tlPSIjMmU4NTU1IiBzdHJva2Utd2lkdGg9IjEiLz4KICAgICAgPHRleHQgeD0iMTgwIiB5PSI1NTUiIGZpbGw9IiM0ZjVkNzUiIGZvbnQtc2l6ZT0iOCIgZm9udC1mYW1pbHk9IidHZWlzdCBNb25vJywgdWktbW9ub3NwYWNlLCBtb25vc3BhY2UiIGxldHRlci1zcGFjaW5nPSIwLjA2ZW0iPldIRVJFIFRIRSBOKzEgSElERVM8L3RleHQ+CiAgICAgIDxyZWN0IHg9IjMwOCIgeT0iNTQ2IiB3aWR0aD0iMTYiIGhlaWdodD0iMTIiIHJ4PSIyIiBmaWxsPSJyZ2JhKDQ2LDEzMyw4NSwwLjA1KSIgc3Ryb2tlPSJyZ2JhKDQ2LDEzMyw4NSwwLjUwKSIgc3Ryb2tlLXdpZHRoPSIxIiBzdHJva2UtZGFzaGFycmF5PSI0LDQiLz4KICAgICAgPHRleHQgeD0iMzMyIiB5PSI1NTUiIGZpbGw9IiM0ZjVkNzUiIGZvbnQtc2l6ZT0iOCIgZm9udC1mYW1pbHk9IidHZWlzdCBNb25vJywgdWktbW9ub3NwYWNlLCBtb25vc3BhY2UiIGxldHRlci1zcGFjaW5nPSIwLjA2ZW0iPkdBVEU8L3RleHQ+CiAgICAgIDxyZWN0IHg9IjM4NCIgeT0iNTQ2IiB3aWR0aD0iMTYiIGhlaWdodD0iMTIiIHJ4PSIyIiBmaWxsPSJyZ2JhKDI2LDI3LDM1LDAuMDUpIiBzdHJva2U9IiM0ZjVkNzUiIHN0cm9rZS13aWR0aD0iMSIvPgogICAgICA8dGV4dCB4PSI0MDgiIHk9IjU1NSIgZmlsbD0iIzRmNWQ3NSIgZm9udC1zaXplPSI4IiBmb250LWZhbWlseT0iJ0dlaXN0IE1vbm8nLCB1aS1tb25vc3BhY2UsIG1vbm9zcGFjZSIgbGV0dGVyLXNwYWNpbmc9IjAuMDZlbSI+T1VUUFVUPC90ZXh0PgogICAgPC9zdmc+");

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
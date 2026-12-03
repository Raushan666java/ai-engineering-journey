"use strict";
(self["webpackChunksite"] = self["webpackChunksite"] || []).push([["82052"], {
45719(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  metadata: () => (/* reexport */ site_docs_courses_system_design_visual_notes_md_901_namespaceObject),
  "default": () => (/* binding */ MDXContent),
  frontMatter: () => (/* binding */ frontMatter),
  contentTitle: () => (/* binding */ contentTitle),
  toc: () => (/* binding */ toc),
  assets: () => (/* binding */ assets)
});

;// CONCATENATED MODULE: ./.docusaurus/docusaurus-plugin-content-docs/default/site-docs-courses-system-design-visual-notes-md-901.json
var site_docs_courses_system_design_visual_notes_md_901_namespaceObject = JSON.parse('{"id":"courses/system-design/visual-notes","title":"Visual Notes - System Design","description":"Visual notes - System Design. One diagram, the full picture: glance at it before the first chapter and again before the exam or interview.","source":"@site/docs/courses/system-design/visual-notes.md","sourceDirName":"courses/system-design","slug":"/system-design/visual-notes","permalink":"/ai-engineering-journey/system-design/visual-notes","draft":false,"unlisted":false,"editUrl":"https://github.com/Raushan666java/ai-engineering-journey/tree/main/site/docs/docs/courses/system-design/visual-notes.md","tags":[],"version":"current","lastUpdatedAt":1796214225000,"sidebarPosition":0,"frontMatter":{"id":"visual-notes","slug":"/system-design/visual-notes","title":"Visual Notes - System Design","sidebar_label":"Visual Notes","sidebar_position":0,"description":"Visual notes - System Design. One diagram, the full picture: glance at it before the first chapter and again before the exam or interview."},"sidebar":"course-system-design","next":{"title":"Chapter 1: Introduction to System Design","permalink":"/ai-engineering-journey/system-design/01-introduction"}}')
// EXTERNAL MODULE: ./node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(74848);
// EXTERNAL MODULE: ./node_modules/@mdx-js/react/lib/index.js
var lib = __webpack_require__(28453);
;// CONCATENATED MODULE: ./docs/courses/system-design/visual-notes.md


const frontMatter = {
	id: 'visual-notes',
	slug: '/system-design/visual-notes',
	title: 'Visual Notes - System Design',
	sidebar_label: 'Visual Notes',
	sidebar_position: 0,
	description: 'Visual notes - System Design. One diagram, the full picture: glance at it before the first chapter and again before the exam or interview.'
};
const contentTitle = 'Visual Notes - System Design';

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
        id: "visual-notes---system-design",
        children: "Visual Notes - System Design"
      })
    }), "\n", (0,jsx_runtime.jsxs)(_components.blockquote, {
      children: ["\n", (0,jsx_runtime.jsx)(_components.p, {
        children: "One diagram, the whole course. Read it before chapter one, then again the week before the paper or interview."
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: (0,jsx_runtime.jsx)(_components.img, {
        alt: "A request path from client through CDN, load balancer and API to cache and database",
        src: (__webpack_require__(7128)/* ["default"] */.A) + "",
        width: "1000",
        height: "600"
      })
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "what-the-diagram-shows",
      children: "What the diagram shows"
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "Every system design answer is this diagram with different numbers. The client asks for bytes, the CDN answers most of them without touching your servers, the load balancer picks a healthy instance, the API service holds no state so it can be copied, the cache answers the repeated question, and the database is the only place that must be right. Interviewers grade you on knowing which box fails first and what the system does when it does."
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
7128(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.d(__webpack_exports__, {
  A: () => (__rspack_default_export)
});
/* export default */ const __rspack_default_export = ("data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTAwMCA2MDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgcm9sZT0iaW1nIiBhcmlhLWxhYmVsbGVkYnk9InN5c3RlbS1kZXNpZ24tcmVxdWVzdC1wYXRoLXRpdGxlIHN5c3RlbS1kZXNpZ24tcmVxdWVzdC1wYXRoLWRlc2MiPgogICAgICA8dGl0bGUgaWQ9InN5c3RlbS1kZXNpZ24tcmVxdWVzdC1wYXRoLXRpdGxlIj5PbmUgcmVxdWVzdCwgZW5kIHRvIGVuZDwvdGl0bGU+CiAgICAgIDxkZXNjIGlkPSJzeXN0ZW0tZGVzaWduLXJlcXVlc3QtcGF0aC1kZXNjIj5BIHJlcXVlc3QgcGF0aDogY2xpZW50IHRvIENETiB0byBsb2FkIGJhbGFuY2VyIHRvIEFQSSBzZXJ2aWNlLCB3aGljaCByZWFkcyBhIGNhY2hlIGJlZm9yZSBmYWxsaW5nIHRocm91Z2ggdG8gdGhlIGRhdGFiYXNlLjwvZGVzYz4KICAgICAgPGRlZnM+CiAgICAgICAgPG1hcmtlciBpZD0ic3lzdGVtLWRlc2lnbi1yZXF1ZXN0LXBhdGgtYXJyb3ciIG1hcmtlcldpZHRoPSI4IiBtYXJrZXJIZWlnaHQ9IjYiIHJlZlg9IjciIHJlZlk9IjMiIG9yaWVudD0iYXV0byI+PHBvbHlnb24gcG9pbnRzPSIwIDAsIDggMywgMCA2IiBmaWxsPSIjNGY1ZDc1Ii8+PC9tYXJrZXI+CiAgICAgICAgPG1hcmtlciBpZD0ic3lzdGVtLWRlc2lnbi1yZXF1ZXN0LXBhdGgtYXJyb3ctYWNjZW50IiBtYXJrZXJXaWR0aD0iOCIgbWFya2VySGVpZ2h0PSI2IiByZWZYPSI3IiByZWZZPSIzIiBvcmllbnQ9ImF1dG8iPjxwb2x5Z29uIHBvaW50cz0iMCAwLCA4IDMsIDAgNiIgZmlsbD0iIzJlODU1NSIvPjwvbWFya2VyPgogICAgICAgIDxtYXJrZXIgaWQ9InN5c3RlbS1kZXNpZ24tcmVxdWVzdC1wYXRoLWFycm93LWxpbmsiIG1hcmtlcldpZHRoPSI4IiBtYXJrZXJIZWlnaHQ9IjYiIHJlZlg9IjciIHJlZlk9IjMiIG9yaWVudD0iYXV0byI+PHBvbHlnb24gcG9pbnRzPSIwIDAsIDggMywgMCA2IiBmaWxsPSIjMmU1YWE4Ii8+PC9tYXJrZXI+CiAgICAgIDwvZGVmcz4KCiAgICAgIDxyZWN0IHdpZHRoPSIxMDAwIiBoZWlnaHQ9IjYwMCIgZmlsbD0iI2ZmZmZmZiIvPgoKICAgICAgPGxpbmUgeDE9IjIzNiIgeTE9IjE3OCIgeDI9IjI5NCIgeTI9IjE3OCIgc3Ryb2tlPSIjNGY1ZDc1IiBzdHJva2Utd2lkdGg9IjEiIG1hcmtlci1lbmQ9InVybCgjc3lzdGVtLWRlc2lnbi1yZXF1ZXN0LXBhdGgtYXJyb3cpIi8+CiAgICAgIDxyZWN0IHg9IjI0OCIgeT0iMTU2IiB3aWR0aD0iNDAiIGhlaWdodD0iMTIiIGZpbGw9IiNmZmZmZmYiLz4KICAgICAgPHRleHQgeD0iMjY4IiB5PSIxNjUiIGZpbGw9IiM0ZjVkNzUiIGZvbnQtc2l6ZT0iOCIgZm9udC1mYW1pbHk9IidHZWlzdCBNb25vJywgdWktbW9ub3NwYWNlLCBtb25vc3BhY2UiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGxldHRlci1zcGFjaW5nPSIwLjA2ZW0iPkhUVFBTPC90ZXh0PgogICAgICA8bGluZSB4MT0iNDY4IiB5MT0iMTc4IiB4Mj0iNTI2IiB5Mj0iMTc4IiBzdHJva2U9IiM0ZjVkNzUiIHN0cm9rZS13aWR0aD0iMSIgbWFya2VyLWVuZD0idXJsKCNzeXN0ZW0tZGVzaWduLXJlcXVlc3QtcGF0aC1hcnJvdykiLz4KICAgICAgPHJlY3QgeD0iNDc0IiB5PSIxNTYiIHdpZHRoPSI1MiIgaGVpZ2h0PSIxMiIgZmlsbD0iI2ZmZmZmZiIvPgogICAgICA8dGV4dCB4PSI1MDAiIHk9IjE2NSIgZmlsbD0iIzRmNWQ3NSIgZm9udC1zaXplPSI4IiBmb250LWZhbWlseT0iJ0dlaXN0IE1vbm8nLCB1aS1tb25vc3BhY2UsIG1vbm9zcGFjZSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgbGV0dGVyLXNwYWNpbmc9IjAuMDZlbSI+Rk9SV0FSRDwvdGV4dD4KICAgICAgPGxpbmUgeDE9IjcwMCIgeTE9IjE3OCIgeDI9Ijc1OCIgeTI9IjE3OCIgc3Ryb2tlPSIjNGY1ZDc1IiBzdHJva2Utd2lkdGg9IjEiIG1hcmtlci1lbmQ9InVybCgjc3lzdGVtLWRlc2lnbi1yZXF1ZXN0LXBhdGgtYXJyb3cpIi8+CiAgICAgIDxyZWN0IHg9IjcxMiIgeT0iMTU2IiB3aWR0aD0iNDAiIGhlaWdodD0iMTIiIGZpbGw9IiNmZmZmZmYiLz4KICAgICAgPHRleHQgeD0iNzMyIiB5PSIxNjUiIGZpbGw9IiM0ZjVkNzUiIGZvbnQtc2l6ZT0iOCIgZm9udC1mYW1pbHk9IidHZWlzdCBNb25vJywgdWktbW9ub3NwYWNlLCBtb25vc3BhY2UiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGxldHRlci1zcGFjaW5nPSIwLjA2ZW0iPlJPVVRFPC90ZXh0PgogICAgICA8cGF0aCBkPSJNIDg0OCAyMjQgTCA4NDggMjUyIFEgODQ4IDI1MiA4NDggMjUyIEwgMzg0IDI1MiBRIDM4NCAyNTIgMzg0IDI1MiBMIDM4NCAyNzQiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzRmNWQ3NSIgc3Ryb2tlLXdpZHRoPSIxIiBtYXJrZXItZW5kPSJ1cmwoI3N5c3RlbS1kZXNpZ24tcmVxdWVzdC1wYXRoLWFycm93KSIvPgogICAgICA8bGluZSB4MT0iNDY4IiB5MT0iMzI2IiB4Mj0iNTI2IiB5Mj0iMzI2IiBzdHJva2U9IiM0ZjVkNzUiIHN0cm9rZS13aWR0aD0iMSIgbWFya2VyLWVuZD0idXJsKCNzeXN0ZW0tZGVzaWduLXJlcXVlc3QtcGF0aC1hcnJvdykiLz4KICAgICAgPHJlY3QgeD0iNjgiIHk9IjEzMiIgd2lkdGg9IjE2OCIgaGVpZ2h0PSI5MiIgcng9IjYiIGZpbGw9InJnYmEoNzksOTMsMTE3LDAuMTApIiBzdHJva2U9IiM3YTgzOTkiIHN0cm9rZS13aWR0aD0iMSIvPgogICAgICA8dGV4dCB4PSI4NCIgeT0iMTUyIiBmaWxsPSIjNGY1ZDc1IiBmb250LXNpemU9IjciIGZvbnQtd2VpZ2h0PSI2MDAiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiBsZXR0ZXItc3BhY2luZz0iMC4xNmVtIj5FREdFPC90ZXh0PgogICAgICA8dGV4dCB4PSI4NCIgeT0iMTgyIiBmaWxsPSIjMWExYjIzIiBmb250LXNpemU9IjE0IiBmb250LXdlaWdodD0iNjAwIiBmb250LWZhbWlseT0iJ0dlaXN0Jywgc3lzdGVtLXVpLCAtYXBwbGUtc3lzdGVtLCAnU2Vnb2UgVUknLCBSb2JvdG8sIHNhbnMtc2VyaWYiPkNsaWVudDwvdGV4dD4KICAgICAgPHRleHQgeD0iODQiIHk9IjIwMCIgZmlsbD0iIzRmNWQ3NSIgZm9udC1zaXplPSI4IiBmb250LWZhbWlseT0iJ0dlaXN0IE1vbm8nLCB1aS1tb25vc3BhY2UsIG1vbm9zcGFjZSIgbGV0dGVyLXNwYWNpbmc9IjAuMDRlbSI+YnJvd3NlciBvciBhcHA8L3RleHQ+CiAgICAgIDxyZWN0IHg9IjMwMCIgeT0iMTMyIiB3aWR0aD0iMTY4IiBoZWlnaHQ9IjkyIiByeD0iNiIgZmlsbD0icmdiYSgyNiwyNywzNSwwLjAzKSIgc3Ryb2tlPSJyZ2JhKDI2LDI3LDM1LDAuMzApIiBzdHJva2Utd2lkdGg9IjEiLz4KICAgICAgPHRleHQgeD0iMzE2IiB5PSIxNTIiIGZpbGw9IiM0ZjVkNzUiIGZvbnQtc2l6ZT0iNyIgZm9udC13ZWlnaHQ9IjYwMCIgZm9udC1mYW1pbHk9IidHZWlzdCBNb25vJywgdWktbW9ub3NwYWNlLCBtb25vc3BhY2UiIGxldHRlci1zcGFjaW5nPSIwLjE2ZW0iPkVER0U8L3RleHQ+CiAgICAgIDx0ZXh0IHg9IjMxNiIgeT0iMTgyIiBmaWxsPSIjMWExYjIzIiBmb250LXNpemU9IjE0IiBmb250LXdlaWdodD0iNjAwIiBmb250LWZhbWlseT0iJ0dlaXN0Jywgc3lzdGVtLXVpLCAtYXBwbGUtc3lzdGVtLCAnU2Vnb2UgVUknLCBSb2JvdG8sIHNhbnMtc2VyaWYiPkNETjwvdGV4dD4KICAgICAgPHRleHQgeD0iMzE2IiB5PSIyMDAiIGZpbGw9IiM0ZjVkNzUiIGZvbnQtc2l6ZT0iOCIgZm9udC1mYW1pbHk9IidHZWlzdCBNb25vJywgdWktbW9ub3NwYWNlLCBtb25vc3BhY2UiIGxldHRlci1zcGFjaW5nPSIwLjA0ZW0iPnN0YXRpYyAtIGNhY2hlZCBhdCBlZGdlPC90ZXh0PgogICAgICA8cmVjdCB4PSI1MzIiIHk9IjEzMiIgd2lkdGg9IjE2OCIgaGVpZ2h0PSI5MiIgcng9IjYiIGZpbGw9IiNmZmZmZmYiIHN0cm9rZT0iIzFhMWIyMyIgc3Ryb2tlLXdpZHRoPSIxIi8+CiAgICAgIDx0ZXh0IHg9IjU0OCIgeT0iMTUyIiBmaWxsPSIjNGY1ZDc1IiBmb250LXNpemU9IjciIGZvbnQtd2VpZ2h0PSI2MDAiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiBsZXR0ZXItc3BhY2luZz0iMC4xNmVtIj5FTlRSWTwvdGV4dD4KICAgICAgPHRleHQgeD0iNTQ4IiB5PSIxODIiIGZpbGw9IiMxYTFiMjMiIGZvbnQtc2l6ZT0iMTQiIGZvbnQtd2VpZ2h0PSI2MDAiIGZvbnQtZmFtaWx5PSInR2Vpc3QnLCBzeXN0ZW0tdWksIC1hcHBsZS1zeXN0ZW0sICdTZWdvZSBVSScsIFJvYm90bywgc2Fucy1zZXJpZiI+TG9hZCBiYWxhbmNlcjwvdGV4dD4KICAgICAgPHRleHQgeD0iNTQ4IiB5PSIyMDAiIGZpbGw9IiM0ZjVkNzUiIGZvbnQtc2l6ZT0iOCIgZm9udC1mYW1pbHk9IidHZWlzdCBNb25vJywgdWktbW9ub3NwYWNlLCBtb25vc3BhY2UiIGxldHRlci1zcGFjaW5nPSIwLjA0ZW0iPmhlYWx0aCBjaGVja3M8L3RleHQ+CiAgICAgIDxyZWN0IHg9Ijc2NCIgeT0iMTMyIiB3aWR0aD0iMTY4IiBoZWlnaHQ9IjkyIiByeD0iNiIgZmlsbD0icmdiYSg0NiwxMzMsODUsMC4wOCkiIHN0cm9rZT0iIzJlODU1NSIgc3Ryb2tlLXdpZHRoPSIxLjIiLz4KICAgICAgPHRleHQgeD0iNzgwIiB5PSIxNTIiIGZpbGw9IiMyZTg1NTUiIGZvbnQtc2l6ZT0iNyIgZm9udC13ZWlnaHQ9IjYwMCIgZm9udC1mYW1pbHk9IidHZWlzdCBNb25vJywgdWktbW9ub3NwYWNlLCBtb25vc3BhY2UiIGxldHRlci1zcGFjaW5nPSIwLjE2ZW0iPkNPUkU8L3RleHQ+CiAgICAgIDx0ZXh0IHg9Ijc4MCIgeT0iMTgyIiBmaWxsPSIjMWExYjIzIiBmb250LXNpemU9IjE0IiBmb250LXdlaWdodD0iNjAwIiBmb250LWZhbWlseT0iJ0dlaXN0Jywgc3lzdGVtLXVpLCAtYXBwbGUtc3lzdGVtLCAnU2Vnb2UgVUknLCBSb2JvdG8sIHNhbnMtc2VyaWYiPkFQSSBzZXJ2aWNlPC90ZXh0PgogICAgICA8dGV4dCB4PSI3ODAiIHk9IjIwMCIgZmlsbD0iIzJlODU1NSIgZm9udC1zaXplPSI4IiBmb250LWZhbWlseT0iJ0dlaXN0IE1vbm8nLCB1aS1tb25vc3BhY2UsIG1vbm9zcGFjZSIgbGV0dGVyLXNwYWNpbmc9IjAuMDRlbSI+c3RhdGVsZXNzIC0gc2NhbGVzIG91dDwvdGV4dD4KICAgICAgPHJlY3QgeD0iMzAwIiB5PSIyODAiIHdpZHRoPSIxNjgiIGhlaWdodD0iOTIiIHJ4PSI2IiBmaWxsPSJyZ2JhKDI2LDI3LDM1LDAuMDUpIiBzdHJva2U9IiM0ZjVkNzUiIHN0cm9rZS13aWR0aD0iMSIvPgogICAgICA8dGV4dCB4PSIzMTYiIHk9IjMwMCIgZmlsbD0iIzRmNWQ3NSIgZm9udC1zaXplPSI3IiBmb250LXdlaWdodD0iNjAwIiBmb250LWZhbWlseT0iJ0dlaXN0IE1vbm8nLCB1aS1tb25vc3BhY2UsIG1vbm9zcGFjZSIgbGV0dGVyLXNwYWNpbmc9IjAuMTZlbSI+RkFTVCBQQVRIPC90ZXh0PgogICAgICA8dGV4dCB4PSIzMTYiIHk9IjMzMCIgZmlsbD0iIzFhMWIyMyIgZm9udC1zaXplPSIxNCIgZm9udC13ZWlnaHQ9IjYwMCIgZm9udC1mYW1pbHk9IidHZWlzdCcsIHN5c3RlbS11aSwgLWFwcGxlLXN5c3RlbSwgJ1NlZ29lIFVJJywgUm9ib3RvLCBzYW5zLXNlcmlmIj5DYWNoZTwvdGV4dD4KICAgICAgPHRleHQgeD0iMzE2IiB5PSIzNDgiIGZpbGw9IiM0ZjVkNzUiIGZvbnQtc2l6ZT0iOCIgZm9udC1mYW1pbHk9IidHZWlzdCBNb25vJywgdWktbW9ub3NwYWNlLCBtb25vc3BhY2UiIGxldHRlci1zcGFjaW5nPSIwLjA0ZW0iPnJlZGlzIC0gaGl0IGJlZm9yZSBEQjwvdGV4dD4KICAgICAgPHJlY3QgeD0iNTMyIiB5PSIyODAiIHdpZHRoPSIxNjgiIGhlaWdodD0iOTIiIHJ4PSI2IiBmaWxsPSJyZ2JhKDI2LDI3LDM1LDAuMDUpIiBzdHJva2U9IiM0ZjVkNzUiIHN0cm9rZS13aWR0aD0iMSIvPgogICAgICA8dGV4dCB4PSI1NDgiIHk9IjMwMCIgZmlsbD0iIzRmNWQ3NSIgZm9udC1zaXplPSI3IiBmb250LXdlaWdodD0iNjAwIiBmb250LWZhbWlseT0iJ0dlaXN0IE1vbm8nLCB1aS1tb25vc3BhY2UsIG1vbm9zcGFjZSIgbGV0dGVyLXNwYWNpbmc9IjAuMTZlbSI+VFJVVEg8L3RleHQ+CiAgICAgIDx0ZXh0IHg9IjU0OCIgeT0iMzMwIiBmaWxsPSIjMWExYjIzIiBmb250LXNpemU9IjE0IiBmb250LXdlaWdodD0iNjAwIiBmb250LWZhbWlseT0iJ0dlaXN0Jywgc3lzdGVtLXVpLCAtYXBwbGUtc3lzdGVtLCAnU2Vnb2UgVUknLCBSb2JvdG8sIHNhbnMtc2VyaWYiPkRhdGFiYXNlPC90ZXh0PgogICAgICA8dGV4dCB4PSI1NDgiIHk9IjM0OCIgZmlsbD0iIzRmNWQ3NSIgZm9udC1zaXplPSI4IiBmb250LWZhbWlseT0iJ0dlaXN0IE1vbm8nLCB1aS1tb25vc3BhY2UsIG1vbm9zcGFjZSIgbGV0dGVyLXNwYWNpbmc9IjAuMDRlbSI+cHJpbWFyeSArIHJlcGxpY2FzPC90ZXh0PgoKICAgICAgPGxpbmUgeDE9IjgwIiB5MT0iNTI4IiB4Mj0iOTIwIiB5Mj0iNTI4IiBzdHJva2U9InJnYmEoMjYsMjcsMzUsMC4wOCkiIHN0cm9rZS13aWR0aD0iMSIvPgogICAgICA8dGV4dCB4PSI4MCIgeT0iNTU2IiBmaWxsPSIjN2E4Mzk5IiBmb250LXNpemU9IjgiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiBsZXR0ZXItc3BhY2luZz0iMC4xNGVtIj5MRUdFTkQ8L3RleHQ+CiAgICAgIDxyZWN0IHg9IjE1NiIgeT0iNTQ2IiB3aWR0aD0iMTYiIGhlaWdodD0iMTIiIHJ4PSIyIiBmaWxsPSJyZ2JhKDQ2LDEzMyw4NSwwLjA4KSIgc3Ryb2tlPSIjMmU4NTU1IiBzdHJva2Utd2lkdGg9IjEiLz4KICAgICAgPHRleHQgeD0iMTgwIiB5PSI1NTUiIGZpbGw9IiM0ZjVkNzUiIGZvbnQtc2l6ZT0iOCIgZm9udC1mYW1pbHk9IidHZWlzdCBNb25vJywgdWktbW9ub3NwYWNlLCBtb25vc3BhY2UiIGxldHRlci1zcGFjaW5nPSIwLjA2ZW0iPlRIRSBDT01QT05FTlQgWU9VIERFU0lHTjwvdGV4dD4KICAgICAgPHJlY3QgeD0iMzMyIiB5PSI1NDYiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxMiIgcng9IjIiIGZpbGw9InJnYmEoMjYsMjcsMzUsMC4wNSkiIHN0cm9rZT0iIzRmNWQ3NSIgc3Ryb2tlLXdpZHRoPSIxIi8+CiAgICAgIDx0ZXh0IHg9IjM1NiIgeT0iNTU1IiBmaWxsPSIjNGY1ZDc1IiBmb250LXNpemU9IjgiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiBsZXR0ZXItc3BhY2luZz0iMC4wNmVtIj5TVEFURTwvdGV4dD4KICAgICAgPHJlY3QgeD0iNDEyIiB5PSI1NDYiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxMiIgcng9IjIiIGZpbGw9InJnYmEoMjYsMjcsMzUsMC4wMykiIHN0cm9rZT0icmdiYSgyNiwyNywzNSwwLjMwKSIgc3Ryb2tlLXdpZHRoPSIxIi8+CiAgICAgIDx0ZXh0IHg9IjQzNiIgeT0iNTU1IiBmaWxsPSIjNGY1ZDc1IiBmb250LXNpemU9IjgiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiBsZXR0ZXItc3BhY2luZz0iMC4wNmVtIj5USElSRCBQQVJUWTwvdGV4dD4KICAgICAgPHJlY3QgeD0iNTI0IiB5PSI1NDYiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxMiIgcng9IjIiIGZpbGw9InJnYmEoNzksOTMsMTE3LDAuMTApIiBzdHJva2U9IiM3YTgzOTkiIHN0cm9rZS13aWR0aD0iMSIvPgogICAgICA8dGV4dCB4PSI1NDgiIHk9IjU1NSIgZmlsbD0iIzRmNWQ3NSIgZm9udC1zaXplPSI4IiBmb250LWZhbWlseT0iJ0dlaXN0IE1vbm8nLCB1aS1tb25vc3BhY2UsIG1vbm9zcGFjZSIgbGV0dGVyLXNwYWNpbmc9IjAuMDZlbSI+VVNFUjwvdGV4dD4KICAgIDwvc3ZnPg==");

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
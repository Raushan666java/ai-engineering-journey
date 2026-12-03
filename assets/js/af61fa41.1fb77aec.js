"use strict";
(self["webpackChunksite"] = self["webpackChunksite"] || []).push([["90760"], {
89192(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  metadata: () => (/* reexport */ site_docs_courses_oop_cpp_visual_notes_md_af6_namespaceObject),
  "default": () => (/* binding */ MDXContent),
  frontMatter: () => (/* binding */ frontMatter),
  contentTitle: () => (/* binding */ contentTitle),
  toc: () => (/* binding */ toc),
  assets: () => (/* binding */ assets)
});

;// CONCATENATED MODULE: ./.docusaurus/docusaurus-plugin-content-docs/default/site-docs-courses-oop-cpp-visual-notes-md-af6.json
var site_docs_courses_oop_cpp_visual_notes_md_af6_namespaceObject = JSON.parse('{"id":"courses/oop-cpp/visual-notes","title":"Visual Notes - Object-Oriented Programming in C++","description":"Visual notes - Object-Oriented Programming in C++. One diagram, the full picture: glance at it before the first chapter and again before the exam or interview.","source":"@site/docs/courses/oop-cpp/visual-notes.md","sourceDirName":"courses/oop-cpp","slug":"/oop-cpp/visual-notes","permalink":"/ai-engineering-journey/oop-cpp/visual-notes","draft":false,"unlisted":false,"editUrl":"https://github.com/Raushan666java/ai-engineering-journey/tree/main/site/docs/docs/courses/oop-cpp/visual-notes.md","tags":[],"version":"current","lastUpdatedAt":1796214399000,"sidebarPosition":0,"frontMatter":{"id":"visual-notes","slug":"/oop-cpp/visual-notes","title":"Visual Notes - Object-Oriented Programming in C++","sidebar_label":"Visual Notes","sidebar_position":0,"description":"Visual notes - Object-Oriented Programming in C++. One diagram, the full picture: glance at it before the first chapter and again before the exam or interview."},"sidebar":"course-oop-cpp","next":{"title":"Chapter 1: Introduction to Object-Oriented Programming","permalink":"/ai-engineering-journey/oop-cpp/01-introduction"}}')
// EXTERNAL MODULE: ./node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(74848);
// EXTERNAL MODULE: ./node_modules/@mdx-js/react/lib/index.js
var lib = __webpack_require__(28453);
;// CONCATENATED MODULE: ./docs/courses/oop-cpp/visual-notes.md


const frontMatter = {
	id: 'visual-notes',
	slug: '/oop-cpp/visual-notes',
	title: 'Visual Notes - Object-Oriented Programming in C++',
	sidebar_label: 'Visual Notes',
	sidebar_position: 0,
	description: 'Visual notes - Object-Oriented Programming in C++. One diagram, the full picture: glance at it before the first chapter and again before the exam or interview.'
};
const contentTitle = 'Visual Notes - Object-Oriented Programming in C++';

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
        id: "visual-notes---object-oriented-programming-in-c",
        children: "Visual Notes - Object-Oriented Programming in C++"
      })
    }), "\n", (0,jsx_runtime.jsxs)(_components.blockquote, {
      children: ["\n", (0,jsx_runtime.jsx)(_components.p, {
        children: "One diagram, the whole course. Read it before chapter one, then again the week before the paper or interview."
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: (0,jsx_runtime.jsx)(_components.img, {
        alt: "Six C++ object-oriented topics as cards, with polymorphism as the focal card",
        src: (__webpack_require__(46812)/* ["default"] */.A) + "",
        width: "1000",
        height: "600"
      })
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "what-the-diagram-shows",
      children: "What the diagram shows"
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "C++ object orientation is six ideas that only work together. Classes put state and behaviour in one place, inheritance expresses is-a and immediately creates the slicing trap, polymorphism makes a base pointer call the derived behaviour, templates do the same dispatch at compile time, RAII guarantees cleanup because destructors run, and the STL is the proof that all five compose. Polymorphism is focal because virtual dispatch, the vtable, and the cost of a virtual call are what an interviewer probes first."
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
46812(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.d(__webpack_exports__, {
  A: () => (__rspack_default_export)
});
/* export default */ const __rspack_default_export = ("data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTAwMCA2MDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgcm9sZT0iaW1nIiBhcmlhLWxhYmVsbGVkYnk9Im9vcC1jcHAtcGlsbGFycy10aXRsZSBvb3AtY3BwLXBpbGxhcnMtZGVzYyI+CiAgICAgIDx0aXRsZSBpZD0ib29wLWNwcC1waWxsYXJzLXRpdGxlIj5TaXggaWRlYXMgdGhhdCBob2xkIEMrKyB0b2dldGhlcjwvdGl0bGU+CiAgICAgIDxkZXNjIGlkPSJvb3AtY3BwLXBpbGxhcnMtZGVzYyI+U2l4IHRvcGljczogY2xhc3NlcyBhbmQgb2JqZWN0cywgaW5oZXJpdGFuY2UsIHBvbHltb3JwaGlzbSwgdGVtcGxhdGVzLCBSQUlJIGFuZCBleGNlcHRpb25zLCBhbmQgdGhlIFNUTC48L2Rlc2M+CiAgICAgIDxkZWZzPgogICAgICAgIDxtYXJrZXIgaWQ9Im9vcC1jcHAtcGlsbGFycy1hcnJvdyIgbWFya2VyV2lkdGg9IjgiIG1hcmtlckhlaWdodD0iNiIgcmVmWD0iNyIgcmVmWT0iMyIgb3JpZW50PSJhdXRvIj48cG9seWdvbiBwb2ludHM9IjAgMCwgOCAzLCAwIDYiIGZpbGw9IiM0ZjVkNzUiLz48L21hcmtlcj4KICAgICAgICA8bWFya2VyIGlkPSJvb3AtY3BwLXBpbGxhcnMtYXJyb3ctYWNjZW50IiBtYXJrZXJXaWR0aD0iOCIgbWFya2VySGVpZ2h0PSI2IiByZWZYPSI3IiByZWZZPSIzIiBvcmllbnQ9ImF1dG8iPjxwb2x5Z29uIHBvaW50cz0iMCAwLCA4IDMsIDAgNiIgZmlsbD0iIzJlODU1NSIvPjwvbWFya2VyPgogICAgICAgIDxtYXJrZXIgaWQ9Im9vcC1jcHAtcGlsbGFycy1hcnJvdy1saW5rIiBtYXJrZXJXaWR0aD0iOCIgbWFya2VySGVpZ2h0PSI2IiByZWZYPSI3IiByZWZZPSIzIiBvcmllbnQ9ImF1dG8iPjxwb2x5Z29uIHBvaW50cz0iMCAwLCA4IDMsIDAgNiIgZmlsbD0iIzJlNWFhOCIvPjwvbWFya2VyPgogICAgICA8L2RlZnM+CgogICAgICA8cmVjdCB3aWR0aD0iMTAwMCIgaGVpZ2h0PSI2MDAiIGZpbGw9IiNmZmZmZmYiLz4KCiAgICAgIDxyZWN0IHg9IjEwOCIgeT0iMTI4IiB3aWR0aD0iMjQwIiBoZWlnaHQ9IjEyOCIgcng9IjYiIGZpbGw9IiNmZmZmZmYiIHN0cm9rZT0icmdiYSgyNiwyNywzNSwwLjEyKSIgc3Ryb2tlLXdpZHRoPSIxIi8+CiAgICAgIDx0ZXh0IHg9IjEyNCIgeT0iMTUyIiBmaWxsPSIjN2E4Mzk5IiBmb250LXNpemU9IjciIGZvbnQtd2VpZ2h0PSI2MDAiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiBsZXR0ZXItc3BhY2luZz0iMC4xNmVtIj5UT1BJQyAxPC90ZXh0PgogICAgICA8dGV4dCB4PSIxMjQiIHk9IjE3NiIgZmlsbD0iIzFhMWIyMyIgZm9udC1zaXplPSIxNCIgZm9udC13ZWlnaHQ9IjYwMCIgZm9udC1mYW1pbHk9IidHZWlzdCcsIHN5c3RlbS11aSwgLWFwcGxlLXN5c3RlbSwgJ1NlZ29lIFVJJywgUm9ib3RvLCBzYW5zLXNlcmlmIj5DbGFzc2VzICsgb2JqZWN0czwvdGV4dD4KICAgICAgPHRleHQgeD0iMTI0IiB5PSIxOTYiIGZpbGw9IiM0ZjVkNzUiIGZvbnQtc2l6ZT0iOCIgZm9udC1mYW1pbHk9IidHZWlzdCBNb25vJywgdWktbW9ub3NwYWNlLCBtb25vc3BhY2UiIGxldHRlci1zcGFjaW5nPSIwLjA0ZW0iPnN0YXRlIGFuZCBiZWhhdmlvdXIgaW4gb25lIHR5cGU8L3RleHQ+CiAgICAgIDxyZWN0IHg9IjM4MCIgeT0iMTI4IiB3aWR0aD0iMjQwIiBoZWlnaHQ9IjEyOCIgcng9IjYiIGZpbGw9IiNmZmZmZmYiIHN0cm9rZT0icmdiYSgyNiwyNywzNSwwLjEyKSIgc3Ryb2tlLXdpZHRoPSIxIi8+CiAgICAgIDx0ZXh0IHg9IjM5NiIgeT0iMTUyIiBmaWxsPSIjN2E4Mzk5IiBmb250LXNpemU9IjciIGZvbnQtd2VpZ2h0PSI2MDAiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiBsZXR0ZXItc3BhY2luZz0iMC4xNmVtIj5UT1BJQyAyPC90ZXh0PgogICAgICA8dGV4dCB4PSIzOTYiIHk9IjE3NiIgZmlsbD0iIzFhMWIyMyIgZm9udC1zaXplPSIxNCIgZm9udC13ZWlnaHQ9IjYwMCIgZm9udC1mYW1pbHk9IidHZWlzdCcsIHN5c3RlbS11aSwgLWFwcGxlLXN5c3RlbSwgJ1NlZ29lIFVJJywgUm9ib3RvLCBzYW5zLXNlcmlmIj5Jbmhlcml0YW5jZTwvdGV4dD4KICAgICAgPHRleHQgeD0iMzk2IiB5PSIxOTYiIGZpbGw9IiM0ZjVkNzUiIGZvbnQtc2l6ZT0iOCIgZm9udC1mYW1pbHk9IidHZWlzdCBNb25vJywgdWktbW9ub3NwYWNlLCBtb25vc3BhY2UiIGxldHRlci1zcGFjaW5nPSIwLjA0ZW0iPmlzLWEsIGFuZCB0aGUgc2xpY2luZyB0cmFwPC90ZXh0PgogICAgICA8cmVjdCB4PSI2NTIiIHk9IjEyOCIgd2lkdGg9IjI0MCIgaGVpZ2h0PSIxMjgiIHJ4PSI2IiBmaWxsPSJyZ2JhKDQ2LDEzMyw4NSwwLjA4KSIgc3Ryb2tlPSIjMmU4NTU1IiBzdHJva2Utd2lkdGg9IjEuMiIvPgogICAgICA8dGV4dCB4PSI2NjgiIHk9IjE1MiIgZmlsbD0iIzJlODU1NSIgZm9udC1zaXplPSI3IiBmb250LXdlaWdodD0iNjAwIiBmb250LWZhbWlseT0iJ0dlaXN0IE1vbm8nLCB1aS1tb25vc3BhY2UsIG1vbm9zcGFjZSIgbGV0dGVyLXNwYWNpbmc9IjAuMTZlbSI+VE9QSUMgMzwvdGV4dD4KICAgICAgPHRleHQgeD0iNjY4IiB5PSIxNzYiIGZpbGw9IiMxYTFiMjMiIGZvbnQtc2l6ZT0iMTQiIGZvbnQtd2VpZ2h0PSI2MDAiIGZvbnQtZmFtaWx5PSInR2Vpc3QnLCBzeXN0ZW0tdWksIC1hcHBsZS1zeXN0ZW0sICdTZWdvZSBVSScsIFJvYm90bywgc2Fucy1zZXJpZiI+UG9seW1vcnBoaXNtPC90ZXh0PgogICAgICA8dGV4dCB4PSI2NjgiIHk9IjE5NiIgZmlsbD0iIzRmNWQ3NSIgZm9udC1zaXplPSI4IiBmb250LWZhbWlseT0iJ0dlaXN0IE1vbm8nLCB1aS1tb25vc3BhY2UsIG1vbm9zcGFjZSIgbGV0dGVyLXNwYWNpbmc9IjAuMDRlbSI+dmlydHVhbCBkaXNwYXRjaCB0aHJvdWdoIGEgYmFzZSBwb2ludGVyPC90ZXh0PgogICAgICA8cmVjdCB4PSIxMDgiIHk9IjI4NCIgd2lkdGg9IjI0MCIgaGVpZ2h0PSIxMjgiIHJ4PSI2IiBmaWxsPSIjZmZmZmZmIiBzdHJva2U9InJnYmEoMjYsMjcsMzUsMC4xMikiIHN0cm9rZS13aWR0aD0iMSIvPgogICAgICA8dGV4dCB4PSIxMjQiIHk9IjMwOCIgZmlsbD0iIzdhODM5OSIgZm9udC1zaXplPSI3IiBmb250LXdlaWdodD0iNjAwIiBmb250LWZhbWlseT0iJ0dlaXN0IE1vbm8nLCB1aS1tb25vc3BhY2UsIG1vbm9zcGFjZSIgbGV0dGVyLXNwYWNpbmc9IjAuMTZlbSI+VE9QSUMgNDwvdGV4dD4KICAgICAgPHRleHQgeD0iMTI0IiB5PSIzMzIiIGZpbGw9IiMxYTFiMjMiIGZvbnQtc2l6ZT0iMTQiIGZvbnQtd2VpZ2h0PSI2MDAiIGZvbnQtZmFtaWx5PSInR2Vpc3QnLCBzeXN0ZW0tdWksIC1hcHBsZS1zeXN0ZW0sICdTZWdvZSBVSScsIFJvYm90bywgc2Fucy1zZXJpZiI+VGVtcGxhdGVzPC90ZXh0PgogICAgICA8dGV4dCB4PSIxMjQiIHk9IjM1MiIgZmlsbD0iIzRmNWQ3NSIgZm9udC1zaXplPSI4IiBmb250LWZhbWlseT0iJ0dlaXN0IE1vbm8nLCB1aS1tb25vc3BhY2UsIG1vbm9zcGFjZSIgbGV0dGVyLXNwYWNpbmc9IjAuMDRlbSI+Y29tcGlsZS10aW1lIHBvbHltb3JwaGlzbTwvdGV4dD4KICAgICAgPHJlY3QgeD0iMzgwIiB5PSIyODQiIHdpZHRoPSIyNDAiIGhlaWdodD0iMTI4IiByeD0iNiIgZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJyZ2JhKDI2LDI3LDM1LDAuMTIpIiBzdHJva2Utd2lkdGg9IjEiLz4KICAgICAgPHRleHQgeD0iMzk2IiB5PSIzMDgiIGZpbGw9IiM3YTgzOTkiIGZvbnQtc2l6ZT0iNyIgZm9udC13ZWlnaHQ9IjYwMCIgZm9udC1mYW1pbHk9IidHZWlzdCBNb25vJywgdWktbW9ub3NwYWNlLCBtb25vc3BhY2UiIGxldHRlci1zcGFjaW5nPSIwLjE2ZW0iPlRPUElDIDU8L3RleHQ+CiAgICAgIDx0ZXh0IHg9IjM5NiIgeT0iMzMyIiBmaWxsPSIjMWExYjIzIiBmb250LXNpemU9IjE0IiBmb250LXdlaWdodD0iNjAwIiBmb250LWZhbWlseT0iJ0dlaXN0Jywgc3lzdGVtLXVpLCAtYXBwbGUtc3lzdGVtLCAnU2Vnb2UgVUknLCBSb2JvdG8sIHNhbnMtc2VyaWYiPlJBSUkgKyBleGNlcHRpb25zPC90ZXh0PgogICAgICA8dGV4dCB4PSIzOTYiIHk9IjM1MiIgZmlsbD0iIzRmNWQ3NSIgZm9udC1zaXplPSI4IiBmb250LWZhbWlseT0iJ0dlaXN0IE1vbm8nLCB1aS1tb25vc3BhY2UsIG1vbm9zcGFjZSIgbGV0dGVyLXNwYWNpbmc9IjAuMDRlbSI+ZGVzdHJ1Y3RvcnMgZG8gdGhlIGNsZWFudXA8L3RleHQ+CiAgICAgIDxyZWN0IHg9IjY1MiIgeT0iMjg0IiB3aWR0aD0iMjQwIiBoZWlnaHQ9IjEyOCIgcng9IjYiIGZpbGw9IiNmZmZmZmYiIHN0cm9rZT0icmdiYSgyNiwyNywzNSwwLjEyKSIgc3Ryb2tlLXdpZHRoPSIxIi8+CiAgICAgIDx0ZXh0IHg9IjY2OCIgeT0iMzA4IiBmaWxsPSIjN2E4Mzk5IiBmb250LXNpemU9IjciIGZvbnQtd2VpZ2h0PSI2MDAiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiBsZXR0ZXItc3BhY2luZz0iMC4xNmVtIj5UT1BJQyA2PC90ZXh0PgogICAgICA8dGV4dCB4PSI2NjgiIHk9IjMzMiIgZmlsbD0iIzFhMWIyMyIgZm9udC1zaXplPSIxNCIgZm9udC13ZWlnaHQ9IjYwMCIgZm9udC1mYW1pbHk9IidHZWlzdCcsIHN5c3RlbS11aSwgLWFwcGxlLXN5c3RlbSwgJ1NlZ29lIFVJJywgUm9ib3RvLCBzYW5zLXNlcmlmIj5TVEw8L3RleHQ+CiAgICAgIDx0ZXh0IHg9IjY2OCIgeT0iMzUyIiBmaWxsPSIjNGY1ZDc1IiBmb250LXNpemU9IjgiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiBsZXR0ZXItc3BhY2luZz0iMC4wNGVtIj5jb250YWluZXJzLCBpdGVyYXRvcnMsIGFsZ29yaXRobXM8L3RleHQ+CiAgICAgIDx0ZXh0IHg9IjEwOCIgeT0iNDQ4IiBmaWxsPSIjNGY1ZDc1IiBmb250LXNpemU9IjgiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiBsZXR0ZXItc3BhY2luZz0iMC4wNmVtIj5Qb2x5bW9ycGhpc20gaXMgZm9jYWw6IGl0IGlzIHRoZSBpZGVhIGV2ZXJ5IG90aGVyIHRvcGljIGlzIG1lYXN1cmVkIGFnYWluc3QuPC90ZXh0PgoKICAgICAgPGxpbmUgeDE9IjgwIiB5MT0iNTI4IiB4Mj0iOTIwIiB5Mj0iNTI4IiBzdHJva2U9InJnYmEoMjYsMjcsMzUsMC4wOCkiIHN0cm9rZS13aWR0aD0iMSIvPgogICAgICA8dGV4dCB4PSI4MCIgeT0iNTU2IiBmaWxsPSIjN2E4Mzk5IiBmb250LXNpemU9IjgiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiBsZXR0ZXItc3BhY2luZz0iMC4xNGVtIj5MRUdFTkQ8L3RleHQ+CiAgICAgIDxyZWN0IHg9IjE1NiIgeT0iNTQ2IiB3aWR0aD0iMTYiIGhlaWdodD0iMTIiIHJ4PSIyIiBmaWxsPSJyZ2JhKDQ2LDEzMyw4NSwwLjA4KSIgc3Ryb2tlPSIjMmU4NTU1IiBzdHJva2Utd2lkdGg9IjEiLz4KICAgICAgPHRleHQgeD0iMTgwIiB5PSI1NTUiIGZpbGw9IiM0ZjVkNzUiIGZvbnQtc2l6ZT0iOCIgZm9udC1mYW1pbHk9IidHZWlzdCBNb25vJywgdWktbW9ub3NwYWNlLCBtb25vc3BhY2UiIGxldHRlci1zcGFjaW5nPSIwLjA2ZW0iPlRIRSBDT1JFIElERUE8L3RleHQ+CiAgICAgIDxyZWN0IHg9IjI3NiIgeT0iNTQ2IiB3aWR0aD0iMTYiIGhlaWdodD0iMTIiIHJ4PSIyIiBmaWxsPSIjZmZmZmZmIiBzdHJva2U9IiMxYTFiMjMiIHN0cm9rZS13aWR0aD0iMSIvPgogICAgICA8dGV4dCB4PSIzMDAiIHk9IjU1NSIgZmlsbD0iIzRmNWQ3NSIgZm9udC1zaXplPSI4IiBmb250LWZhbWlseT0iJ0dlaXN0IE1vbm8nLCB1aS1tb25vc3BhY2UsIG1vbm9zcGFjZSIgbGV0dGVyLXNwYWNpbmc9IjAuMDZlbSI+U1VQUE9SVElORyBUT1BJQzwvdGV4dD4KICAgIDwvc3ZnPg==");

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
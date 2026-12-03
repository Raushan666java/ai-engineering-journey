"use strict";
(self["webpackChunksite"] = self["webpackChunksite"] || []).push([["3112"], {
56973(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  metadata: () => (/* reexport */ site_docs_courses_big_data_visual_notes_md_bcc_namespaceObject),
  "default": () => (/* binding */ MDXContent),
  frontMatter: () => (/* binding */ frontMatter),
  contentTitle: () => (/* binding */ contentTitle),
  toc: () => (/* binding */ toc),
  assets: () => (/* binding */ assets)
});

;// CONCATENATED MODULE: ./.docusaurus/docusaurus-plugin-content-docs/default/site-docs-courses-big-data-visual-notes-md-bcc.json
var site_docs_courses_big_data_visual_notes_md_bcc_namespaceObject = JSON.parse('{"id":"courses/big-data/visual-notes","title":"Visual Notes - Big Data","description":"Visual notes - Big Data. One diagram, the full picture: glance at it before the first chapter and again before the exam or interview.","source":"@site/docs/courses/big-data/visual-notes.md","sourceDirName":"courses/big-data","slug":"/big-data/visual-notes","permalink":"/ai-engineering-journey/big-data/visual-notes","draft":false,"unlisted":false,"editUrl":"https://github.com/Raushan666java/ai-engineering-journey/tree/main/site/docs/docs/courses/big-data/visual-notes.md","tags":[],"version":"current","lastUpdatedAt":1796214614000,"sidebarPosition":0,"frontMatter":{"id":"visual-notes","slug":"/big-data/visual-notes","title":"Visual Notes - Big Data","sidebar_label":"Visual Notes","sidebar_position":0,"description":"Visual notes - Big Data. One diagram, the full picture: glance at it before the first chapter and again before the exam or interview."},"sidebar":"course-big-data","next":{"title":"Chapter 1: Introduction to Big Data","permalink":"/ai-engineering-journey/big-data/01-introduction"}}')
// EXTERNAL MODULE: ./node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(74848);
// EXTERNAL MODULE: ./node_modules/@mdx-js/react/lib/index.js
var lib = __webpack_require__(28453);
;// CONCATENATED MODULE: ./docs/courses/big-data/visual-notes.md


const frontMatter = {
	id: 'visual-notes',
	slug: '/big-data/visual-notes',
	title: 'Visual Notes - Big Data',
	sidebar_label: 'Visual Notes',
	sidebar_position: 0,
	description: 'Visual notes - Big Data. One diagram, the full picture: glance at it before the first chapter and again before the exam or interview.'
};
const contentTitle = 'Visual Notes - Big Data';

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
        id: "visual-notes---big-data",
        children: "Visual Notes - Big Data"
      })
    }), "\n", (0,jsx_runtime.jsxs)(_components.blockquote, {
      children: ["\n", (0,jsx_runtime.jsx)(_components.p, {
        children: "One diagram, the whole course. Read it before chapter one, then again the week before the paper or interview."
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: (0,jsx_runtime.jsx)(_components.img, {
        alt: "Five stages from raw data through HDFS, MapReduce and Spark to MLlib",
        src: (__webpack_require__(63464)/* ["default"] */.A) + "",
        width: "1000",
        height: "600"
      })
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "what-the-diagram-shows",
      children: "What the diagram shows"
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "Big data is one pipeline with a storage problem and a compute problem. Sources are too large for one machine, HDFS solves that by splitting files into blocks and replicating them, MapReduce solves the compute by moving code to the data, and Spark replaces the disk-heavy shuffle with an in-memory DAG. MLlib is the same compute pointed at model training. Spark is focal because it is what a job interview means by big data today, and because \"why is Spark faster than MapReduce\" is the question that reveals whether you understand the shuffle."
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
63464(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.d(__webpack_exports__, {
  A: () => (__rspack_default_export)
});
/* export default */ const __rspack_default_export = ("data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTAwMCA2MDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgcm9sZT0iaW1nIiBhcmlhLWxhYmVsbGVkYnk9ImJpZy1kYXRhLXBpcGVsaW5lLXRpdGxlIGJpZy1kYXRhLXBpcGVsaW5lLWRlc2MiPgogICAgICA8dGl0bGUgaWQ9ImJpZy1kYXRhLXBpcGVsaW5lLXRpdGxlIj5Gcm9tIGZpbGVzIHRvIGEgbW9kZWw8L3RpdGxlPgogICAgICA8ZGVzYyBpZD0iYmlnLWRhdGEtcGlwZWxpbmUtZGVzYyI+Rml2ZSBzdGFnZXM6IHJhdyBzb3VyY2VzLCBIREZTIHN0b3JhZ2UsIGRpc3RyaWJ1dGVkIGNvbXB1dGUsIFNwYXJrLCBhbmQgTUxsaWIgZm9yIG1vZGVsbGluZy48L2Rlc2M+CiAgICAgIDxkZWZzPgogICAgICAgIDxtYXJrZXIgaWQ9ImJpZy1kYXRhLXBpcGVsaW5lLWFycm93IiBtYXJrZXJXaWR0aD0iOCIgbWFya2VySGVpZ2h0PSI2IiByZWZYPSI3IiByZWZZPSIzIiBvcmllbnQ9ImF1dG8iPjxwb2x5Z29uIHBvaW50cz0iMCAwLCA4IDMsIDAgNiIgZmlsbD0iIzRmNWQ3NSIvPjwvbWFya2VyPgogICAgICAgIDxtYXJrZXIgaWQ9ImJpZy1kYXRhLXBpcGVsaW5lLWFycm93LWFjY2VudCIgbWFya2VyV2lkdGg9IjgiIG1hcmtlckhlaWdodD0iNiIgcmVmWD0iNyIgcmVmWT0iMyIgb3JpZW50PSJhdXRvIj48cG9seWdvbiBwb2ludHM9IjAgMCwgOCAzLCAwIDYiIGZpbGw9IiMyZTg1NTUiLz48L21hcmtlcj4KICAgICAgICA8bWFya2VyIGlkPSJiaWctZGF0YS1waXBlbGluZS1hcnJvdy1saW5rIiBtYXJrZXJXaWR0aD0iOCIgbWFya2VySGVpZ2h0PSI2IiByZWZYPSI3IiByZWZZPSIzIiBvcmllbnQ9ImF1dG8iPjxwb2x5Z29uIHBvaW50cz0iMCAwLCA4IDMsIDAgNiIgZmlsbD0iIzJlNWFhOCIvPjwvbWFya2VyPgogICAgICA8L2RlZnM+CgogICAgICA8cmVjdCB3aWR0aD0iMTAwMCIgaGVpZ2h0PSI2MDAiIGZpbGw9IiNmZmZmZmYiLz4KCiAgICAgIDxsaW5lIHgxPSIxNTIiIHkxPSIxODgiIHgyPSIxODYiIHkyPSIxODgiIHN0cm9rZT0iIzRmNWQ3NSIgc3Ryb2tlLXdpZHRoPSIxIiBtYXJrZXItZW5kPSJ1cmwoI2JpZy1kYXRhLXBpcGVsaW5lLWFycm93KSIvPgogICAgICA8bGluZSB4MT0iMzc2IiB5MT0iMTg4IiB4Mj0iNDEwIiB5Mj0iMTg4IiBzdHJva2U9IiM0ZjVkNzUiIHN0cm9rZS13aWR0aD0iMSIgbWFya2VyLWVuZD0idXJsKCNiaWctZGF0YS1waXBlbGluZS1hcnJvdykiLz4KICAgICAgPGxpbmUgeDE9IjU2OCIgeTE9IjE4OCIgeDI9IjYwMiIgeTI9IjE4OCIgc3Ryb2tlPSIjNGY1ZDc1IiBzdHJva2Utd2lkdGg9IjEiIG1hcmtlci1lbmQ9InVybCgjYmlnLWRhdGEtcGlwZWxpbmUtYXJyb3cpIi8+CiAgICAgIDxsaW5lIHgxPSI3NzYiIHkxPSIxODgiIHgyPSI4MTAiIHkyPSIxODgiIHN0cm9rZT0iIzRmNWQ3NSIgc3Ryb2tlLXdpZHRoPSIxIiBtYXJrZXItZW5kPSJ1cmwoI2JpZy1kYXRhLXBpcGVsaW5lLWFycm93KSIvPgogICAgICA8cmVjdCB4PSIwIiB5PSIxNDAiIHdpZHRoPSIxNTIiIGhlaWdodD0iOTYiIHJ4PSI2IiBmaWxsPSJyZ2JhKDc5LDkzLDExNywwLjEwKSIgc3Ryb2tlPSIjN2E4Mzk5IiBzdHJva2Utd2lkdGg9IjEiLz4KICAgICAgPHRleHQgeD0iMTYiIHk9IjE2MCIgZmlsbD0iIzRmNWQ3NSIgZm9udC1zaXplPSI3IiBmb250LXdlaWdodD0iNjAwIiBmb250LWZhbWlseT0iJ0dlaXN0IE1vbm8nLCB1aS1tb25vc3BhY2UsIG1vbm9zcGFjZSIgbGV0dGVyLXNwYWNpbmc9IjAuMTZlbSI+U1RBR0UgMTwvdGV4dD4KICAgICAgPHRleHQgeD0iMTYiIHk9IjE5MiIgZmlsbD0iIzFhMWIyMyIgZm9udC1zaXplPSIxNCIgZm9udC13ZWlnaHQ9IjYwMCIgZm9udC1mYW1pbHk9IidHZWlzdCcsIHN5c3RlbS11aSwgLWFwcGxlLXN5c3RlbSwgJ1NlZ29lIFVJJywgUm9ib3RvLCBzYW5zLXNlcmlmIj5Tb3VyY2VzPC90ZXh0PgogICAgICA8dGV4dCB4PSIxNiIgeT0iMjEwIiBmaWxsPSIjNGY1ZDc1IiBmb250LXNpemU9IjgiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiBsZXR0ZXItc3BhY2luZz0iMC4wNGVtIj5sb2dzLCBldmVudHMsIGZpbGVzPC90ZXh0PgogICAgICA8cmVjdCB4PSIxOTIiIHk9IjE0MCIgd2lkdGg9IjE4NCIgaGVpZ2h0PSI5NiIgcng9IjYiIGZpbGw9InJnYmEoMjYsMjcsMzUsMC4wNSkiIHN0cm9rZT0iIzRmNWQ3NSIgc3Ryb2tlLXdpZHRoPSIxIi8+CiAgICAgIDx0ZXh0IHg9IjIwOCIgeT0iMTYwIiBmaWxsPSIjNGY1ZDc1IiBmb250LXNpemU9IjciIGZvbnQtd2VpZ2h0PSI2MDAiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiBsZXR0ZXItc3BhY2luZz0iMC4xNmVtIj5TVEFHRSAyPC90ZXh0PgogICAgICA8dGV4dCB4PSIyMDgiIHk9IjE5MiIgZmlsbD0iIzFhMWIyMyIgZm9udC1zaXplPSIxNCIgZm9udC13ZWlnaHQ9IjYwMCIgZm9udC1mYW1pbHk9IidHZWlzdCcsIHN5c3RlbS11aSwgLWFwcGxlLXN5c3RlbSwgJ1NlZ29lIFVJJywgUm9ib3RvLCBzYW5zLXNlcmlmIj5IREZTPC90ZXh0PgogICAgICA8dGV4dCB4PSIyMDgiIHk9IjIxMCIgZmlsbD0iIzRmNWQ3NSIgZm9udC1zaXplPSI4IiBmb250LWZhbWlseT0iJ0dlaXN0IE1vbm8nLCB1aS1tb25vc3BhY2UsIG1vbm9zcGFjZSIgbGV0dGVyLXNwYWNpbmc9IjAuMDRlbSI+YmxvY2tzLCByZXBsaWNhcywgTmFtZU5vZGU8L3RleHQ+CiAgICAgIDxyZWN0IHg9IjQxNiIgeT0iMTQwIiB3aWR0aD0iMTUyIiBoZWlnaHQ9Ijk2IiByeD0iNiIgZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSIjMWExYjIzIiBzdHJva2Utd2lkdGg9IjEiLz4KICAgICAgPHRleHQgeD0iNDMyIiB5PSIxNjAiIGZpbGw9IiM0ZjVkNzUiIGZvbnQtc2l6ZT0iNyIgZm9udC13ZWlnaHQ9IjYwMCIgZm9udC1mYW1pbHk9IidHZWlzdCBNb25vJywgdWktbW9ub3NwYWNlLCBtb25vc3BhY2UiIGxldHRlci1zcGFjaW5nPSIwLjE2ZW0iPlNUQUdFIDM8L3RleHQ+CiAgICAgIDx0ZXh0IHg9IjQzMiIgeT0iMTkyIiBmaWxsPSIjMWExYjIzIiBmb250LXNpemU9IjE0IiBmb250LXdlaWdodD0iNjAwIiBmb250LWZhbWlseT0iJ0dlaXN0Jywgc3lzdGVtLXVpLCAtYXBwbGUtc3lzdGVtLCAnU2Vnb2UgVUknLCBSb2JvdG8sIHNhbnMtc2VyaWYiPk1hcFJlZHVjZTwvdGV4dD4KICAgICAgPHRleHQgeD0iNDMyIiB5PSIyMTAiIGZpbGw9IiM0ZjVkNzUiIGZvbnQtc2l6ZT0iOCIgZm9udC1mYW1pbHk9IidHZWlzdCBNb25vJywgdWktbW9ub3NwYWNlLCBtb25vc3BhY2UiIGxldHRlci1zcGFjaW5nPSIwLjA0ZW0iPm1hcCwgc2h1ZmZsZSwgcmVkdWNlPC90ZXh0PgogICAgICA8cmVjdCB4PSI2MDgiIHk9IjE0MCIgd2lkdGg9IjE2OCIgaGVpZ2h0PSI5NiIgcng9IjYiIGZpbGw9InJnYmEoNDYsMTMzLDg1LDAuMDgpIiBzdHJva2U9IiMyZTg1NTUiIHN0cm9rZS13aWR0aD0iMS4yIi8+CiAgICAgIDx0ZXh0IHg9IjYyNCIgeT0iMTYwIiBmaWxsPSIjMmU4NTU1IiBmb250LXNpemU9IjciIGZvbnQtd2VpZ2h0PSI2MDAiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiBsZXR0ZXItc3BhY2luZz0iMC4xNmVtIj5TVEFHRSA0PC90ZXh0PgogICAgICA8dGV4dCB4PSI2MjQiIHk9IjE5MiIgZmlsbD0iIzFhMWIyMyIgZm9udC1zaXplPSIxNCIgZm9udC13ZWlnaHQ9IjYwMCIgZm9udC1mYW1pbHk9IidHZWlzdCcsIHN5c3RlbS11aSwgLWFwcGxlLXN5c3RlbSwgJ1NlZ29lIFVJJywgUm9ib3RvLCBzYW5zLXNlcmlmIj5TcGFyazwvdGV4dD4KICAgICAgPHRleHQgeD0iNjI0IiB5PSIyMTAiIGZpbGw9IiMyZTg1NTUiIGZvbnQtc2l6ZT0iOCIgZm9udC1mYW1pbHk9IidHZWlzdCBNb25vJywgdWktbW9ub3NwYWNlLCBtb25vc3BhY2UiIGxldHRlci1zcGFjaW5nPSIwLjA0ZW0iPmluLW1lbW9yeSBEQUcgZXhlY3V0aW9uPC90ZXh0PgogICAgICA8cmVjdCB4PSI4MTYiIHk9IjE0MCIgd2lkdGg9IjE4NCIgaGVpZ2h0PSI5NiIgcng9IjYiIGZpbGw9IiNmZmZmZmYiIHN0cm9rZT0iIzFhMWIyMyIgc3Ryb2tlLXdpZHRoPSIxIi8+CiAgICAgIDx0ZXh0IHg9IjgzMiIgeT0iMTYwIiBmaWxsPSIjNGY1ZDc1IiBmb250LXNpemU9IjciIGZvbnQtd2VpZ2h0PSI2MDAiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiBsZXR0ZXItc3BhY2luZz0iMC4xNmVtIj5TVEFHRSA1PC90ZXh0PgogICAgICA8dGV4dCB4PSI4MzIiIHk9IjE5MiIgZmlsbD0iIzFhMWIyMyIgZm9udC1zaXplPSIxNCIgZm9udC13ZWlnaHQ9IjYwMCIgZm9udC1mYW1pbHk9IidHZWlzdCcsIHN5c3RlbS11aSwgLWFwcGxlLXN5c3RlbSwgJ1NlZ29lIFVJJywgUm9ib3RvLCBzYW5zLXNlcmlmIj5NTGxpYjwvdGV4dD4KICAgICAgPHRleHQgeD0iODMyIiB5PSIyMTAiIGZpbGw9IiM0ZjVkNzUiIGZvbnQtc2l6ZT0iOCIgZm9udC1mYW1pbHk9IidHZWlzdCBNb25vJywgdWktbW9ub3NwYWNlLCBtb25vc3BhY2UiIGxldHRlci1zcGFjaW5nPSIwLjA0ZW0iPmRpc3RyaWJ1dGVkIG1vZGVsIHRyYWluaW5nPC90ZXh0PgoKICAgICAgPGxpbmUgeDE9IjgwIiB5MT0iNTI4IiB4Mj0iOTIwIiB5Mj0iNTI4IiBzdHJva2U9InJnYmEoMjYsMjcsMzUsMC4wOCkiIHN0cm9rZS13aWR0aD0iMSIvPgogICAgICA8dGV4dCB4PSI4MCIgeT0iNTU2IiBmaWxsPSIjN2E4Mzk5IiBmb250LXNpemU9IjgiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiBsZXR0ZXItc3BhY2luZz0iMC4xNGVtIj5MRUdFTkQ8L3RleHQ+CiAgICAgIDxyZWN0IHg9IjE1NiIgeT0iNTQ2IiB3aWR0aD0iMTYiIGhlaWdodD0iMTIiIHJ4PSIyIiBmaWxsPSJyZ2JhKDQ2LDEzMyw4NSwwLjA4KSIgc3Ryb2tlPSIjMmU4NTU1IiBzdHJva2Utd2lkdGg9IjEiLz4KICAgICAgPHRleHQgeD0iMTgwIiB5PSI1NTUiIGZpbGw9IiM0ZjVkNzUiIGZvbnQtc2l6ZT0iOCIgZm9udC1mYW1pbHk9IidHZWlzdCBNb25vJywgdWktbW9ub3NwYWNlLCBtb25vc3BhY2UiIGxldHRlci1zcGFjaW5nPSIwLjA2ZW0iPlRIRSBFTkdJTkUgVEhBVCBXT048L3RleHQ+CiAgICAgIDxyZWN0IHg9IjMwOCIgeT0iNTQ2IiB3aWR0aD0iMTYiIGhlaWdodD0iMTIiIHJ4PSIyIiBmaWxsPSJyZ2JhKDI2LDI3LDM1LDAuMDUpIiBzdHJva2U9IiM0ZjVkNzUiIHN0cm9rZS13aWR0aD0iMSIvPgogICAgICA8dGV4dCB4PSIzMzIiIHk9IjU1NSIgZmlsbD0iIzRmNWQ3NSIgZm9udC1zaXplPSI4IiBmb250LWZhbWlseT0iJ0dlaXN0IE1vbm8nLCB1aS1tb25vc3BhY2UsIG1vbm9zcGFjZSIgbGV0dGVyLXNwYWNpbmc9IjAuMDZlbSI+U1RPUkFHRTwvdGV4dD4KICAgICAgPHJlY3QgeD0iNDAwIiB5PSI1NDYiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxMiIgcng9IjIiIGZpbGw9IiNmZmZmZmYiIHN0cm9rZT0iIzFhMWIyMyIgc3Ryb2tlLXdpZHRoPSIxIi8+CiAgICAgIDx0ZXh0IHg9IjQyNCIgeT0iNTU1IiBmaWxsPSIjNGY1ZDc1IiBmb250LXNpemU9IjgiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiBsZXR0ZXItc3BhY2luZz0iMC4wNmVtIj5DT01QVVRFPC90ZXh0PgogICAgPC9zdmc+");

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
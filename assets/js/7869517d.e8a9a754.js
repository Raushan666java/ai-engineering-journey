"use strict";
(self["webpackChunksite"] = self["webpackChunksite"] || []).push([["55583"], {
96031(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  metadata: () => (/* reexport */ site_docs_courses_loop_engineering_visual_notes_md_786_namespaceObject),
  "default": () => (/* binding */ MDXContent),
  frontMatter: () => (/* binding */ frontMatter),
  contentTitle: () => (/* binding */ contentTitle),
  toc: () => (/* binding */ toc),
  assets: () => (/* binding */ assets)
});

;// CONCATENATED MODULE: ./.docusaurus/docusaurus-plugin-content-docs/default/site-docs-courses-loop-engineering-visual-notes-md-786.json
var site_docs_courses_loop_engineering_visual_notes_md_786_namespaceObject = JSON.parse('{"id":"courses/loop-engineering/visual-notes","title":"Visual Notes - Loop Engineering","description":"Visual notes - Loop Engineering. One diagram, the full picture: glance at it before the first chapter and again before the exam or interview.","source":"@site/docs/courses/loop-engineering/visual-notes.md","sourceDirName":"courses/loop-engineering","slug":"/loop-engineering/visual-notes","permalink":"/ai-engineering-journey/loop-engineering/visual-notes","draft":false,"unlisted":false,"editUrl":"https://github.com/Raushan666java/ai-engineering-journey/tree/main/site/docs/docs/courses/loop-engineering/visual-notes.md","tags":[],"version":"current","lastUpdatedAt":1796277034000,"sidebarPosition":0,"frontMatter":{"id":"visual-notes","slug":"/loop-engineering/visual-notes","title":"Visual Notes - Loop Engineering","sidebar_label":"Visual Notes","sidebar_position":0,"description":"Visual notes - Loop Engineering. One diagram, the full picture: glance at it before the first chapter and again before the exam or interview."},"sidebar":"course-loop-engineering","next":{"title":"Chapter 1: Loop Foundations","permalink":"/ai-engineering-journey/loop-engineering/ch01-loop-foundations"}}')
// EXTERNAL MODULE: ./node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(74848);
// EXTERNAL MODULE: ./node_modules/@mdx-js/react/lib/index.js
var lib = __webpack_require__(28453);
;// CONCATENATED MODULE: ./docs/courses/loop-engineering/visual-notes.md


const frontMatter = {
	id: 'visual-notes',
	slug: '/loop-engineering/visual-notes',
	title: 'Visual Notes - Loop Engineering',
	sidebar_label: 'Visual Notes',
	sidebar_position: 0,
	description: 'Visual notes - Loop Engineering. One diagram, the full picture: glance at it before the first chapter and again before the exam or interview.'
};
const contentTitle = 'Visual Notes - Loop Engineering';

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
        id: "visual-notes---loop-engineering",
        children: "Visual Notes - Loop Engineering"
      })
    }), "\n", (0,jsx_runtime.jsxs)(_components.blockquote, {
      children: ["\n", (0,jsx_runtime.jsx)(_components.p, {
        children: "One diagram, the whole course. Read it before chapter one, then again the week before the paper or interview."
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: (0,jsx_runtime.jsx)(_components.img, {
        alt: "A five-step agent loop: goal, plan, act, observe, adjust, repeating",
        src: (__webpack_require__(27059)/* ["default"] */.A) + "",
        width: "1000",
        height: "600"
      })
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "what-the-diagram-shows",
      children: "What the diagram shows"
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "An agent is this loop and almost nothing else. It states the goal, plans the smallest next action, acts through a tool, observes the real result rather than the hoped-for one, and adjusts by continuing, retrying, or stopping. Observation is focal because that is where agents fail: a loop that never reads the tool output will repeat the same action forever, and a loop with no stop condition will spend money until someone notices."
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
27059(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.d(__webpack_exports__, {
  A: () => (__rspack_default_export)
});
/* export default */ const __rspack_default_export = ("data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTAwMCA2MDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgcm9sZT0iaW1nIiBhcmlhLWxhYmVsbGVkYnk9Imxvb3AtZW5naW5lZXJpbmctY3ljbGUtdGl0bGUgbG9vcC1lbmdpbmVlcmluZy1jeWNsZS1kZXNjIj4KICAgICAgPHRpdGxlIGlkPSJsb29wLWVuZ2luZWVyaW5nLWN5Y2xlLXRpdGxlIj5UaGUgbG9vcCBhbiBhZ2VudCBydW5zPC90aXRsZT4KICAgICAgPGRlc2MgaWQ9Imxvb3AtZW5naW5lZXJpbmctY3ljbGUtZGVzYyI+QSBmaXZlLXN0ZXAgbG9vcDogZ29hbCwgcGxhbiwgYWN0LCBvYnNlcnZlLCBhbmQgYWRqdXN0LCB3aXRoIHRoZSBjeWNsZSByZXBlYXRpbmcgYWZ0ZXIgZWFjaCBvYnNlcnZhdGlvbi48L2Rlc2M+CiAgICAgIDxkZWZzPgogICAgICAgIDxtYXJrZXIgaWQ9Imxvb3AtZW5naW5lZXJpbmctY3ljbGUtYXJyb3ciIG1hcmtlcldpZHRoPSI4IiBtYXJrZXJIZWlnaHQ9IjYiIHJlZlg9IjciIHJlZlk9IjMiIG9yaWVudD0iYXV0byI+PHBvbHlnb24gcG9pbnRzPSIwIDAsIDggMywgMCA2IiBmaWxsPSIjNGY1ZDc1Ii8+PC9tYXJrZXI+CiAgICAgICAgPG1hcmtlciBpZD0ibG9vcC1lbmdpbmVlcmluZy1jeWNsZS1hcnJvdy1hY2NlbnQiIG1hcmtlcldpZHRoPSI4IiBtYXJrZXJIZWlnaHQ9IjYiIHJlZlg9IjciIHJlZlk9IjMiIG9yaWVudD0iYXV0byI+PHBvbHlnb24gcG9pbnRzPSIwIDAsIDggMywgMCA2IiBmaWxsPSIjMmU4NTU1Ii8+PC9tYXJrZXI+CiAgICAgICAgPG1hcmtlciBpZD0ibG9vcC1lbmdpbmVlcmluZy1jeWNsZS1hcnJvdy1saW5rIiBtYXJrZXJXaWR0aD0iOCIgbWFya2VySGVpZ2h0PSI2IiByZWZYPSI3IiByZWZZPSIzIiBvcmllbnQ9ImF1dG8iPjxwb2x5Z29uIHBvaW50cz0iMCAwLCA4IDMsIDAgNiIgZmlsbD0iIzJlNWFhOCIvPjwvbWFya2VyPgogICAgICA8L2RlZnM+CgogICAgICA8cmVjdCB3aWR0aD0iMTAwMCIgaGVpZ2h0PSI2MDAiIGZpbGw9IiNmZmZmZmYiLz4KCiAgICAgIDxsaW5lIHgxPSIxNjAiIHkxPSIyMDgiIHgyPSIxOTgiIHkyPSIyMDgiIHN0cm9rZT0iIzRmNWQ3NSIgc3Ryb2tlLXdpZHRoPSIxIiBtYXJrZXItZW5kPSJ1cmwoI2xvb3AtZW5naW5lZXJpbmctY3ljbGUtYXJyb3cpIi8+CiAgICAgIDxsaW5lIHgxPSIzNzYiIHkxPSIyMDgiIHgyPSI0MTQiIHkyPSIyMDgiIHN0cm9rZT0iIzRmNWQ3NSIgc3Ryb2tlLXdpZHRoPSIxIiBtYXJrZXItZW5kPSJ1cmwoI2xvb3AtZW5naW5lZXJpbmctY3ljbGUtYXJyb3cpIi8+CiAgICAgIDxsaW5lIHgxPSI2MDAiIHkxPSIyMDgiIHgyPSI2MzgiIHkyPSIyMDgiIHN0cm9rZT0iIzRmNWQ3NSIgc3Ryb2tlLXdpZHRoPSIxIiBtYXJrZXItZW5kPSJ1cmwoI2xvb3AtZW5naW5lZXJpbmctY3ljbGUtYXJyb3cpIi8+CiAgICAgIDxsaW5lIHgxPSI4MDAiIHkxPSIyMDgiIHgyPSI4MzgiIHkyPSIyMDgiIHN0cm9rZT0iIzRmNWQ3NSIgc3Ryb2tlLXdpZHRoPSIxIiBtYXJrZXItZW5kPSJ1cmwoI2xvb3AtZW5naW5lZXJpbmctY3ljbGUtYXJyb3cpIi8+CiAgICAgIDxwYXRoIGQ9Ik0gOTIyIDI1NiBMIDkyMiAzMDAgUSA5MjIgMzAwIDkyMiAzMDAgTCA4MiAzMDAgUSA4MiAzMDAgODIgMzAwIEwgODIgMjYyIiBmaWxsPSJub25lIiBzdHJva2U9IiM0ZjVkNzUiIHN0cm9rZS13aWR0aD0iMSIgc3Ryb2tlLWRhc2hhcnJheT0iNSw0IiBtYXJrZXItZW5kPSJ1cmwoI2xvb3AtZW5naW5lZXJpbmctY3ljbGUtYXJyb3cpIi8+CiAgICAgIDxyZWN0IHg9IjQ3MiIgeT0iMjgwIiB3aWR0aD0iNjAiIGhlaWdodD0iMTIiIGZpbGw9IiNmZmZmZmYiLz4KICAgICAgPHRleHQgeD0iNTAyIiB5PSIyODkiIGZpbGw9IiM0ZjVkNzUiIGZvbnQtc2l6ZT0iOCIgZm9udC1mYW1pbHk9IidHZWlzdCBNb25vJywgdWktbW9ub3NwYWNlLCBtb25vc3BhY2UiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGxldHRlci1zcGFjaW5nPSIwLjA2ZW0iPk5FWFQgVFVSTjwvdGV4dD4KICAgICAgPHJlY3QgeD0iNCIgeT0iMTYwIiB3aWR0aD0iMTU2IiBoZWlnaHQ9Ijk2IiByeD0iNiIgZmlsbD0icmdiYSg3OSw5MywxMTcsMC4xMCkiIHN0cm9rZT0iIzdhODM5OSIgc3Ryb2tlLXdpZHRoPSIxIi8+CiAgICAgIDx0ZXh0IHg9IjIwIiB5PSIxODAiIGZpbGw9IiM0ZjVkNzUiIGZvbnQtc2l6ZT0iNyIgZm9udC13ZWlnaHQ9IjYwMCIgZm9udC1mYW1pbHk9IidHZWlzdCBNb25vJywgdWktbW9ub3NwYWNlLCBtb25vc3BhY2UiIGxldHRlci1zcGFjaW5nPSIwLjE2ZW0iPlNURVAgMTwvdGV4dD4KICAgICAgPHRleHQgeD0iMjAiIHk9IjIxMiIgZmlsbD0iIzFhMWIyMyIgZm9udC1zaXplPSIxNCIgZm9udC13ZWlnaHQ9IjYwMCIgZm9udC1mYW1pbHk9IidHZWlzdCcsIHN5c3RlbS11aSwgLWFwcGxlLXN5c3RlbSwgJ1NlZ29lIFVJJywgUm9ib3RvLCBzYW5zLXNlcmlmIj5Hb2FsPC90ZXh0PgogICAgICA8dGV4dCB4PSIyMCIgeT0iMjMwIiBmaWxsPSIjNGY1ZDc1IiBmb250LXNpemU9IjgiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiBsZXR0ZXItc3BhY2luZz0iMC4wNGVtIj53aGF0IGRvbmUgbG9va3MgbGlrZTwvdGV4dD4KICAgICAgPHJlY3QgeD0iMjA0IiB5PSIxNjAiIHdpZHRoPSIxNzIiIGhlaWdodD0iOTYiIHJ4PSI2IiBmaWxsPSIjZmZmZmZmIiBzdHJva2U9IiMxYTFiMjMiIHN0cm9rZS13aWR0aD0iMSIvPgogICAgICA8dGV4dCB4PSIyMjAiIHk9IjE4MCIgZmlsbD0iIzRmNWQ3NSIgZm9udC1zaXplPSI3IiBmb250LXdlaWdodD0iNjAwIiBmb250LWZhbWlseT0iJ0dlaXN0IE1vbm8nLCB1aS1tb25vc3BhY2UsIG1vbm9zcGFjZSIgbGV0dGVyLXNwYWNpbmc9IjAuMTZlbSI+U1RFUCAyPC90ZXh0PgogICAgICA8dGV4dCB4PSIyMjAiIHk9IjIxMiIgZmlsbD0iIzFhMWIyMyIgZm9udC1zaXplPSIxNCIgZm9udC13ZWlnaHQ9IjYwMCIgZm9udC1mYW1pbHk9IidHZWlzdCcsIHN5c3RlbS11aSwgLWFwcGxlLXN5c3RlbSwgJ1NlZ29lIFVJJywgUm9ib3RvLCBzYW5zLXNlcmlmIj5QbGFuPC90ZXh0PgogICAgICA8dGV4dCB4PSIyMjAiIHk9IjIzMCIgZmlsbD0iIzRmNWQ3NSIgZm9udC1zaXplPSI4IiBmb250LWZhbWlseT0iJ0dlaXN0IE1vbm8nLCB1aS1tb25vc3BhY2UsIG1vbm9zcGFjZSIgbGV0dGVyLXNwYWNpbmc9IjAuMDRlbSI+dGhlIG5leHQgc21hbGxlc3QgYWN0aW9uPC90ZXh0PgogICAgICA8cmVjdCB4PSI0MjAiIHk9IjE2MCIgd2lkdGg9IjE4MCIgaGVpZ2h0PSI5NiIgcng9IjYiIGZpbGw9IiNmZmZmZmYiIHN0cm9rZT0iIzFhMWIyMyIgc3Ryb2tlLXdpZHRoPSIxIi8+CiAgICAgIDx0ZXh0IHg9IjQzNiIgeT0iMTgwIiBmaWxsPSIjNGY1ZDc1IiBmb250LXNpemU9IjciIGZvbnQtd2VpZ2h0PSI2MDAiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiBsZXR0ZXItc3BhY2luZz0iMC4xNmVtIj5TVEVQIDM8L3RleHQ+CiAgICAgIDx0ZXh0IHg9IjQzNiIgeT0iMjEyIiBmaWxsPSIjMWExYjIzIiBmb250LXNpemU9IjE0IiBmb250LXdlaWdodD0iNjAwIiBmb250LWZhbWlseT0iJ0dlaXN0Jywgc3lzdGVtLXVpLCAtYXBwbGUtc3lzdGVtLCAnU2Vnb2UgVUknLCBSb2JvdG8sIHNhbnMtc2VyaWYiPkFjdDwvdGV4dD4KICAgICAgPHRleHQgeD0iNDM2IiB5PSIyMzAiIGZpbGw9IiM0ZjVkNzUiIGZvbnQtc2l6ZT0iOCIgZm9udC1mYW1pbHk9IidHZWlzdCBNb25vJywgdWktbW9ub3NwYWNlLCBtb25vc3BhY2UiIGxldHRlci1zcGFjaW5nPSIwLjA0ZW0iPmNhbGwgYSB0b29sLCBjaGFuZ2Ugc3RhdGU8L3RleHQ+CiAgICAgIDxyZWN0IHg9IjY0NCIgeT0iMTYwIiB3aWR0aD0iMTU2IiBoZWlnaHQ9Ijk2IiByeD0iNiIgZmlsbD0icmdiYSg0NiwxMzMsODUsMC4wOCkiIHN0cm9rZT0iIzJlODU1NSIgc3Ryb2tlLXdpZHRoPSIxLjIiLz4KICAgICAgPHRleHQgeD0iNjYwIiB5PSIxODAiIGZpbGw9IiMyZTg1NTUiIGZvbnQtc2l6ZT0iNyIgZm9udC13ZWlnaHQ9IjYwMCIgZm9udC1mYW1pbHk9IidHZWlzdCBNb25vJywgdWktbW9ub3NwYWNlLCBtb25vc3BhY2UiIGxldHRlci1zcGFjaW5nPSIwLjE2ZW0iPlNURVAgNDwvdGV4dD4KICAgICAgPHRleHQgeD0iNjYwIiB5PSIyMTIiIGZpbGw9IiMxYTFiMjMiIGZvbnQtc2l6ZT0iMTQiIGZvbnQtd2VpZ2h0PSI2MDAiIGZvbnQtZmFtaWx5PSInR2Vpc3QnLCBzeXN0ZW0tdWksIC1hcHBsZS1zeXN0ZW0sICdTZWdvZSBVSScsIFJvYm90bywgc2Fucy1zZXJpZiI+T2JzZXJ2ZTwvdGV4dD4KICAgICAgPHRleHQgeD0iNjYwIiB5PSIyMzAiIGZpbGw9IiMyZTg1NTUiIGZvbnQtc2l6ZT0iOCIgZm9udC1mYW1pbHk9IidHZWlzdCBNb25vJywgdWktbW9ub3NwYWNlLCBtb25vc3BhY2UiIGxldHRlci1zcGFjaW5nPSIwLjA0ZW0iPnJlYWQgdGhlIHJlYWwgcmVzdWx0PC90ZXh0PgogICAgICA8cmVjdCB4PSI4NDQiIHk9IjE2MCIgd2lkdGg9IjE1NiIgaGVpZ2h0PSI5NiIgcng9IjYiIGZpbGw9IiNmZmZmZmYiIHN0cm9rZT0iIzFhMWIyMyIgc3Ryb2tlLXdpZHRoPSIxIi8+CiAgICAgIDx0ZXh0IHg9Ijg2MCIgeT0iMTgwIiBmaWxsPSIjNGY1ZDc1IiBmb250LXNpemU9IjciIGZvbnQtd2VpZ2h0PSI2MDAiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiBsZXR0ZXItc3BhY2luZz0iMC4xNmVtIj5TVEVQIDU8L3RleHQ+CiAgICAgIDx0ZXh0IHg9Ijg2MCIgeT0iMjEyIiBmaWxsPSIjMWExYjIzIiBmb250LXNpemU9IjE0IiBmb250LXdlaWdodD0iNjAwIiBmb250LWZhbWlseT0iJ0dlaXN0Jywgc3lzdGVtLXVpLCAtYXBwbGUtc3lzdGVtLCAnU2Vnb2UgVUknLCBSb2JvdG8sIHNhbnMtc2VyaWYiPkFkanVzdDwvdGV4dD4KICAgICAgPHRleHQgeD0iODYwIiB5PSIyMzAiIGZpbGw9IiM0ZjVkNzUiIGZvbnQtc2l6ZT0iOCIgZm9udC1mYW1pbHk9IidHZWlzdCBNb25vJywgdWktbW9ub3NwYWNlLCBtb25vc3BhY2UiIGxldHRlci1zcGFjaW5nPSIwLjA0ZW0iPmtlZXAsIHJldHJ5LCBvciBzdG9wPC90ZXh0PgoKICAgICAgPGxpbmUgeDE9IjgwIiB5MT0iNTI4IiB4Mj0iOTIwIiB5Mj0iNTI4IiBzdHJva2U9InJnYmEoMjYsMjcsMzUsMC4wOCkiIHN0cm9rZS13aWR0aD0iMSIvPgogICAgICA8dGV4dCB4PSI4MCIgeT0iNTU2IiBmaWxsPSIjN2E4Mzk5IiBmb250LXNpemU9IjgiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiBsZXR0ZXItc3BhY2luZz0iMC4xNGVtIj5MRUdFTkQ8L3RleHQ+CiAgICAgIDxyZWN0IHg9IjE1NiIgeT0iNTQ2IiB3aWR0aD0iMTYiIGhlaWdodD0iMTIiIHJ4PSIyIiBmaWxsPSJyZ2JhKDQ2LDEzMyw4NSwwLjA4KSIgc3Ryb2tlPSIjMmU4NTU1IiBzdHJva2Utd2lkdGg9IjEiLz4KICAgICAgPHRleHQgeD0iMTgwIiB5PSI1NTUiIGZpbGw9IiM0ZjVkNzUiIGZvbnQtc2l6ZT0iOCIgZm9udC1mYW1pbHk9IidHZWlzdCBNb25vJywgdWktbW9ub3NwYWNlLCBtb25vc3BhY2UiIGxldHRlci1zcGFjaW5nPSIwLjA2ZW0iPldIRVJFIEFHRU5UUyBGQUlMPC90ZXh0PgogICAgICA8cmVjdCB4PSIyOTYiIHk9IjU0NiIgd2lkdGg9IjE2IiBoZWlnaHQ9IjEyIiByeD0iMiIgZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSIjMWExYjIzIiBzdHJva2Utd2lkdGg9IjEiLz4KICAgICAgPHRleHQgeD0iMzIwIiB5PSI1NTUiIGZpbGw9IiM0ZjVkNzUiIGZvbnQtc2l6ZT0iOCIgZm9udC1mYW1pbHk9IidHZWlzdCBNb25vJywgdWktbW9ub3NwYWNlLCBtb25vc3BhY2UiIGxldHRlci1zcGFjaW5nPSIwLjA2ZW0iPkxPT1AgU1RFUDwvdGV4dD4KICAgIDwvc3ZnPg==");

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
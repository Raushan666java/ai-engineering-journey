"use strict";
(self["webpackChunksite"] = self["webpackChunksite"] || []).push([["86956"], {
84061(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  metadata: () => (/* reexport */ site_docs_courses_applied_ai_visual_notes_md_2b2_namespaceObject),
  "default": () => (/* binding */ MDXContent),
  frontMatter: () => (/* binding */ frontMatter),
  contentTitle: () => (/* binding */ contentTitle),
  toc: () => (/* binding */ toc),
  assets: () => (/* binding */ assets)
});

;// CONCATENATED MODULE: ./.docusaurus/docusaurus-plugin-content-docs/default/site-docs-courses-applied-ai-visual-notes-md-2b2.json
var site_docs_courses_applied_ai_visual_notes_md_2b2_namespaceObject = JSON.parse('{"id":"courses/applied-ai/visual-notes","title":"Visual Notes - Applied AI","description":"Visual notes - Applied AI. One diagram, the full picture: glance at it before the first chapter and again before the exam or interview.","source":"@site/docs/courses/applied-ai/visual-notes.md","sourceDirName":"courses/applied-ai","slug":"/applied-ai/visual-notes","permalink":"/ai-engineering-journey/applied-ai/visual-notes","draft":false,"unlisted":false,"editUrl":"https://github.com/Raushan666java/ai-engineering-journey/tree/main/site/docs/docs/courses/applied-ai/visual-notes.md","tags":[],"version":"current","lastUpdatedAt":1796214614000,"sidebarPosition":0,"frontMatter":{"id":"visual-notes","slug":"/applied-ai/visual-notes","title":"Visual Notes - Applied AI","sidebar_label":"Visual Notes","sidebar_position":0,"description":"Visual notes - Applied AI. One diagram, the full picture: glance at it before the first chapter and again before the exam or interview."},"sidebar":"course-applied-ai","next":{"title":"Chapter 1: Introduction to Applied AI","permalink":"/ai-engineering-journey/applied-ai/01-introduction"}}')
// EXTERNAL MODULE: ./node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(74848);
// EXTERNAL MODULE: ./node_modules/@mdx-js/react/lib/index.js
var lib = __webpack_require__(28453);
;// CONCATENATED MODULE: ./docs/courses/applied-ai/visual-notes.md


const frontMatter = {
	id: 'visual-notes',
	slug: '/applied-ai/visual-notes',
	title: 'Visual Notes - Applied AI',
	sidebar_label: 'Visual Notes',
	sidebar_position: 0,
	description: 'Visual notes - Applied AI. One diagram, the full picture: glance at it before the first chapter and again before the exam or interview.'
};
const contentTitle = 'Visual Notes - Applied AI';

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
        id: "visual-notes---applied-ai",
        children: "Visual Notes - Applied AI"
      })
    }), "\n", (0,jsx_runtime.jsxs)(_components.blockquote, {
      children: ["\n", (0,jsx_runtime.jsx)(_components.p, {
        children: "One diagram, the whole course. Read it before chapter one, then again the week before the paper or interview."
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: (0,jsx_runtime.jsx)(_components.img, {
        alt: "Four applied AI parts in sequence: model API, orchestration, retrieval, and generative media",
        src: (__webpack_require__(72901)/* ["default"] */.A) + "",
        width: "1000",
        height: "600"
      })
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "what-the-diagram-shows",
      children: "What the diagram shows"
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "An applied AI product is four parts bolted together, and only one of them is the model. The model API is rented and swappable, orchestration is the code that decides what to send and what to do with the answer, retrieval is the part that makes the answer about your data instead of the internet, and generative media extends the same pattern to images and video. Orchestration is focal because that is where the engineering is: retries, tool calls, prompt assembly, and the cost of a bad chain."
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
72901(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.d(__webpack_exports__, {
  A: () => (__rspack_default_export)
});
/* export default */ const __rspack_default_export = ("data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTAwMCA2MDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgcm9sZT0iaW1nIiBhcmlhLWxhYmVsbGVkYnk9ImFwcGxpZWQtYWktYXNzZW1ibHktdGl0bGUgYXBwbGllZC1haS1hc3NlbWJseS1kZXNjIj4KICAgICAgPHRpdGxlIGlkPSJhcHBsaWVkLWFpLWFzc2VtYmx5LXRpdGxlIj5Gb3VyIHBhcnRzLCBvbmUgYXBwbGljYXRpb248L3RpdGxlPgogICAgICA8ZGVzYyBpZD0iYXBwbGllZC1haS1hc3NlbWJseS1kZXNjIj5Gb3VyIHBhcnRzOiB0aGUgbW9kZWwgQVBJLCBvcmNoZXN0cmF0aW9uIHdpdGggTGFuZ0NoYWluLCByZXRyaWV2YWwgb3ZlciB5b3VyIG93biBkYXRhLCBhbmQgZ2VuZXJhdGl2ZSBtZWRpYS48L2Rlc2M+CiAgICAgIDxkZWZzPgogICAgICAgIDxtYXJrZXIgaWQ9ImFwcGxpZWQtYWktYXNzZW1ibHktYXJyb3ciIG1hcmtlcldpZHRoPSI4IiBtYXJrZXJIZWlnaHQ9IjYiIHJlZlg9IjciIHJlZlk9IjMiIG9yaWVudD0iYXV0byI+PHBvbHlnb24gcG9pbnRzPSIwIDAsIDggMywgMCA2IiBmaWxsPSIjNGY1ZDc1Ii8+PC9tYXJrZXI+CiAgICAgICAgPG1hcmtlciBpZD0iYXBwbGllZC1haS1hc3NlbWJseS1hcnJvdy1hY2NlbnQiIG1hcmtlcldpZHRoPSI4IiBtYXJrZXJIZWlnaHQ9IjYiIHJlZlg9IjciIHJlZlk9IjMiIG9yaWVudD0iYXV0byI+PHBvbHlnb24gcG9pbnRzPSIwIDAsIDggMywgMCA2IiBmaWxsPSIjMmU4NTU1Ii8+PC9tYXJrZXI+CiAgICAgICAgPG1hcmtlciBpZD0iYXBwbGllZC1haS1hc3NlbWJseS1hcnJvdy1saW5rIiBtYXJrZXJXaWR0aD0iOCIgbWFya2VySGVpZ2h0PSI2IiByZWZYPSI3IiByZWZZPSIzIiBvcmllbnQ9ImF1dG8iPjxwb2x5Z29uIHBvaW50cz0iMCAwLCA4IDMsIDAgNiIgZmlsbD0iIzJlNWFhOCIvPjwvbWFya2VyPgogICAgICA8L2RlZnM+CgogICAgICA8cmVjdCB3aWR0aD0iMTAwMCIgaGVpZ2h0PSI2MDAiIGZpbGw9IiNmZmZmZmYiLz4KCiAgICAgIDxsaW5lIHgxPSIyMzYiIHkxPSIxODgiIHgyPSIyODYiIHkyPSIxODgiIHN0cm9rZT0iIzRmNWQ3NSIgc3Ryb2tlLXdpZHRoPSIxIiBtYXJrZXItZW5kPSJ1cmwoI2FwcGxpZWQtYWktYXNzZW1ibHktYXJyb3cpIi8+CiAgICAgIDxsaW5lIHgxPSI0NzYiIHkxPSIxODgiIHgyPSI1MjYiIHkyPSIxODgiIHN0cm9rZT0iIzRmNWQ3NSIgc3Ryb2tlLXdpZHRoPSIxIiBtYXJrZXItZW5kPSJ1cmwoI2FwcGxpZWQtYWktYXNzZW1ibHktYXJyb3cpIi8+CiAgICAgIDxsaW5lIHgxPSI3MTIiIHkxPSIxODgiIHgyPSI3NjIiIHkyPSIxODgiIHN0cm9rZT0iIzRmNWQ3NSIgc3Ryb2tlLXdpZHRoPSIxIiBtYXJrZXItZW5kPSJ1cmwoI2FwcGxpZWQtYWktYXNzZW1ibHktYXJyb3cpIi8+CiAgICAgIDxyZWN0IHg9IjU2IiB5PSIxNDAiIHdpZHRoPSIxODAiIGhlaWdodD0iOTYiIHJ4PSI2IiBmaWxsPSJyZ2JhKDI2LDI3LDM1LDAuMDMpIiBzdHJva2U9InJnYmEoMjYsMjcsMzUsMC4zMCkiIHN0cm9rZS13aWR0aD0iMSIvPgogICAgICA8dGV4dCB4PSI3MiIgeT0iMTYwIiBmaWxsPSIjNGY1ZDc1IiBmb250LXNpemU9IjciIGZvbnQtd2VpZ2h0PSI2MDAiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiBsZXR0ZXItc3BhY2luZz0iMC4xNmVtIj5QQVJUIDE8L3RleHQ+CiAgICAgIDx0ZXh0IHg9IjcyIiB5PSIxOTIiIGZpbGw9IiMxYTFiMjMiIGZvbnQtc2l6ZT0iMTQiIGZvbnQtd2VpZ2h0PSI2MDAiIGZvbnQtZmFtaWx5PSInR2Vpc3QnLCBzeXN0ZW0tdWksIC1hcHBsZS1zeXN0ZW0sICdTZWdvZSBVSScsIFJvYm90bywgc2Fucy1zZXJpZiI+TW9kZWwgQVBJPC90ZXh0PgogICAgICA8dGV4dCB4PSI3MiIgeT0iMjEwIiBmaWxsPSIjNGY1ZDc1IiBmb250LXNpemU9IjgiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiBsZXR0ZXItc3BhY2luZz0iMC4wNGVtIj50aGUgcmVudGVkIGJyYWluPC90ZXh0PgogICAgICA8cmVjdCB4PSIyOTIiIHk9IjE0MCIgd2lkdGg9IjE4NCIgaGVpZ2h0PSI5NiIgcng9IjYiIGZpbGw9InJnYmEoNDYsMTMzLDg1LDAuMDgpIiBzdHJva2U9IiMyZTg1NTUiIHN0cm9rZS13aWR0aD0iMS4yIi8+CiAgICAgIDx0ZXh0IHg9IjMwOCIgeT0iMTYwIiBmaWxsPSIjMmU4NTU1IiBmb250LXNpemU9IjciIGZvbnQtd2VpZ2h0PSI2MDAiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiBsZXR0ZXItc3BhY2luZz0iMC4xNmVtIj5QQVJUIDI8L3RleHQ+CiAgICAgIDx0ZXh0IHg9IjMwOCIgeT0iMTkyIiBmaWxsPSIjMWExYjIzIiBmb250LXNpemU9IjE0IiBmb250LXdlaWdodD0iNjAwIiBmb250LWZhbWlseT0iJ0dlaXN0Jywgc3lzdGVtLXVpLCAtYXBwbGUtc3lzdGVtLCAnU2Vnb2UgVUknLCBSb2JvdG8sIHNhbnMtc2VyaWYiPk9yY2hlc3RyYXRpb248L3RleHQ+CiAgICAgIDx0ZXh0IHg9IjMwOCIgeT0iMjEwIiBmaWxsPSIjMmU4NTU1IiBmb250LXNpemU9IjgiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiBsZXR0ZXItc3BhY2luZz0iMC4wNGVtIj5MYW5nQ2hhaW4gY2hhaW5zIGFuZCB0b29sczwvdGV4dD4KICAgICAgPHJlY3QgeD0iNTMyIiB5PSIxNDAiIHdpZHRoPSIxODAiIGhlaWdodD0iOTYiIHJ4PSI2IiBmaWxsPSJyZ2JhKDI2LDI3LDM1LDAuMDUpIiBzdHJva2U9IiM0ZjVkNzUiIHN0cm9rZS13aWR0aD0iMSIvPgogICAgICA8dGV4dCB4PSI1NDgiIHk9IjE2MCIgZmlsbD0iIzRmNWQ3NSIgZm9udC1zaXplPSI3IiBmb250LXdlaWdodD0iNjAwIiBmb250LWZhbWlseT0iJ0dlaXN0IE1vbm8nLCB1aS1tb25vc3BhY2UsIG1vbm9zcGFjZSIgbGV0dGVyLXNwYWNpbmc9IjAuMTZlbSI+UEFSVCAzPC90ZXh0PgogICAgICA8dGV4dCB4PSI1NDgiIHk9IjE5MiIgZmlsbD0iIzFhMWIyMyIgZm9udC1zaXplPSIxNCIgZm9udC13ZWlnaHQ9IjYwMCIgZm9udC1mYW1pbHk9IidHZWlzdCcsIHN5c3RlbS11aSwgLWFwcGxlLXN5c3RlbSwgJ1NlZ29lIFVJJywgUm9ib3RvLCBzYW5zLXNlcmlmIj5SZXRyaWV2YWw8L3RleHQ+CiAgICAgIDx0ZXh0IHg9IjU0OCIgeT0iMjEwIiBmaWxsPSIjNGY1ZDc1IiBmb250LXNpemU9IjgiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiBsZXR0ZXItc3BhY2luZz0iMC4wNGVtIj55b3VyIGRhdGEsIGVtYmVkZGVkPC90ZXh0PgogICAgICA8cmVjdCB4PSI3NjgiIHk9IjE0MCIgd2lkdGg9IjE4MCIgaGVpZ2h0PSI5NiIgcng9IjYiIGZpbGw9IiNmZmZmZmYiIHN0cm9rZT0iIzFhMWIyMyIgc3Ryb2tlLXdpZHRoPSIxIi8+CiAgICAgIDx0ZXh0IHg9Ijc4NCIgeT0iMTYwIiBmaWxsPSIjNGY1ZDc1IiBmb250LXNpemU9IjciIGZvbnQtd2VpZ2h0PSI2MDAiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiBsZXR0ZXItc3BhY2luZz0iMC4xNmVtIj5QQVJUIDQ8L3RleHQ+CiAgICAgIDx0ZXh0IHg9Ijc4NCIgeT0iMTkyIiBmaWxsPSIjMWExYjIzIiBmb250LXNpemU9IjE0IiBmb250LXdlaWdodD0iNjAwIiBmb250LWZhbWlseT0iJ0dlaXN0Jywgc3lzdGVtLXVpLCAtYXBwbGUtc3lzdGVtLCAnU2Vnb2UgVUknLCBSb2JvdG8sIHNhbnMtc2VyaWYiPkdlbmVyYXRpdmUgbWVkaWE8L3RleHQ+CiAgICAgIDx0ZXh0IHg9Ijc4NCIgeT0iMjEwIiBmaWxsPSIjNGY1ZDc1IiBmb250LXNpemU9IjgiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiBsZXR0ZXItc3BhY2luZz0iMC4wNGVtIj52aXNpb24gYW5kIGltYWdlIG1vZGVsczwvdGV4dD4KCiAgICAgIDxsaW5lIHgxPSI4MCIgeTE9IjUyOCIgeDI9IjkyMCIgeTI9IjUyOCIgc3Ryb2tlPSJyZ2JhKDI2LDI3LDM1LDAuMDgpIiBzdHJva2Utd2lkdGg9IjEiLz4KICAgICAgPHRleHQgeD0iODAiIHk9IjU1NiIgZmlsbD0iIzdhODM5OSIgZm9udC1zaXplPSI4IiBmb250LWZhbWlseT0iJ0dlaXN0IE1vbm8nLCB1aS1tb25vc3BhY2UsIG1vbm9zcGFjZSIgbGV0dGVyLXNwYWNpbmc9IjAuMTRlbSI+TEVHRU5EPC90ZXh0PgogICAgICA8cmVjdCB4PSIxNTYiIHk9IjU0NiIgd2lkdGg9IjE2IiBoZWlnaHQ9IjEyIiByeD0iMiIgZmlsbD0icmdiYSg0NiwxMzMsODUsMC4wOCkiIHN0cm9rZT0iIzJlODU1NSIgc3Ryb2tlLXdpZHRoPSIxIi8+CiAgICAgIDx0ZXh0IHg9IjE4MCIgeT0iNTU1IiBmaWxsPSIjNGY1ZDc1IiBmb250LXNpemU9IjgiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiBsZXR0ZXItc3BhY2luZz0iMC4wNmVtIj5XSEVSRSBUSEUgV09SSyBJUzwvdGV4dD4KICAgICAgPHJlY3QgeD0iMjk2IiB5PSI1NDYiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxMiIgcng9IjIiIGZpbGw9InJnYmEoMjYsMjcsMzUsMC4wMykiIHN0cm9rZT0icmdiYSgyNiwyNywzNSwwLjMwKSIgc3Ryb2tlLXdpZHRoPSIxIi8+CiAgICAgIDx0ZXh0IHg9IjMyMCIgeT0iNTU1IiBmaWxsPSIjNGY1ZDc1IiBmb250LXNpemU9IjgiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiBsZXR0ZXItc3BhY2luZz0iMC4wNmVtIj5QUk9WSURFUjwvdGV4dD4KICAgICAgPHJlY3QgeD0iMzkyIiB5PSI1NDYiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxMiIgcng9IjIiIGZpbGw9InJnYmEoMjYsMjcsMzUsMC4wNSkiIHN0cm9rZT0iIzRmNWQ3NSIgc3Ryb2tlLXdpZHRoPSIxIi8+CiAgICAgIDx0ZXh0IHg9IjQxNiIgeT0iNTU1IiBmaWxsPSIjNGY1ZDc1IiBmb250LXNpemU9IjgiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiBsZXR0ZXItc3BhY2luZz0iMC4wNmVtIj5ZT1VSIERBVEE8L3RleHQ+CiAgICA8L3N2Zz4=");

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
"use strict";
(self["webpackChunksite"] = self["webpackChunksite"] || []).push([["28621"], {
77943(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  metadata: () => (/* reexport */ site_docs_courses_java_visual_notes_md_31b_namespaceObject),
  "default": () => (/* binding */ MDXContent),
  frontMatter: () => (/* binding */ frontMatter),
  contentTitle: () => (/* binding */ contentTitle),
  toc: () => (/* binding */ toc),
  assets: () => (/* binding */ assets)
});

;// CONCATENATED MODULE: ./.docusaurus/docusaurus-plugin-content-docs/default/site-docs-courses-java-visual-notes-md-31b.json
var site_docs_courses_java_visual_notes_md_31b_namespaceObject = JSON.parse('{"id":"courses/java/visual-notes","title":"Visual Notes - Java","description":"Visual notes - Java. One diagram, the full picture: glance at it before the first chapter and again before the exam or interview.","source":"@site/docs/courses/java/visual-notes.md","sourceDirName":"courses/java","slug":"/java/visual-notes","permalink":"/ai-engineering-journey/java/visual-notes","draft":false,"unlisted":false,"editUrl":"https://github.com/Raushan666java/ai-engineering-journey/tree/main/site/docs/docs/courses/java/visual-notes.md","tags":[],"version":"current","lastUpdatedAt":1796214399000,"sidebarPosition":0,"frontMatter":{"id":"visual-notes","slug":"/java/visual-notes","title":"Visual Notes - Java","sidebar_label":"Visual Notes","sidebar_position":0,"description":"Visual notes - Java. One diagram, the full picture: glance at it before the first chapter and again before the exam or interview."},"sidebar":"course-java","next":{"title":"JVM Architecture & Memory Management","permalink":"/ai-engineering-journey/java/01-jvm-memory"}}')
// EXTERNAL MODULE: ./node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(74848);
// EXTERNAL MODULE: ./node_modules/@mdx-js/react/lib/index.js
var lib = __webpack_require__(28453);
;// CONCATENATED MODULE: ./docs/courses/java/visual-notes.md


const frontMatter = {
	id: 'visual-notes',
	slug: '/java/visual-notes',
	title: 'Visual Notes - Java',
	sidebar_label: 'Visual Notes',
	sidebar_position: 0,
	description: 'Visual notes - Java. One diagram, the full picture: glance at it before the first chapter and again before the exam or interview.'
};
const contentTitle = 'Visual Notes - Java';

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
        id: "visual-notes---java",
        children: "Visual Notes - Java"
      })
    }), "\n", (0,jsx_runtime.jsxs)(_components.blockquote, {
      children: ["\n", (0,jsx_runtime.jsx)(_components.p, {
        children: "One diagram, the whole course. Read it before chapter one, then again the week before the paper or interview."
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: (0,jsx_runtime.jsx)(_components.img, {
        alt: "Layer stack from Java source through javac and the JVM to the operating system",
        src: (__webpack_require__(85554)/* ["default"] */.A) + "",
        width: "1000",
        height: "600"
      })
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "what-the-diagram-shows",
      children: "What the diagram shows"
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "Java is four layers, and the interesting one is the third. Source compiles to bytecode that no CPU executes directly, the JVM loads that bytecode, lays objects out on a heap it owns, reclaims them with a garbage collector, and compiles the hot paths to native code at runtime. The JVM is focal because memory leaks, stop-the-world pauses, class loading, and the difference between a stack and a heap are all questions about that one box, not about the language."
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
85554(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.d(__webpack_exports__, {
  A: () => (__rspack_default_export)
});
/* export default */ const __rspack_default_export = ("data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTAwMCA2MDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgcm9sZT0iaW1nIiBhcmlhLWxhYmVsbGVkYnk9ImphdmEtcnVudGltZS1zdGFjay10aXRsZSBqYXZhLXJ1bnRpbWUtc3RhY2stZGVzYyI+CiAgICAgIDx0aXRsZSBpZD0iamF2YS1ydW50aW1lLXN0YWNrLXRpdGxlIj5XaGVyZSBKYXZhIGFjdHVhbGx5IHJ1bnM8L3RpdGxlPgogICAgICA8ZGVzYyBpZD0iamF2YS1ydW50aW1lLXN0YWNrLWRlc2MiPkZvdXIgbGF5ZXJzOiBKYXZhIHNvdXJjZSwgamF2YWMsIHRoZSBKVk0gd2l0aCBpdHMgY2xhc3MgbG9hZGVyIGFuZCBnYXJiYWdlIGNvbGxlY3RvciwgYW5kIHRoZSBvcGVyYXRpbmcgc3lzdGVtLjwvZGVzYz4KICAgICAgPGRlZnM+CiAgICAgICAgPG1hcmtlciBpZD0iamF2YS1ydW50aW1lLXN0YWNrLWFycm93IiBtYXJrZXJXaWR0aD0iOCIgbWFya2VySGVpZ2h0PSI2IiByZWZYPSI3IiByZWZZPSIzIiBvcmllbnQ9ImF1dG8iPjxwb2x5Z29uIHBvaW50cz0iMCAwLCA4IDMsIDAgNiIgZmlsbD0iIzRmNWQ3NSIvPjwvbWFya2VyPgogICAgICAgIDxtYXJrZXIgaWQ9ImphdmEtcnVudGltZS1zdGFjay1hcnJvdy1hY2NlbnQiIG1hcmtlcldpZHRoPSI4IiBtYXJrZXJIZWlnaHQ9IjYiIHJlZlg9IjciIHJlZlk9IjMiIG9yaWVudD0iYXV0byI+PHBvbHlnb24gcG9pbnRzPSIwIDAsIDggMywgMCA2IiBmaWxsPSIjMmU4NTU1Ii8+PC9tYXJrZXI+CiAgICAgICAgPG1hcmtlciBpZD0iamF2YS1ydW50aW1lLXN0YWNrLWFycm93LWxpbmsiIG1hcmtlcldpZHRoPSI4IiBtYXJrZXJIZWlnaHQ9IjYiIHJlZlg9IjciIHJlZlk9IjMiIG9yaWVudD0iYXV0byI+PHBvbHlnb24gcG9pbnRzPSIwIDAsIDggMywgMCA2IiBmaWxsPSIjMmU1YWE4Ii8+PC9tYXJrZXI+CiAgICAgIDwvZGVmcz4KCiAgICAgIDxyZWN0IHdpZHRoPSIxMDAwIiBoZWlnaHQ9IjYwMCIgZmlsbD0iI2ZmZmZmZiIvPgoKICAgICAgPHJlY3QgeD0iMTIwIiB5PSI3MiIgd2lkdGg9Ijg0MCIgaGVpZ2h0PSI2NCIgZmlsbD0iI2Y1ZjZmOCIvPgogICAgICA8bGluZSB4MT0iMTIwIiB5MT0iNzIiIHgyPSI5NjAiIHkyPSI3MiIgc3Ryb2tlPSJyZ2JhKDI2LDI3LDM1LDAuMTIpIiBzdHJva2Utd2lkdGg9IjEiLz4KICAgICAgPHRleHQgeD0iMTQwIiB5PSIxMDgiIGZpbGw9IiM3YTgzOTkiIGZvbnQtc2l6ZT0iOCIgZm9udC13ZWlnaHQ9IjYwMCIgZm9udC1mYW1pbHk9IidHZWlzdCBNb25vJywgdWktbW9ub3NwYWNlLCBtb25vc3BhY2UiIGxldHRlci1zcGFjaW5nPSIwLjE0ZW0iPkw0PC90ZXh0PgogICAgICA8dGV4dCB4PSIyMDQiIHk9IjEwOSIgZmlsbD0iIzFhMWIyMyIgZm9udC1zaXplPSIxNiIgZm9udC13ZWlnaHQ9IjYwMCIgZm9udC1mYW1pbHk9IidHZWlzdCcsIHN5c3RlbS11aSwgLWFwcGxlLXN5c3RlbSwgJ1NlZ29lIFVJJywgUm9ib3RvLCBzYW5zLXNlcmlmIj5Zb3VyIHNvdXJjZTwvdGV4dD4KICAgICAgPHRleHQgeD0iOTQwIiB5PSIxMDgiIGZpbGw9IiM0ZjVkNzUiIGZvbnQtc2l6ZT0iOCIgZm9udC1mYW1pbHk9IidHZWlzdCBNb25vJywgdWktbW9ub3NwYWNlLCBtb25vc3BhY2UiIHRleHQtYW5jaG9yPSJlbmQiIGxldHRlci1zcGFjaW5nPSIwLjA4ZW0iPi5qYXZhIGZpbGVzIC0gb25lIGNsYXNzIHBlciBmaWxlPC90ZXh0PgogICAgICA8cmVjdCB4PSIxMjAiIHk9IjEzNiIgd2lkdGg9Ijg0MCIgaGVpZ2h0PSI2NCIgZmlsbD0iI2ZmZmZmZiIvPgogICAgICA8bGluZSB4MT0iMTIwIiB5MT0iMTM2IiB4Mj0iOTYwIiB5Mj0iMTM2IiBzdHJva2U9InJnYmEoMjYsMjcsMzUsMC4xMikiIHN0cm9rZS13aWR0aD0iMSIvPgogICAgICA8dGV4dCB4PSIxNDAiIHk9IjE3MiIgZmlsbD0iIzdhODM5OSIgZm9udC1zaXplPSI4IiBmb250LXdlaWdodD0iNjAwIiBmb250LWZhbWlseT0iJ0dlaXN0IE1vbm8nLCB1aS1tb25vc3BhY2UsIG1vbm9zcGFjZSIgbGV0dGVyLXNwYWNpbmc9IjAuMTRlbSI+TDM8L3RleHQ+CiAgICAgIDx0ZXh0IHg9IjIwNCIgeT0iMTczIiBmaWxsPSIjMWExYjIzIiBmb250LXNpemU9IjE2IiBmb250LXdlaWdodD0iNjAwIiBmb250LWZhbWlseT0iJ0dlaXN0Jywgc3lzdGVtLXVpLCAtYXBwbGUtc3lzdGVtLCAnU2Vnb2UgVUknLCBSb2JvdG8sIHNhbnMtc2VyaWYiPmphdmFjPC90ZXh0PgogICAgICA8dGV4dCB4PSI5NDAiIHk9IjE3MiIgZmlsbD0iIzRmNWQ3NSIgZm9udC1zaXplPSI4IiBmb250LWZhbWlseT0iJ0dlaXN0IE1vbm8nLCB1aS1tb25vc3BhY2UsIG1vbm9zcGFjZSIgdGV4dC1hbmNob3I9ImVuZCIgbGV0dGVyLXNwYWNpbmc9IjAuMDhlbSI+Y29tcGlsZXMgdG8gcGxhdGZvcm0tbmV1dHJhbCBieXRlY29kZTwvdGV4dD4KICAgICAgPHJlY3QgeD0iMTIwIiB5PSIyMDAiIHdpZHRoPSI4NDAiIGhlaWdodD0iNjQiIGZpbGw9InJnYmEoNDYsMTMzLDg1LDAuMDgpIi8+CiAgICAgIDxyZWN0IHg9IjEyMCIgeT0iMjAwIiB3aWR0aD0iODQwIiBoZWlnaHQ9IjY0IiBmaWxsPSJub25lIiBzdHJva2U9IiMyZTg1NTUiIHN0cm9rZS13aWR0aD0iMSIvPgogICAgICA8bGluZSB4MT0iMTIwIiB5MT0iMjAwIiB4Mj0iOTYwIiB5Mj0iMjAwIiBzdHJva2U9InJnYmEoMjYsMjcsMzUsMC4xMikiIHN0cm9rZS13aWR0aD0iMSIvPgogICAgICA8dGV4dCB4PSIxNDAiIHk9IjIzNiIgZmlsbD0iIzJlODU1NSIgZm9udC1zaXplPSI4IiBmb250LXdlaWdodD0iNjAwIiBmb250LWZhbWlseT0iJ0dlaXN0IE1vbm8nLCB1aS1tb25vc3BhY2UsIG1vbm9zcGFjZSIgbGV0dGVyLXNwYWNpbmc9IjAuMTRlbSI+TDI8L3RleHQ+CiAgICAgIDx0ZXh0IHg9IjIwNCIgeT0iMjM3IiBmaWxsPSIjMWExYjIzIiBmb250LXNpemU9IjE2IiBmb250LXdlaWdodD0iNjAwIiBmb250LWZhbWlseT0iJ0dlaXN0Jywgc3lzdGVtLXVpLCAtYXBwbGUtc3lzdGVtLCAnU2Vnb2UgVUknLCBSb2JvdG8sIHNhbnMtc2VyaWYiPkpWTTwvdGV4dD4KICAgICAgPHRleHQgeD0iOTQwIiB5PSIyMzYiIGZpbGw9IiMyZTg1NTUiIGZvbnQtc2l6ZT0iOCIgZm9udC1mYW1pbHk9IidHZWlzdCBNb25vJywgdWktbW9ub3NwYWNlLCBtb25vc3BhY2UiIHRleHQtYW5jaG9yPSJlbmQiIGxldHRlci1zcGFjaW5nPSIwLjA4ZW0iPmNsYXNzIGxvYWRlciAtIGhlYXAgLSBHQyAtIEpJVDwvdGV4dD4KICAgICAgPHJlY3QgeD0iMTIwIiB5PSIyNjQiIHdpZHRoPSI4NDAiIGhlaWdodD0iNjQiIGZpbGw9IiNmZmZmZmYiLz4KICAgICAgPGxpbmUgeDE9IjEyMCIgeTE9IjI2NCIgeDI9Ijk2MCIgeTI9IjI2NCIgc3Ryb2tlPSJyZ2JhKDI2LDI3LDM1LDAuMTIpIiBzdHJva2Utd2lkdGg9IjEiLz4KICAgICAgPHRleHQgeD0iMTQwIiB5PSIzMDAiIGZpbGw9IiM3YTgzOTkiIGZvbnQtc2l6ZT0iOCIgZm9udC13ZWlnaHQ9IjYwMCIgZm9udC1mYW1pbHk9IidHZWlzdCBNb25vJywgdWktbW9ub3NwYWNlLCBtb25vc3BhY2UiIGxldHRlci1zcGFjaW5nPSIwLjE0ZW0iPkwxPC90ZXh0PgogICAgICA8dGV4dCB4PSIyMDQiIHk9IjMwMSIgZmlsbD0iIzFhMWIyMyIgZm9udC1zaXplPSIxNiIgZm9udC13ZWlnaHQ9IjYwMCIgZm9udC1mYW1pbHk9IidHZWlzdCcsIHN5c3RlbS11aSwgLWFwcGxlLXN5c3RlbSwgJ1NlZ29lIFVJJywgUm9ib3RvLCBzYW5zLXNlcmlmIj5PcGVyYXRpbmcgc3lzdGVtPC90ZXh0PgogICAgICA8dGV4dCB4PSI5NDAiIHk9IjMwMCIgZmlsbD0iIzRmNWQ3NSIgZm9udC1zaXplPSI4IiBmb250LWZhbWlseT0iJ0dlaXN0IE1vbm8nLCB1aS1tb25vc3BhY2UsIG1vbm9zcGFjZSIgdGV4dC1hbmNob3I9ImVuZCIgbGV0dGVyLXNwYWNpbmc9IjAuMDhlbSI+dGhyZWFkcywgZmlsZXMsIHNvY2tldHMsIG1lbW9yeTwvdGV4dD4KICAgICAgPGxpbmUgeDE9IjEyMCIgeTE9IjMyOCIgeDI9Ijk2MCIgeTI9IjMyOCIgc3Ryb2tlPSJyZ2JhKDI2LDI3LDM1LDAuMTIpIiBzdHJva2Utd2lkdGg9IjEiLz4KCiAgICAgIDxsaW5lIHgxPSI4MCIgeTE9IjUyOCIgeDI9IjkyMCIgeTI9IjUyOCIgc3Ryb2tlPSJyZ2JhKDI2LDI3LDM1LDAuMDgpIiBzdHJva2Utd2lkdGg9IjEiLz4KICAgICAgPHRleHQgeD0iODAiIHk9IjU1NiIgZmlsbD0iIzdhODM5OSIgZm9udC1zaXplPSI4IiBmb250LWZhbWlseT0iJ0dlaXN0IE1vbm8nLCB1aS1tb25vc3BhY2UsIG1vbm9zcGFjZSIgbGV0dGVyLXNwYWNpbmc9IjAuMTRlbSI+TEVHRU5EPC90ZXh0PgogICAgICA8cmVjdCB4PSIxNTYiIHk9IjU0NiIgd2lkdGg9IjE2IiBoZWlnaHQ9IjEyIiByeD0iMiIgZmlsbD0icmdiYSg0NiwxMzMsODUsMC4wOCkiIHN0cm9rZT0iIzJlODU1NSIgc3Ryb2tlLXdpZHRoPSIxIi8+CiAgICAgIDx0ZXh0IHg9IjE4MCIgeT0iNTU1IiBmaWxsPSIjNGY1ZDc1IiBmb250LXNpemU9IjgiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiBsZXR0ZXItc3BhY2luZz0iMC4wNmVtIj5USEUgTEFZRVIgSU5URVJWSUVXUyBUQVJHRVQ8L3RleHQ+CiAgICAgIDxyZWN0IHg9IjM0NCIgeT0iNTQ2IiB3aWR0aD0iMTYiIGhlaWdodD0iMTIiIHJ4PSIyIiBmaWxsPSIjZmZmZmZmIiBzdHJva2U9IiMxYTFiMjMiIHN0cm9rZS13aWR0aD0iMSIvPgogICAgICA8dGV4dCB4PSIzNjgiIHk9IjU1NSIgZmlsbD0iIzRmNWQ3NSIgZm9udC1zaXplPSI4IiBmb250LWZhbWlseT0iJ0dlaXN0IE1vbm8nLCB1aS1tb25vc3BhY2UsIG1vbm9zcGFjZSIgbGV0dGVyLXNwYWNpbmc9IjAuMDZlbSI+U1VQUE9SVElORyBMQVlFUjwvdGV4dD4KICAgIDwvc3ZnPg==");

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
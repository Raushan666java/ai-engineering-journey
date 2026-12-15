"use strict";
(self["webpackChunksite"] = self["webpackChunksite"] || []).push([["8179"], {
97234(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  metadata: () => (/* reexport */ site_docs_courses_network_cloud_ai_2027_visual_notes_md_f51_namespaceObject),
  "default": () => (/* binding */ MDXContent),
  frontMatter: () => (/* binding */ frontMatter),
  contentTitle: () => (/* binding */ contentTitle),
  toc: () => (/* binding */ toc),
  assets: () => (/* binding */ assets)
});

;// CONCATENATED MODULE: ./.docusaurus/docusaurus-plugin-content-docs/default/site-docs-courses-network-cloud-ai-2027-visual-notes-md-f51.json
var site_docs_courses_network_cloud_ai_2027_visual_notes_md_f51_namespaceObject = JSON.parse('{"id":"courses/network-cloud-ai-2027/visual-notes","title":"Visual Notes - Network, Cloud and AI Infrastructure 2027","description":"Visual notes - Network, Cloud and AI Infrastructure 2027. One diagram, the full picture: glance at it before the first chapter and again before the exam or interview.","source":"@site/docs/courses/network-cloud-ai-2027/visual-notes.md","sourceDirName":"courses/network-cloud-ai-2027","slug":"/network-cloud-ai-2027/visual-notes","permalink":"/ai-engineering-journey/network-cloud-ai-2027/visual-notes","draft":false,"unlisted":false,"editUrl":"https://github.com/Raushan666java/ai-engineering-journey/tree/main/site/docs/docs/courses/network-cloud-ai-2027/visual-notes.md","tags":[],"version":"current","lastUpdatedAt":1796629283000,"sidebarPosition":0,"frontMatter":{"id":"visual-notes","slug":"/network-cloud-ai-2027/visual-notes","title":"Visual Notes - Network, Cloud and AI Infrastructure 2027","sidebar_label":"Visual Notes","sidebar_position":0,"description":"Visual notes - Network, Cloud and AI Infrastructure 2027. One diagram, the full picture: glance at it before the first chapter and again before the exam or interview."},"sidebar":"course-network-cloud-ai-2027"}')
// EXTERNAL MODULE: ./node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(74848);
// EXTERNAL MODULE: ./node_modules/@mdx-js/react/lib/index.js
var lib = __webpack_require__(28453);
;// CONCATENATED MODULE: ./docs/courses/network-cloud-ai-2027/visual-notes.md


const frontMatter = {
	id: 'visual-notes',
	slug: '/network-cloud-ai-2027/visual-notes',
	title: 'Visual Notes - Network, Cloud and AI Infrastructure 2027',
	sidebar_label: 'Visual Notes',
	sidebar_position: 0,
	description: 'Visual notes - Network, Cloud and AI Infrastructure 2027. One diagram, the full picture: glance at it before the first chapter and again before the exam or interview.'
};
const contentTitle = 'Visual Notes - Network, Cloud and AI Infrastructure 2027';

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
}, {
  "value": "Course practice checkpoint",
  "id": "course-practice-checkpoint",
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
    strong: "strong",
    ...(0,lib/* .useMDXComponents */.R)(),
    ...props.components
  };
  return (0,jsx_runtime.jsxs)(jsx_runtime.Fragment, {
    children: [(0,jsx_runtime.jsx)(_components.header, {
      children: (0,jsx_runtime.jsx)(_components.h1, {
        id: "visual-notes---network-cloud-and-ai-infrastructure-2027",
        children: "Visual Notes - Network, Cloud and AI Infrastructure 2027"
      })
    }), "\n", (0,jsx_runtime.jsxs)(_components.blockquote, {
      children: ["\n", (0,jsx_runtime.jsx)(_components.p, {
        children: "One diagram, the whole course. Read it before chapter one, then again the week before the paper or interview."
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: (0,jsx_runtime.jsx)(_components.img, {
        alt: "Gantt chart of six phases across twenty-four weeks",
        src: (__webpack_require__(64984)/* ["default"] */.A) + "",
        width: "1000",
        height: "600"
      })
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "what-the-diagram-shows",
      children: "What the diagram shows"
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "Six phases of four weeks each, and the order is the whole plan. Linux and networking come first because every later tool assumes them; CCNA comes second because it is the vocabulary the rest of the plan is written in; Linux operations and Python come third so you can automate what you just learned; AWS and Docker come fourth because that is where the infrastructure actually lives; CI/CD, Terraform and Kubernetes come fifth because that is what a job interview calls \"production\"; AI infrastructure and the portfolio come last because they are the differentiator, not the foundation."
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
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "course-practice-checkpoint",
      children: "Course practice checkpoint"
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "An inference service works internally but clients cannot connect after a release. Trace the request path and decide what to check first."
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: [(0,jsx_runtime.jsx)(_components.strong, {
        children: "Answer check."
      }), " Check name resolution, the load-balancer health state, network policy, and the service logs in order. Use evidence from each hop to narrow the fault."]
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
64984(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.d(__webpack_exports__, {
  A: () => (__rspack_default_export)
});
/* export default */ const __rspack_default_export = ("data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTAwMCA2MDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgcm9sZT0iaW1nIiBhcmlhLWxhYmVsbGVkYnk9Im5ldHdvcmstY2xvdWQtYWktMjAyNy1waGFzZXMtdGl0bGUgbmV0d29yay1jbG91ZC1haS0yMDI3LXBoYXNlcy1kZXNjIj4KICAgICAgPHRpdGxlIGlkPSJuZXR3b3JrLWNsb3VkLWFpLTIwMjctcGhhc2VzLXRpdGxlIj5Ud2VudHktZm91ciB3ZWVrcywgc2l4IHBoYXNlczwvdGl0bGU+CiAgICAgIDxkZXNjIGlkPSJuZXR3b3JrLWNsb3VkLWFpLTIwMjctcGhhc2VzLWRlc2MiPlNpeCBwaGFzZXMgb3ZlciB0d2VudHktZm91ciB3ZWVrczogTGludXggYW5kIG5ldHdvcmtpbmcsIENDTkEgY29yZSwgTGludXggb3BlcmF0aW9ucyBhbmQgUHl0aG9uLCBBV1MgYW5kIERvY2tlciwgQ0kvQ0QgYW5kIEt1YmVybmV0ZXMsIHRoZW4gQUkgaW5mcmFzdHJ1Y3R1cmUgYW5kIHBvcnRmb2xpby48L2Rlc2M+CiAgICAgIDxkZWZzPgogICAgICAgIDxtYXJrZXIgaWQ9Im5ldHdvcmstY2xvdWQtYWktMjAyNy1waGFzZXMtYXJyb3ciIG1hcmtlcldpZHRoPSI4IiBtYXJrZXJIZWlnaHQ9IjYiIHJlZlg9IjciIHJlZlk9IjMiIG9yaWVudD0iYXV0byI+PHBvbHlnb24gcG9pbnRzPSIwIDAsIDggMywgMCA2IiBmaWxsPSIjNGY1ZDc1Ii8+PC9tYXJrZXI+CiAgICAgICAgPG1hcmtlciBpZD0ibmV0d29yay1jbG91ZC1haS0yMDI3LXBoYXNlcy1hcnJvdy1hY2NlbnQiIG1hcmtlcldpZHRoPSI4IiBtYXJrZXJIZWlnaHQ9IjYiIHJlZlg9IjciIHJlZlk9IjMiIG9yaWVudD0iYXV0byI+PHBvbHlnb24gcG9pbnRzPSIwIDAsIDggMywgMCA2IiBmaWxsPSIjMmU4NTU1Ii8+PC9tYXJrZXI+CiAgICAgICAgPG1hcmtlciBpZD0ibmV0d29yay1jbG91ZC1haS0yMDI3LXBoYXNlcy1hcnJvdy1saW5rIiBtYXJrZXJXaWR0aD0iOCIgbWFya2VySGVpZ2h0PSI2IiByZWZYPSI3IiByZWZZPSIzIiBvcmllbnQ9ImF1dG8iPjxwb2x5Z29uIHBvaW50cz0iMCAwLCA4IDMsIDAgNiIgZmlsbD0iIzJlNWFhOCIvPjwvbWFya2VyPgogICAgICA8L2RlZnM+CgogICAgICA8cmVjdCB3aWR0aD0iMTAwMCIgaGVpZ2h0PSI2MDAiIGZpbGw9IiNmZmZmZmYiLz4KCiAgICAgIDxsaW5lIHgxPSIyNjAiIHkxPSIxMDgiIHgyPSIyNjAiIHkyPSIzOTIiIHN0cm9rZT0icmdiYSgyNiwyNywzNSwwLjA4KSIgc3Ryb2tlLXdpZHRoPSIxIi8+CiAgICAgIDx0ZXh0IHg9IjI2MCIgeT0iMTAwIiBmaWxsPSIjN2E4Mzk5IiBmb250LXNpemU9IjgiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5XMDwvdGV4dD4KICAgICAgPGxpbmUgeDE9IjM2Ni42NjY2NjY2NjY2NjY2MyIgeTE9IjEwOCIgeDI9IjM2Ni42NjY2NjY2NjY2NjY2MyIgeTI9IjM5MiIgc3Ryb2tlPSJyZ2JhKDI2LDI3LDM1LDAuMDgpIiBzdHJva2Utd2lkdGg9IjEiLz4KICAgICAgPHRleHQgeD0iMzY2LjY2NjY2NjY2NjY2NjYzIiB5PSIxMDAiIGZpbGw9IiM3YTgzOTkiIGZvbnQtc2l6ZT0iOCIgZm9udC1mYW1pbHk9IidHZWlzdCBNb25vJywgdWktbW9ub3NwYWNlLCBtb25vc3BhY2UiIHRleHQtYW5jaG9yPSJtaWRkbGUiPlc0PC90ZXh0PgogICAgICA8bGluZSB4MT0iNDczLjMzMzMzMzMzMzMzMzMiIHkxPSIxMDgiIHgyPSI0NzMuMzMzMzMzMzMzMzMzMyIgeTI9IjM5MiIgc3Ryb2tlPSJyZ2JhKDI2LDI3LDM1LDAuMDgpIiBzdHJva2Utd2lkdGg9IjEiLz4KICAgICAgPHRleHQgeD0iNDczLjMzMzMzMzMzMzMzMzMiIHk9IjEwMCIgZmlsbD0iIzdhODM5OSIgZm9udC1zaXplPSI4IiBmb250LWZhbWlseT0iJ0dlaXN0IE1vbm8nLCB1aS1tb25vc3BhY2UsIG1vbm9zcGFjZSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+Vzg8L3RleHQ+CiAgICAgIDxsaW5lIHgxPSI1ODAiIHkxPSIxMDgiIHgyPSI1ODAiIHkyPSIzOTIiIHN0cm9rZT0icmdiYSgyNiwyNywzNSwwLjA4KSIgc3Ryb2tlLXdpZHRoPSIxIi8+CiAgICAgIDx0ZXh0IHg9IjU4MCIgeT0iMTAwIiBmaWxsPSIjN2E4Mzk5IiBmb250LXNpemU9IjgiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5XMTI8L3RleHQ+CiAgICAgIDxsaW5lIHgxPSI2ODYuNjY2NjY2NjY2NjY2NiIgeTE9IjEwOCIgeDI9IjY4Ni42NjY2NjY2NjY2NjY2IiB5Mj0iMzkyIiBzdHJva2U9InJnYmEoMjYsMjcsMzUsMC4wOCkiIHN0cm9rZS13aWR0aD0iMSIvPgogICAgICA8dGV4dCB4PSI2ODYuNjY2NjY2NjY2NjY2NiIgeT0iMTAwIiBmaWxsPSIjN2E4Mzk5IiBmb250LXNpemU9IjgiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5XMTY8L3RleHQ+CiAgICAgIDxsaW5lIHgxPSI3OTMuMzMzMzMzMzMzMzMzNCIgeTE9IjEwOCIgeDI9Ijc5My4zMzMzMzMzMzMzMzM0IiB5Mj0iMzkyIiBzdHJva2U9InJnYmEoMjYsMjcsMzUsMC4wOCkiIHN0cm9rZS13aWR0aD0iMSIvPgogICAgICA8dGV4dCB4PSI3OTMuMzMzMzMzMzMzMzMzNCIgeT0iMTAwIiBmaWxsPSIjN2E4Mzk5IiBmb250LXNpemU9IjgiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5XMjA8L3RleHQ+CiAgICAgIDxsaW5lIHgxPSI5MDAiIHkxPSIxMDgiIHgyPSI5MDAiIHkyPSIzOTIiIHN0cm9rZT0icmdiYSgyNiwyNywzNSwwLjA4KSIgc3Ryb2tlLXdpZHRoPSIxIi8+CiAgICAgIDx0ZXh0IHg9IjkwMCIgeT0iMTAwIiBmaWxsPSIjN2E4Mzk5IiBmb250LXNpemU9IjgiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5XMjQ8L3RleHQ+CiAgICAgIDx0ZXh0IHg9IjI0MCIgeT0iMTQwIiBmaWxsPSIjMWExYjIzIiBmb250LXNpemU9IjEyIiBmb250LXdlaWdodD0iNjAwIiBmb250LWZhbWlseT0iJ0dlaXN0Jywgc3lzdGVtLXVpLCAtYXBwbGUtc3lzdGVtLCAnU2Vnb2UgVUknLCBSb2JvdG8sIHNhbnMtc2VyaWYiIHRleHQtYW5jaG9yPSJlbmQiPkxpbnV4ICsgbmV0d29ya2luZzwvdGV4dD4KICAgICAgPHRleHQgeD0iMjQwIiB5PSIxNTQiIGZpbGw9IiM3YTgzOTkiIGZvbnQtc2l6ZT0iOCIgZm9udC1mYW1pbHk9IidHZWlzdCBNb25vJywgdWktbW9ub3NwYWNlLCBtb25vc3BhY2UiIHRleHQtYW5jaG9yPSJlbmQiIGxldHRlci1zcGFjaW5nPSIwLjA2ZW0iPndlZWtzIDEtNDwvdGV4dD4KICAgICAgPHJlY3QgeD0iMjYwIiB5PSIxMjgiIHdpZHRoPSIxMDYuNjY2NjY2NjY2NjY2NjMiIGhlaWdodD0iMjAiIHJ4PSI0IiBmaWxsPSJyZ2JhKDI2LDI3LDM1LDAuMDUpIiBzdHJva2U9IiM0ZjVkNzUiIHN0cm9rZS13aWR0aD0iMSIvPgogICAgICA8dGV4dCB4PSIyNzAiIHk9IjE0MiIgZmlsbD0iIzRmNWQ3NSIgZm9udC1zaXplPSI4IiBmb250LWZhbWlseT0iJ0dlaXN0IE1vbm8nLCB1aS1tb25vc3BhY2UsIG1vbm9zcGFjZSIgbGV0dGVyLXNwYWNpbmc9IjAuMDZlbSI+NCB3ZWVrczwvdGV4dD4KICAgICAgPHRleHQgeD0iMjQwIiB5PSIxODQiIGZpbGw9IiMxYTFiMjMiIGZvbnQtc2l6ZT0iMTIiIGZvbnQtd2VpZ2h0PSI2MDAiIGZvbnQtZmFtaWx5PSInR2Vpc3QnLCBzeXN0ZW0tdWksIC1hcHBsZS1zeXN0ZW0sICdTZWdvZSBVSScsIFJvYm90bywgc2Fucy1zZXJpZiIgdGV4dC1hbmNob3I9ImVuZCI+Q0NOQSBjb3JlPC90ZXh0PgogICAgICA8dGV4dCB4PSIyNDAiIHk9IjE5OCIgZmlsbD0iIzdhODM5OSIgZm9udC1zaXplPSI4IiBmb250LWZhbWlseT0iJ0dlaXN0IE1vbm8nLCB1aS1tb25vc3BhY2UsIG1vbm9zcGFjZSIgdGV4dC1hbmNob3I9ImVuZCIgbGV0dGVyLXNwYWNpbmc9IjAuMDZlbSI+d2Vla3MgNS04PC90ZXh0PgogICAgICA8cmVjdCB4PSIzNjYuNjY2NjY2NjY2NjY2NjMiIHk9IjE3MiIgd2lkdGg9IjEwNi42NjY2NjY2NjY2NjY2OSIgaGVpZ2h0PSIyMCIgcng9IjQiIGZpbGw9InJnYmEoMjYsMjcsMzUsMC4wNSkiIHN0cm9rZT0iIzRmNWQ3NSIgc3Ryb2tlLXdpZHRoPSIxIi8+CiAgICAgIDx0ZXh0IHg9IjM3Ni42NjY2NjY2NjY2NjY2MyIgeT0iMTg2IiBmaWxsPSIjNGY1ZDc1IiBmb250LXNpemU9IjgiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiBsZXR0ZXItc3BhY2luZz0iMC4wNmVtIj40IHdlZWtzPC90ZXh0PgogICAgICA8dGV4dCB4PSIyNDAiIHk9IjIyOCIgZmlsbD0iIzFhMWIyMyIgZm9udC1zaXplPSIxMiIgZm9udC13ZWlnaHQ9IjYwMCIgZm9udC1mYW1pbHk9IidHZWlzdCcsIHN5c3RlbS11aSwgLWFwcGxlLXN5c3RlbSwgJ1NlZ29lIFVJJywgUm9ib3RvLCBzYW5zLXNlcmlmIiB0ZXh0LWFuY2hvcj0iZW5kIj5MaW51eCBvcHMgKyBQeXRob248L3RleHQ+CiAgICAgIDx0ZXh0IHg9IjI0MCIgeT0iMjQyIiBmaWxsPSIjN2E4Mzk5IiBmb250LXNpemU9IjgiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiB0ZXh0LWFuY2hvcj0iZW5kIiBsZXR0ZXItc3BhY2luZz0iMC4wNmVtIj53ZWVrcyA5LTEyPC90ZXh0PgogICAgICA8cmVjdCB4PSI0NzMuMzMzMzMzMzMzMzMzMyIgeT0iMjE2IiB3aWR0aD0iMTA2LjY2NjY2NjY2NjY2NjY5IiBoZWlnaHQ9IjIwIiByeD0iNCIgZmlsbD0icmdiYSgyNiwyNywzNSwwLjA1KSIgc3Ryb2tlPSIjNGY1ZDc1IiBzdHJva2Utd2lkdGg9IjEiLz4KICAgICAgPHRleHQgeD0iNDgzLjMzMzMzMzMzMzMzMzMiIHk9IjIzMCIgZmlsbD0iIzRmNWQ3NSIgZm9udC1zaXplPSI4IiBmb250LWZhbWlseT0iJ0dlaXN0IE1vbm8nLCB1aS1tb25vc3BhY2UsIG1vbm9zcGFjZSIgbGV0dGVyLXNwYWNpbmc9IjAuMDZlbSI+NCB3ZWVrczwvdGV4dD4KICAgICAgPHRleHQgeD0iMjQwIiB5PSIyNzIiIGZpbGw9IiMxYTFiMjMiIGZvbnQtc2l6ZT0iMTIiIGZvbnQtd2VpZ2h0PSI2MDAiIGZvbnQtZmFtaWx5PSInR2Vpc3QnLCBzeXN0ZW0tdWksIC1hcHBsZS1zeXN0ZW0sICdTZWdvZSBVSScsIFJvYm90bywgc2Fucy1zZXJpZiIgdGV4dC1hbmNob3I9ImVuZCI+QVdTICsgRG9ja2VyPC90ZXh0PgogICAgICA8dGV4dCB4PSIyNDAiIHk9IjI4NiIgZmlsbD0iIzdhODM5OSIgZm9udC1zaXplPSI4IiBmb250LWZhbWlseT0iJ0dlaXN0IE1vbm8nLCB1aS1tb25vc3BhY2UsIG1vbm9zcGFjZSIgdGV4dC1hbmNob3I9ImVuZCIgbGV0dGVyLXNwYWNpbmc9IjAuMDZlbSI+d2Vla3MgMTMtMTY8L3RleHQ+CiAgICAgIDxyZWN0IHg9IjU4MCIgeT0iMjYwIiB3aWR0aD0iMTA2LjY2NjY2NjY2NjY2NjYzIiBoZWlnaHQ9IjIwIiByeD0iNCIgZmlsbD0icmdiYSgyNiwyNywzNSwwLjA1KSIgc3Ryb2tlPSIjNGY1ZDc1IiBzdHJva2Utd2lkdGg9IjEiLz4KICAgICAgPHRleHQgeD0iNTkwIiB5PSIyNzQiIGZpbGw9IiM0ZjVkNzUiIGZvbnQtc2l6ZT0iOCIgZm9udC1mYW1pbHk9IidHZWlzdCBNb25vJywgdWktbW9ub3NwYWNlLCBtb25vc3BhY2UiIGxldHRlci1zcGFjaW5nPSIwLjA2ZW0iPjQgd2Vla3M8L3RleHQ+CiAgICAgIDx0ZXh0IHg9IjI0MCIgeT0iMzE2IiBmaWxsPSIjMWExYjIzIiBmb250LXNpemU9IjEyIiBmb250LXdlaWdodD0iNjAwIiBmb250LWZhbWlseT0iJ0dlaXN0Jywgc3lzdGVtLXVpLCAtYXBwbGUtc3lzdGVtLCAnU2Vnb2UgVUknLCBSb2JvdG8sIHNhbnMtc2VyaWYiIHRleHQtYW5jaG9yPSJlbmQiPkNJL0NEICsgVGVycmFmb3JtICsgSzhzPC90ZXh0PgogICAgICA8dGV4dCB4PSIyNDAiIHk9IjMzMCIgZmlsbD0iIzdhODM5OSIgZm9udC1zaXplPSI4IiBmb250LWZhbWlseT0iJ0dlaXN0IE1vbm8nLCB1aS1tb25vc3BhY2UsIG1vbm9zcGFjZSIgdGV4dC1hbmNob3I9ImVuZCIgbGV0dGVyLXNwYWNpbmc9IjAuMDZlbSI+d2Vla3MgMTctMjA8L3RleHQ+CiAgICAgIDxyZWN0IHg9IjY4Ni42NjY2NjY2NjY2NjY2IiB5PSIzMDQiIHdpZHRoPSIxMDYuNjY2NjY2NjY2NjY2NzQiIGhlaWdodD0iMjAiIHJ4PSI0IiBmaWxsPSJyZ2JhKDI2LDI3LDM1LDAuMDUpIiBzdHJva2U9IiM0ZjVkNzUiIHN0cm9rZS13aWR0aD0iMSIvPgogICAgICA8dGV4dCB4PSI2OTYuNjY2NjY2NjY2NjY2NiIgeT0iMzE4IiBmaWxsPSIjNGY1ZDc1IiBmb250LXNpemU9IjgiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiBsZXR0ZXItc3BhY2luZz0iMC4wNmVtIj40IHdlZWtzPC90ZXh0PgogICAgICA8dGV4dCB4PSIyNDAiIHk9IjM2MCIgZmlsbD0iIzFhMWIyMyIgZm9udC1zaXplPSIxMiIgZm9udC13ZWlnaHQ9IjYwMCIgZm9udC1mYW1pbHk9IidHZWlzdCcsIHN5c3RlbS11aSwgLWFwcGxlLXN5c3RlbSwgJ1NlZ29lIFVJJywgUm9ib3RvLCBzYW5zLXNlcmlmIiB0ZXh0LWFuY2hvcj0iZW5kIj5BSSBpbmZyYSArIHBvcnRmb2xpbzwvdGV4dD4KICAgICAgPHRleHQgeD0iMjQwIiB5PSIzNzQiIGZpbGw9IiM3YTgzOTkiIGZvbnQtc2l6ZT0iOCIgZm9udC1mYW1pbHk9IidHZWlzdCBNb25vJywgdWktbW9ub3NwYWNlLCBtb25vc3BhY2UiIHRleHQtYW5jaG9yPSJlbmQiIGxldHRlci1zcGFjaW5nPSIwLjA2ZW0iPndlZWtzIDIxLTI0PC90ZXh0PgogICAgICA8cmVjdCB4PSI3OTMuMzMzMzMzMzMzMzMzNCIgeT0iMzQ4IiB3aWR0aD0iMTA2LjY2NjY2NjY2NjY2NjYzIiBoZWlnaHQ9IjIwIiByeD0iNCIgZmlsbD0icmdiYSg0NiwxMzMsODUsMC4wOCkiIHN0cm9rZT0iIzJlODU1NSIgc3Ryb2tlLXdpZHRoPSIxIi8+CiAgICAgIDx0ZXh0IHg9IjgwMy4zMzMzMzMzMzMzMzM0IiB5PSIzNjIiIGZpbGw9IiMyZTg1NTUiIGZvbnQtc2l6ZT0iOCIgZm9udC1mYW1pbHk9IidHZWlzdCBNb25vJywgdWktbW9ub3NwYWNlLCBtb25vc3BhY2UiIGxldHRlci1zcGFjaW5nPSIwLjA2ZW0iPjQgd2Vla3M8L3RleHQ+CiAgICAgIDxsaW5lIHgxPSIyNjAiIHkxPSIzOTIiIHgyPSI5MDAiIHkyPSIzOTIiIHN0cm9rZT0icmdiYSgyNiwyNywzNSwwLjEyKSIgc3Ryb2tlLXdpZHRoPSIxIi8+CgogICAgICA8bGluZSB4MT0iODAiIHkxPSI1MjgiIHgyPSI5MjAiIHkyPSI1MjgiIHN0cm9rZT0icmdiYSgyNiwyNywzNSwwLjA4KSIgc3Ryb2tlLXdpZHRoPSIxIi8+CiAgICAgIDx0ZXh0IHg9IjgwIiB5PSI1NTYiIGZpbGw9IiM3YTgzOTkiIGZvbnQtc2l6ZT0iOCIgZm9udC1mYW1pbHk9IidHZWlzdCBNb25vJywgdWktbW9ub3NwYWNlLCBtb25vc3BhY2UiIGxldHRlci1zcGFjaW5nPSIwLjE0ZW0iPkxFR0VORDwvdGV4dD4KICAgICAgPHJlY3QgeD0iMTU2IiB5PSI1NDYiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxMiIgcng9IjIiIGZpbGw9IiNmZmZmZmYiIHN0cm9rZT0iIzFhMWIyMyIgc3Ryb2tlLXdpZHRoPSIxIi8+CiAgICAgIDx0ZXh0IHg9IjE4MCIgeT0iNTU1IiBmaWxsPSIjNGY1ZDc1IiBmb250LXNpemU9IjgiIGZvbnQtZmFtaWx5PSInR2Vpc3QgTW9ubycsIHVpLW1vbm9zcGFjZSwgbW9ub3NwYWNlIiBsZXR0ZXItc3BhY2luZz0iMC4wNmVtIj5QSEFTRTwvdGV4dD4KICAgICAgPHJlY3QgeD0iMjM2IiB5PSI1NDYiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxMiIgcng9IjIiIGZpbGw9InJnYmEoNDYsMTMzLDg1LDAuMDgpIiBzdHJva2U9IiMyZTg1NTUiIHN0cm9rZS13aWR0aD0iMSIvPgogICAgICA8dGV4dCB4PSIyNjAiIHk9IjU1NSIgZmlsbD0iIzRmNWQ3NSIgZm9udC1zaXplPSI4IiBmb250LWZhbWlseT0iJ0dlaXN0IE1vbm8nLCB1aS1tb25vc3BhY2UsIG1vbm9zcGFjZSIgbGV0dGVyLXNwYWNpbmc9IjAuMDZlbSI+UEhBU0UgVEhBVCBMQU5EUyBUSEUgSk9CPC90ZXh0PgogICAgPC9zdmc+");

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
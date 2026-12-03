"use strict";
(self["webpackChunksite"] = self["webpackChunksite"] || []).push([["62939"], {
36631(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  metadata: () => (/* reexport */ site_docs_courses_ai_engineering_placement_00_core_computer_science_index_md_d5f_namespaceObject),
  "default": () => (/* binding */ MDXContent),
  frontMatter: () => (/* binding */ frontMatter),
  contentTitle: () => (/* binding */ contentTitle),
  toc: () => (/* binding */ toc),
  assets: () => (/* binding */ assets)
});

;// CONCATENATED MODULE: ./.docusaurus/docusaurus-plugin-content-docs/default/site-docs-courses-ai-engineering-placement-00-core-computer-science-index-md-d5f.json
var site_docs_courses_ai_engineering_placement_00_core_computer_science_index_md_d5f_namespaceObject = JSON.parse('{"id":"courses/ai-engineering-placement/core-computer-science/index","title":"Core Computer Science for AI Engineers","description":"Operating systems, networks, database internals and architecture questions asked in every backend interview, with worked answers and diagrams.","source":"@site/docs/courses/ai-engineering-placement/00-core-computer-science/index.md","sourceDirName":"courses/ai-engineering-placement/00-core-computer-science","slug":"/ai-engineering-placement/00-core-computer-science","permalink":"/ai-engineering-journey/ai-engineering-placement/00-core-computer-science","draft":false,"unlisted":false,"editUrl":"https://github.com/Raushan666java/ai-engineering-journey/tree/main/site/docs/docs/courses/ai-engineering-placement/00-core-computer-science/index.md","tags":[],"version":"current","lastUpdatedAt":1795160360000,"sidebarPosition":8,"frontMatter":{"id":"index","slug":"/ai-engineering-placement/00-core-computer-science","title":"Core Computer Science for AI Engineers","sidebar_label":"Core Computer Science for AI Engineers","sidebar_position":8,"description":"Operating systems, networks, database internals and architecture questions asked in every backend interview, with worked answers and diagrams."},"sidebar":"placementSidebar","previous":{"title":"Visual Notes","permalink":"/ai-engineering-journey/ai-engineering-placement/visual-notes"},"next":{"title":"Computer Networks for AI Engineers","permalink":"/ai-engineering-journey/ai-engineering-placement/00-core-computer-science/01-computer-networks"}}')
// EXTERNAL MODULE: ./node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(74848);
// EXTERNAL MODULE: ./node_modules/@mdx-js/react/lib/index.js
var lib = __webpack_require__(28453);
;// CONCATENATED MODULE: ./docs/courses/ai-engineering-placement/00-core-computer-science/index.md


const frontMatter = {
	id: 'index',
	slug: '/ai-engineering-placement/00-core-computer-science',
	title: 'Core Computer Science for AI Engineers',
	sidebar_label: 'Core Computer Science for AI Engineers',
	sidebar_position: 8,
	description: 'Operating systems, networks, database internals and architecture questions asked in every backend interview, with worked answers and diagrams.'
};
const contentTitle = 'Core Computer Science for AI Engineers';

const assets = {

};



const toc = [{
  "value": "Overview",
  "id": "overview",
  "level": 2
}, {
  "value": "Learning Path",
  "id": "learning-path",
  "level": 2
}];
function _createMdxContent(props) {
  const _components = {
    a: "a",
    blockquote: "blockquote",
    h1: "h1",
    h2: "h2",
    header: "header",
    li: "li",
    ol: "ol",
    p: "p",
    strong: "strong",
    table: "table",
    tbody: "tbody",
    td: "td",
    th: "th",
    thead: "thead",
    tr: "tr",
    ...(0,lib/* .useMDXComponents */.R)(),
    ...props.components
  };
  return (0,jsx_runtime.jsxs)(jsx_runtime.Fragment, {
    children: [(0,jsx_runtime.jsx)(_components.header, {
      children: (0,jsx_runtime.jsx)(_components.h1, {
        id: "core-computer-science-for-ai-engineers",
        children: "Core Computer Science for AI Engineers"
      })
    }), "\n", (0,jsx_runtime.jsxs)(_components.blockquote, {
      children: ["\n", (0,jsx_runtime.jsxs)(_components.p, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Visual Notes"
        }), ": one-diagram revision cheat-sheet — ", (0,jsx_runtime.jsx)(_components.a, {
          href: "/ai-engineering-journey/ai-engineering-placement/00-core-computer-science/visual-notes",
          children: "Visual Notes →"
        })]
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "overview",
      children: "Overview"
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "This section bridges the gap between traditional computer science fundamentals and modern AI engineering. Each chapter is written from a practitioner's perspective — the way engineers at Google,.\nMeta, and top AI labs think about these systems. You won't find academic proofs or textbook trivia here; you'll find the mental models,.\nperformance intuition, and practical knowledge that separates senior engineers from junior ones."
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", (0,jsx_runtime.jsxs)(_components.table, {
      children: [(0,jsx_runtime.jsx)(_components.thead, {
        children: (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.th, {
            children: "#"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Chapter"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "What You'll Learn"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Why It Matters for AI"
          })]
        })
      }), (0,jsx_runtime.jsxs)(_components.tbody, {
        children: [(0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "01"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: (0,jsx_runtime.jsx)(_components.a, {
              href: "/ai-engineering-journey/ai-engineering-placement/00-core-computer-science/01-computer-networks",
              children: "Computer Networks"
            })
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "HTTP/2, TCP/IP, DNS, load balancing, CDN, WebSocket, gRPC, API gateways"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Serving models, distributed training, edge inference, API design"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "02"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: (0,jsx_runtime.jsx)(_components.a, {
              href: "/ai-engineering-journey/ai-engineering-placement/00-core-computer-science/02-operating-systems",
              children: "Operating Systems"
            })
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Processes, threads, memory management, file systems, I/O models, containers, cgroups"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Containerization, resource isolation, performance tuning, debugging"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "03"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: (0,jsx_runtime.jsx)(_components.a, {
              href: "/ai-engineering-journey/ai-engineering-placement/00-core-computer-science/03-database-internals",
              children: "Database Internals"
            })
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "B-tree vs LSM, indexing, query planning, transactions, MVCC, replication, sharding, Raft"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Data pipelines, feature stores, vector DBs, transaction design"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "04"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: (0,jsx_runtime.jsx)(_components.a, {
              href: "/ai-engineering-journey/ai-engineering-placement/00-core-computer-science/04-computer-architecture",
              children: "Computer Architecture"
            })
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "CPU pipeline, caching, NUMA, SIMD, GPU architecture, memory bandwidth, roofline model"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Model optimization, inference latency, GPU utilization, quantization"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "05"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: (0,jsx_runtime.jsx)(_components.a, {
              href: "/ai-engineering-journey/ai-engineering-placement/00-core-computer-science/05-oop-design-patterns",
              children: "OOP & Design Patterns"
            })
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "SOLID, composition vs inheritance, GoF patterns, clean architecture, functional vs OOP"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Framework design, codebases at scale, API design, maintainable AI systems"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "06"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: (0,jsx_runtime.jsx)(_components.a, {
              href: "/ai-engineering-journey/ai-engineering-placement/00-core-computer-science/06-ethical-hacking",
              children: "Ethical Hacking & Security Case Studies"
            })
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "threat actors, Salt Typhoon, UPI fraud, Wi-Fi/mobile attacks, legal framework, defenses"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Securing AI infrastructure, fraud detection, compliance, incident response"
          })]
        })]
      })]
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "learning-path",
      children: "Learning Path"
    }), "\n", (0,jsx_runtime.jsxs)(_components.ol, {
      children: ["\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: ["Start with ", (0,jsx_runtime.jsx)(_components.strong, {
          children: "Computer Networks"
        }), " — every AI system is a distributed system"]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: ["Then ", (0,jsx_runtime.jsx)(_components.strong, {
          children: "Operating Systems"
        }), " — containers and resource management are daily reality"]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: ["Follow with ", (0,jsx_runtime.jsx)(_components.strong, {
          children: "Database Internals"
        }), " — data is the foundation of ML"]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: ["Study ", (0,jsx_runtime.jsx)(_components.strong, {
          children: "Computer Architecture"
        }), " — understand why your model runs slow/fast"]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: ["Finish with ", (0,jsx_runtime.jsx)(_components.strong, {
          children: "OOP & Design Patterns"
        }), " — write code that scales with your team"]
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "Each chapter follows the same structure: Learning Objectives, Theory, TypeScript Examples, Summary, Practical Takeaways, Chapter Quiz (5 MCQ), and Exercises."
    }), "\n", (0,jsx_runtime.jsxs)(_components.blockquote, {
      children: ["\n", (0,jsx_runtime.jsxs)(_components.p, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Start"
        }), ": ", (0,jsx_runtime.jsx)(_components.a, {
          href: "/ai-engineering-journey/ai-engineering-placement/00-core-computer-science/01-computer-networks",
          children: "01 — Computer Networks →"
        })]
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
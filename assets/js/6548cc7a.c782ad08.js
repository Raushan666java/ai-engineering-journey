"use strict";
(self["webpackChunksite"] = self["webpackChunksite"] || []).push([["27663"], {
26330(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  metadata: () => (/* reexport */ site_docs_courses_compiler_design_index_md_654_namespaceObject),
  "default": () => (/* binding */ MDXContent),
  frontMatter: () => (/* binding */ frontMatter),
  contentTitle: () => (/* binding */ contentTitle),
  toc: () => (/* binding */ toc),
  assets: () => (/* binding */ assets)
});

;// CONCATENATED MODULE: ./.docusaurus/docusaurus-plugin-content-docs/default/site-docs-courses-compiler-design-index-md-654.json
var site_docs_courses_compiler_design_index_md_654_namespaceObject = JSON.parse('{"id":"courses/compiler-design/index","title":"Compiler Design — Complete Course Textbook","description":"Compiler design is the study of how programs written in a high-level programming language are translated into executable machine code or an equivalent","source":"@site/docs/courses/compiler-design/index.md","sourceDirName":"courses/compiler-design","slug":"/compiler-design","permalink":"/ai-engineering-journey/compiler-design","draft":false,"unlisted":false,"editUrl":"https://github.com/Raushan666java/ai-engineering-journey/tree/main/site/docs/docs/courses/compiler-design/index.md","tags":[],"version":"current","lastUpdatedAt":1796629283000,"frontMatter":{"id":"index","slug":"/compiler-design","title":"Compiler Design — Complete Course Textbook","description":"Compiler design is the study of how programs written in a high-level programming language are translated into executable machine code or an equivalent"},"sidebar":"course-compiler-design","previous":{"title":"Chapter 15: Advanced Topics in Compilation","permalink":"/ai-engineering-journey/compiler-design/15-advanced"}}')
// EXTERNAL MODULE: ./node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(74848);
// EXTERNAL MODULE: ./node_modules/@mdx-js/react/lib/index.js
var lib = __webpack_require__(28453);
;// CONCATENATED MODULE: ./docs/courses/compiler-design/index.md


const frontMatter = {
	id: 'index',
	slug: '/compiler-design',
	title: 'Compiler Design — Complete Course Textbook',
	description: 'Compiler design is the study of how programs written in a high-level programming language are translated into executable machine code or an equivalent'
};
const contentTitle = 'Compiler Design — Complete Course Textbook';

const assets = {

};



const toc = [{
  "value": "Course Overview",
  "id": "course-overview",
  "level": 2
}, {
  "value": "Scope and Approach",
  "id": "scope-and-approach",
  "level": 2
}, {
  "value": "Chapter List",
  "id": "chapter-list",
  "level": 2
}, {
  "value": "How to Use This Textbook",
  "id": "how-to-use-this-textbook",
  "level": 2
}, {
  "value": "Course practice checkpoint",
  "id": "course-practice-checkpoint",
  "level": 2
}];
function _createMdxContent(props) {
  const _components = {
    h1: "h1",
    h2: "h2",
    header: "header",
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
        id: "compiler-design--complete-course-textbook",
        children: "Compiler Design — Complete Course Textbook"
      })
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "course-overview",
      children: "Course Overview"
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "Compiler design is the study of how programs written in a high-level programming language are translated into executable machine code or an equivalent target representation. This textbook covers the full pipeline of compilation, from lexical analysis through code generation and optimization, with rigorous treatment of the underlying theory and practical implementation techniques. The course assumes proficiency in data structures, discrete mathematics, and a working knowledge of assembly-level programming concepts."
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "scope-and-approach",
      children: "Scope and Approach"
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "The text adopts the classical analysis-synthesis model of compilation, where the front end (analysis) decomposes the source program into an intermediate representation, and the back end (synthesis) constructs target code from that representation. Formal language theory, automata theory, and graph algorithms form the mathematical substrate throughout. Each chapter balances theoretical exposition with worked examples and concludes with stratified exercises designed to reinforce comprehension, application, and synthesis."
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "chapter-list",
      children: "Chapter List"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", (0,jsx_runtime.jsxs)(_components.table, {
      children: [(0,jsx_runtime.jsx)(_components.thead, {
        children: (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.th, {
            children: "#"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Chapter"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Topics"
          })]
        })
      }), (0,jsx_runtime.jsxs)(_components.tbody, {
        children: [(0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "1"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Introduction"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Compiler structure, analysis-synthesis model, phases of compilation, interpreters vs compilers, compiler construction tools"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "2"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Lexical Analysis"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Tokens, lexemes, patterns, input buffering, regular expressions, DFAs, transition tables, Lex/Flex"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "3"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Top-Down Parsing"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Context-free grammars, derivations, parse trees, ambiguity, left recursion, left factoring, FIRST/FOLLOW, recursive descent, LL(1) parsing"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "4"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Bottom-Up Parsing"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Handle, shift-reduce parsing, LR(0), SLR(1), CLR(1)/LR(1), LALR(1), ambiguity in LR parsing, Yacc/Bison"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "5"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Syntax-Directed Translation"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "SDDs (S-attributed, L-attributed), SDTs, evaluation order, dependency graphs"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "6"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Intermediate Code Generation"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "AST, postfix, three-address code (quadruples, triples, indirect triples), DAG representation"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "7"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Type Checking"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Type systems, type expressions, structural and name equivalence, synthesized and inferred checking, overloading, polymorphism, unification"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "8"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Runtime Environment"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Activation records, stack and heap allocation, scoping, parameter passing, garbage collection strategies"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "9"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Code Generation"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Target machine model, addressing modes, basic blocks, flow graphs, register allocation, instruction selection"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "10"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Code Optimization"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Machine-independent and -dependent optimization, peephole techniques"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "11"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Control Flow Analysis"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Basic blocks, flow graphs, dominators, natural loops, reducible flow graphs"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "12"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Data Flow Analysis"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Reaching definitions, live variables, available expressions, iterative algorithms, constant propagation, PRE"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "13"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Loop Optimization"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Loop-invariant code motion, induction variable elimination, strength reduction, unrolling, fusion, interchange, vectorization"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "14"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Register Allocation"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Graph coloring, Chaitin's algorithm, Briggs improvement, coalescing, live ranges, allocation for loops"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "15"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Advanced Topics"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "JIT compilation (HotSpot, V8), interprocedural analysis, PGO, SSA form, auto-parallelization"
          })]
        })]
      })]
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "how-to-use-this-textbook",
      children: "How to Use This Textbook"
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "Each chapter is self-contained with respect to its core topic but builds on terminology established in prior chapters. The first seven chapters form the front-end sequence and should be studied in order. Chapters 8 through 14 form the back-end sequence and may be studied selectively. Chapter 15 surveys advanced topics that integrate concepts from the entire pipeline. Exercises at each chapter's end are divided into review questions (factual recall), application problems (applying algorithms to concrete instances), and challenge problems (synthesis and extension)."
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "course-practice-checkpoint",
      children: "Course practice checkpoint"
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "Tokenize the expression a + b * c and sketch its abstract syntax tree."
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: [(0,jsx_runtime.jsx)(_components.strong, {
        children: "Answer check."
      }), " The root is addition. Its right child is multiplication with operands b and c, because multiplication binds more tightly."]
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
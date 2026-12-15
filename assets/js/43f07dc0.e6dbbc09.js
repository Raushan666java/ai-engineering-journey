"use strict";
(self["webpackChunksite"] = self["webpackChunksite"] || []).push([["63791"], {
53042(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  metadata: () => (/* reexport */ site_docs_courses_python_programming_index_md_43f_namespaceObject),
  "default": () => (/* binding */ MDXContent),
  frontMatter: () => (/* binding */ frontMatter),
  contentTitle: () => (/* binding */ contentTitle),
  toc: () => (/* binding */ toc),
  assets: () => (/* binding */ assets)
});

;// CONCATENATED MODULE: ./.docusaurus/docusaurus-plugin-content-docs/default/site-docs-courses-python-programming-index-md-43f.json
var site_docs_courses_python_programming_index_md_43f_namespaceObject = JSON.parse('{"id":"courses/python-programming/index","title":"Python Programming — A Comprehensive University Textbook","description":"This textbook provides a rigorous, systematic introduction to the Python programming language. It assumes no prior programming experience but progresses","source":"@site/docs/courses/python-programming/index.md","sourceDirName":"courses/python-programming","slug":"/python-programming","permalink":"/ai-engineering-journey/python-programming","draft":false,"unlisted":false,"editUrl":"https://github.com/Raushan666java/ai-engineering-journey/tree/main/site/docs/docs/courses/python-programming/index.md","tags":[],"version":"current","lastUpdatedAt":1796629283000,"frontMatter":{"id":"index","slug":"/python-programming","title":"Python Programming — A Comprehensive University Textbook","description":"This textbook provides a rigorous, systematic introduction to the Python programming language. It assumes no prior programming experience but progresses"},"sidebar":"course-python-programming","previous":{"title":"Chapter 21: Concurrency, Multiprocessing & Parallelism","permalink":"/ai-engineering-journey/python-programming/21-concurrency-multiprocessing"}}')
// EXTERNAL MODULE: ./node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(74848);
// EXTERNAL MODULE: ./node_modules/@mdx-js/react/lib/index.js
var lib = __webpack_require__(28453);
;// CONCATENATED MODULE: ./docs/courses/python-programming/index.md


const frontMatter = {
	id: 'index',
	slug: '/python-programming',
	title: 'Python Programming — A Comprehensive University Textbook',
	description: 'This textbook provides a rigorous, systematic introduction to the Python programming language. It assumes no prior programming experience but progresses'
};
const contentTitle = 'Python Programming — A Comprehensive University Textbook';

const assets = {

};



const toc = [{
  "value": "Course Description",
  "id": "course-description",
  "level": 2
}, {
  "value": "Learning Outcomes",
  "id": "learning-outcomes",
  "level": 2
}, {
  "value": "How to Use This Textbook",
  "id": "how-to-use-this-textbook",
  "level": 2
}, {
  "value": "Required Setup",
  "id": "required-setup",
  "level": 2
}, {
  "value": "Chapter Listing",
  "id": "chapter-listing",
  "level": 2
}, {
  "value": "Recommended Weekly Schedule",
  "id": "recommended-weekly-schedule",
  "level": 2
}, {
  "value": "Grading Scheme",
  "id": "grading-scheme",
  "level": 2
}, {
  "value": "Course practice checkpoint",
  "id": "course-practice-checkpoint",
  "level": 2
}];
function _createMdxContent(props) {
  const _components = {
    code: "code",
    h1: "h1",
    h2: "h2",
    header: "header",
    li: "li",
    p: "p",
    pre: "pre",
    strong: "strong",
    table: "table",
    tbody: "tbody",
    td: "td",
    th: "th",
    thead: "thead",
    tr: "tr",
    ul: "ul",
    ...(0,lib/* .useMDXComponents */.R)(),
    ...props.components
  };
  return (0,jsx_runtime.jsxs)(jsx_runtime.Fragment, {
    children: [(0,jsx_runtime.jsx)(_components.header, {
      children: (0,jsx_runtime.jsx)(_components.h1, {
        id: "python-programming--a-comprehensive-university-textbook",
        children: "Python Programming — A Comprehensive University Textbook"
      })
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "course-description",
      children: "Course Description"
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "This textbook provides a rigorous, systematic introduction to the Python programming language. It assumes no prior programming experience but progresses rapidly through foundational concepts, intermediate constructs, and advanced paradigms including object-oriented programming, functional techniques, and modern API development. All content targets Python 3.10 and later releases."
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "learning-outcomes",
      children: "Learning Outcomes"
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "Upon completion, students will:"
    }), "\n", (0,jsx_runtime.jsxs)(_components.ul, {
      children: ["\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Write idiomatic Python using correct syntax, control flow, and data structures"
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Design and implement programs using functions, classes, modules, and packages"
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Apply functional programming techniques including lambdas, decorators, and generators"
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Handle errors, files, and serialization robustly"
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Leverage the Python standard library for real-world tasks"
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Build and test APIs and data pipelines using NumPy, pandas, FastAPI, and pytest"
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "how-to-use-this-textbook",
      children: "How to Use This Textbook"
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "Each chapter follows a consistent pedagogical structure: theoretical exposition with subsections, worked code examples with output, a chapter summary, and graduated exercises (review questions, application problems, and a challenge problem). Code blocks are complete and runnable. Readers should execute examples in a local Python environment and complete all exercises."
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "required-setup",
      children: "Required Setup"
    }), "\n", (0,jsx_runtime.jsx)(_components.pre, {
      children: (0,jsx_runtime.jsx)(_components.code, {
        className: "language-bash",
        children: "python --version   # 3.10 or higher recommended\npip --version      # latest\npython -m venv .venv\nsource .venv/bin/activate  # or .venv\\Scripts\\activate on Windows\n"
      })
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "chapter-listing",
      children: "Chapter Listing"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", (0,jsx_runtime.jsxs)(_components.table, {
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
            children: "History, REPL, installation, indentation, comments, IDEs, virtual environments, pip"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "2"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Variables & Types"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Dynamic typing, int, float, str, bool, None, complex, type conversion, all operator categories"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "3"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Control Flow"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "if/elif/else, match-case, chained comparisons, short-circuit evaluation, ternary expressions"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "4"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Loops & Iteration"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "for, while, break, continue, else, enumerate, zip, reversed, sorted"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "5"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Strings"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Literals, indexing, slicing, methods, f-strings, format specifiers, raw strings, bytes vs str"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "6"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Lists"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Creation, indexing, slicing, methods, list comprehensions, nested lists, shallow vs deep copy"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "7"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Tuples & Sets"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Tuples, unpacking, namedtuple, sets, frozenset, set comprehensions, set operations"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "8"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Dictionaries"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Creation, operations, dict comprehensions, defaultdict, Counter, OrderedDict, merging, JSON"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "9"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Functions"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Parameters, scope (LEGB), docstrings, annotations, nested functions, closures"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "10"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Lambda & Functional"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Lambda, map, filter, reduce, partial, operator module, function composition"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "11"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Modules & Packages"
          }), (0,jsx_runtime.jsxs)(_components.td, {
            children: ["Import mechanisms, ", (0,jsx_runtime.jsx)(_components.code, {
              children: "__name__ == \"__main__\""
            }), ", packages, imports, pip, requirements.txt"]
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "12"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Object-Oriented Programming"
          }), (0,jsx_runtime.jsxs)(_components.td, {
            children: ["Classes, attributes, methods, classmethod, staticmethod, property, ", (0,jsx_runtime.jsx)(_components.code, {
              children: "__slots__"
            }), ", dataclass"]
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "13"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Inheritance & Protocols"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "super(), MRO, multiple inheritance, mixins, ABCs, structural subtyping"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "14"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Magic Methods"
          }), (0,jsx_runtime.jsxs)(_components.td, {
            children: [(0,jsx_runtime.jsx)(_components.code, {
              children: "__str__"
            }), ", ", (0,jsx_runtime.jsx)(_components.code, {
              children: "__repr__"
            }), ", ", (0,jsx_runtime.jsx)(_components.code, {
              children: "__eq__"
            }), ", ", (0,jsx_runtime.jsx)(_components.code, {
              children: "__hash__"
            }), ", ", (0,jsx_runtime.jsx)(_components.code, {
              children: "__getitem__"
            }), ", ", (0,jsx_runtime.jsx)(_components.code, {
              children: "__call__"
            }), ", ", (0,jsx_runtime.jsx)(_components.code, {
              children: "__enter__"
            }), ", ", (0,jsx_runtime.jsx)(_components.code, {
              children: "__iter__"
            }), ", and more"]
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "15"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Decorators"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Function decorators, @wraps, decorator patterns, class decorators, decorator factories"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "16"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Generators & Itertools"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "yield, generator expressions, send/throw/close, yield from, itertools"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "17"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Exceptions & File I/O"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "try/except/else/finally, raise, custom exceptions, file modes, csv, json, pickle, pathlib"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "18"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Standard Library Tour"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "os, sys, shutil, datetime, re, collections, itertools, functools, math, random, typing, argparse, logging"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "19"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "APIs & Testing"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "requests, httpx, FastAPI, Pydantic, unittest, pytest, fixtures, parametrize, mocking"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "20"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "NumPy & pandas"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Arrays, broadcasting, linear algebra, Series, DataFrame, groupby, merge, matplotlib, seaborn"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "21"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Concurrency & Multiprocessing"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "GIL, threading, multiprocessing, concurrent.futures, joblib, BLAS parallelism, ML pipelines"
          })]
        })]
      })]
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "recommended-weekly-schedule",
      children: "Recommended Weekly Schedule"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", (0,jsx_runtime.jsxs)(_components.table, {
      children: [(0,jsx_runtime.jsx)(_components.thead, {
        children: (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.th, {
            children: "Week"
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
            children: "1, 2"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Environment, fundamentals, types, operators"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "2"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "3, 4"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Control flow, loops"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "3"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "5, 6"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Strings, lists"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "4"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "7, 8"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Tuples, sets, dictionaries"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "5"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "9, 10"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Functions, lambda"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "6"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "11"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Modules, packages"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "7"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "12, 13"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "OOP, inheritance"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "8"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "14, 15"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Magic methods, decorators"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "9"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "16"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Generators, itertools"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "10"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "17"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Exceptions, file I/O"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "11"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "18"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Standard library"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "12"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "19"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "APIs, testing"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "13"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "20"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "NumPy, pandas"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "14"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Review"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Capstone project"
          })]
        })]
      })]
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "grading-scheme",
      children: "Grading Scheme"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", (0,jsx_runtime.jsxs)(_components.table, {
      children: [(0,jsx_runtime.jsx)(_components.thead, {
        children: (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.th, {
            children: "Component"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Weight"
          })]
        })
      }), (0,jsx_runtime.jsxs)(_components.tbody, {
        children: [(0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Review Questions"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "10%"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Application Problems"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "30%"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Challenge Problems"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "30%"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Final Project"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "30%"
          })]
        })]
      })]
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "course-practice-checkpoint",
      children: "Course practice checkpoint"
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "Count word occurrences in a list containing 'api', 'sql', and 'api'. Return the counts in a dictionary."
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: [(0,jsx_runtime.jsx)(_components.strong, {
        children: "Answer check."
      }), " The expected result maps api to 2 and sql to 1. Verify that an empty list returns an empty dictionary."]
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
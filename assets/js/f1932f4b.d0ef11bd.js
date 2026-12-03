"use strict";
(self["webpackChunksite"] = self["webpackChunksite"] || []).push([["45251"], {
92492(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  metadata: () => (/* reexport */ site_docs_courses_loop_engineering_ch_01_loop_foundations_md_f19_namespaceObject),
  "default": () => (/* binding */ MDXContent),
  frontMatter: () => (/* binding */ frontMatter),
  contentTitle: () => (/* binding */ contentTitle),
  toc: () => (/* binding */ toc),
  assets: () => (/* binding */ assets)
});

;// CONCATENATED MODULE: ./.docusaurus/docusaurus-plugin-content-docs/default/site-docs-courses-loop-engineering-ch-01-loop-foundations-md-f19.json
var site_docs_courses_loop_engineering_ch_01_loop_foundations_md_f19_namespaceObject = JSON.parse('{"id":"courses/loop-engineering/ch01-loop-foundations","title":"Chapter 1: Loop Foundations","description":"All intelligent behavior — biological, mechanical, or artificial — emerges from loops. A thermostat loops over temperature readings and adjusts a heater","source":"@site/docs/courses/loop-engineering/ch01-loop-foundations.md","sourceDirName":"courses/loop-engineering","slug":"/loop-engineering/ch01-loop-foundations","permalink":"/ai-engineering-journey/loop-engineering/ch01-loop-foundations","draft":false,"unlisted":false,"editUrl":"https://github.com/Raushan666java/ai-engineering-journey/tree/main/site/docs/docs/courses/loop-engineering/ch01-loop-foundations.md","tags":[],"version":"current","lastUpdatedAt":1795765910000,"sidebarPosition":1,"frontMatter":{"id":"ch01-loop-foundations","slug":"/loop-engineering/ch01-loop-foundations","title":"Chapter 1: Loop Foundations","sidebar_label":"Chapter 1: Loop Foundations","sidebar_position":1,"description":"All intelligent behavior — biological, mechanical, or artificial — emerges from loops. A thermostat loops over temperature readings and adjusts a heater"},"sidebar":"course-loop-engineering","previous":{"title":"Visual Notes","permalink":"/ai-engineering-journey/loop-engineering/visual-notes"},"next":{"title":"Chapter 2: Agent Loop Architecture","permalink":"/ai-engineering-journey/loop-engineering/ch02-agent-loop-architecture"}}')
// EXTERNAL MODULE: ./node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(74848);
// EXTERNAL MODULE: ./node_modules/@mdx-js/react/lib/index.js
var lib = __webpack_require__(28453);
;// CONCATENATED MODULE: ./docs/courses/loop-engineering/ch01-loop-foundations.md


const frontMatter = {
	id: 'ch01-loop-foundations',
	slug: '/loop-engineering/ch01-loop-foundations',
	title: 'Chapter 1: Loop Foundations',
	sidebar_label: 'Chapter 1: Loop Foundations',
	sidebar_position: 1,
	description: 'All intelligent behavior — biological, mechanical, or artificial — emerges from loops. A thermostat loops over temperature readings and adjusts a heater'
};
const contentTitle = 'Chapter 1: Loop Foundations';

const assets = {

};



const toc = [{
  "value": "Learning Objectives",
  "id": "learning-objectives",
  "level": 2
}, {
  "value": "Theory",
  "id": "theory",
  "level": 2
}, {
  "value": "1. Open vs Closed Control Loops",
  "id": "1-open-vs-closed-control-loops",
  "level": 3
}, {
  "value": "2. Positive vs Negative Feedback",
  "id": "2-positive-vs-negative-feedback",
  "level": 3
}, {
  "value": "3. Loop Stability",
  "id": "3-loop-stability",
  "level": 3
}, {
  "value": "4. Convergence Rate, Error per Cycle, Settling Time",
  "id": "4-convergence-rate-error-per-cycle-settling-time",
  "level": 3
}, {
  "value": "5. Measuring Loop Quality",
  "id": "5-measuring-loop-quality",
  "level": 3
}, {
  "value": "Examples",
  "id": "examples",
  "level": 2
}, {
  "value": "Example 1: Generic Loop Runner with Convergence Measurement",
  "id": "example-1-generic-loop-runner-with-convergence-measurement",
  "level": 3
}, {
  "value": "Example 2: Feedback Controller — Positive vs Negative Feedback",
  "id": "example-2-feedback-controller--positive-vs-negative-feedback",
  "level": 3
}, {
  "value": "Example 3: Convergence Analysis Tool",
  "id": "example-3-convergence-analysis-tool",
  "level": 3
}, {
  "value": "Extended Implementation: Loop Gain Analyzer and PID Controller Suite",
  "id": "extended-implementation-loop-gain-analyzer-and-pid-controller-suite",
  "level": 3
}, {
  "value": "Advanced Tooling: Loop Analyzers, Optimizers, and Filters",
  "id": "advanced-tooling-loop-analyzers-optimizers-and-filters",
  "level": 3
}, {
  "value": "Summary",
  "id": "summary",
  "level": 2
}, {
  "value": "Exercises",
  "id": "exercises",
  "level": 2
}, {
  "value": "Review Questions",
  "id": "review-questions",
  "level": 3
}, {
  "value": "Application Problems",
  "id": "application-problems",
  "level": 3
}, {
  "value": "Challenge Problem",
  "id": "challenge-problem",
  "level": 3
}];
function _createMdxContent(props) {
  const _components = {
    blockquote: "blockquote",
    code: "code",
    h1: "h1",
    h2: "h2",
    h3: "h3",
    header: "header",
    hr: "hr",
    li: "li",
    ol: "ol",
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
        id: "chapter-1-loop-foundations",
        children: "Chapter 1: Loop Foundations"
      })
    }), "\n", (0,jsx_runtime.jsxs)(_components.blockquote, {
      children: ["\n", (0,jsx_runtime.jsxs)(_components.p, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Last Updated:"
        }), " June 2026 | ", (0,jsx_runtime.jsx)(_components.strong, {
          children: "Estimated Reading Time:"
        }), " 75 minutes"]
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["All intelligent behavior — biological, mechanical, or artificial — emerges from ", (0,jsx_runtime.jsx)(_components.strong, {
        children: "loops"
      }), ". A thermostat loops over temperature readings and adjusts a heater. A chess engine loops over board evaluations and search candidates. An LLM agent loops over observations and tool calls. Without the loop, each is just a single-shot computation; with the loop, each becomes a goal-seeking, adaptive system."]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["This chapter establishes the mathematical and architectural vocabulary you need to design, analyze, and debug production agent loops. We draw heavily on ", (0,jsx_runtime.jsx)(_components.strong, {
        children: "control theory"
      }), " — a 150-year-old engineering discipline that formalizes feedback — but we translate every concept into terms immediately useful for TypeScript agent builders."]
    }), "\n", (0,jsx_runtime.jsx)(_components.hr, {}), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "learning-objectives",
      children: "Learning Objectives"
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "After completing this chapter you will be able to:"
    }), "\n", (0,jsx_runtime.jsxs)(_components.ol, {
      children: ["\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Distinguish open-loop from closed-loop control"
        }), " and explain why closed loops are essential for robust agents."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Identify positive and negative feedback"
        }), " in any agent architecture and predict their stability consequences."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Define gain margin, phase margin, and oscillation criteria"
        }), " in the context of software loops."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Calculate convergence rate, error per cycle, and settling time"
        }), " from empirical loop traces."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Implement a generic measurement harness"
        }), " that quantifies loop quality in real time."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Recognize pathological loop behaviors"
        }), " — runaway amplification, limit cycles, and deadband hunting — before they reach production."]
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.hr, {}), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "theory",
      children: "Theory"
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "1-open-vs-closed-control-loops",
      children: "1. Open vs Closed Control Loops"
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["A ", (0,jsx_runtime.jsx)(_components.strong, {
        children: "control loop"
      }), " is any system that compares a current state against a desired state and takes action to close the gap. The two fundamental topologies are open and closed."]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: [(0,jsx_runtime.jsx)(_components.strong, {
        children: "Open-loop control"
      }), " executes a predetermined sequence without reading the result. A toaster that fires its heating element for exactly 90 seconds and pops regardless of toast color is open-loop. An LLM that generates code once and returns it without compiling or testing is open-loop. Open-loop systems are simple, fast, and ", (0,jsx_runtime.jsx)(_components.strong, {
        children: "brittle"
      }), " — they cannot detect or correct error."]
    }), "\n", (0,jsx_runtime.jsx)(_components.pre, {
      children: (0,jsx_runtime.jsx)(_components.code, {
        children: "reference ──► [controller] ──► [plant] ──► output\n                (action)         (system)\n"
      })
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: [(0,jsx_runtime.jsx)(_components.strong, {
        children: "Closed-loop control"
      }), " reads the output, compares it to the reference, and adjusts the next action. A thermostat reads room temperature, compares to the set point, and decides whether to keep the furnace running. A ReAct agent reads the tool-call result, compares it to the task, and generates the next thought."]
    }), "\n", (0,jsx_runtime.jsx)(_components.pre, {
      children: (0,jsx_runtime.jsx)(_components.code, {
        children: "reference ──► [comparator] ──► [controller] ──► [plant] ──► output\n                  ▲                                      │\n                  └────────── feedback ──────────────────┘\n"
      })
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["Closed loops add two things: a ", (0,jsx_runtime.jsx)(_components.strong, {
        children: "sensor"
      }), " that measures output and a ", (0,jsx_runtime.jsx)(_components.strong, {
        children: "comparator"
      }), " that computes error. These are the essential machinery of any capable agent."]
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", (0,jsx_runtime.jsxs)(_components.table, {
      children: [(0,jsx_runtime.jsx)(_components.thead, {
        children: (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.th, {
            children: "Property"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Open Loop"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Closed Loop"
          })]
        })
      }), (0,jsx_runtime.jsxs)(_components.tbody, {
        children: [(0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Disturbance rejection"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "None"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Automatic"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Accuracy"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Depends on calibration"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Depends on feedback quality"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Stability"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Always stable"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Can oscillate or diverge"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Complexity"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Low"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Moderate"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Agent analogy"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Single-shot LLM call"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "ReAct / Reflexion"
          })]
        })]
      })]
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "2-positive-vs-negative-feedback",
      children: "2. Positive vs Negative Feedback"
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["Feedback is the signal path from output back to input. Its ", (0,jsx_runtime.jsx)(_components.strong, {
        children: "sign"
      }), " determines the loop's behavior."]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: [(0,jsx_runtime.jsx)(_components.strong, {
        children: "Negative feedback"
      }), " subtracts the measured output from the reference to produce an ", (0,jsx_runtime.jsx)(_components.strong, {
        children: "error signal"
      }), ". The controller acts to drive that error to zero. This is the dominant feedback type in both engineering and biology — homeostasis, thermostats, cruise control, and virtually all stable agent loops use negative feedback."]
    }), "\n", (0,jsx_runtime.jsx)(_components.pre, {
      children: (0,jsx_runtime.jsx)(_components.code, {
        children: "error = reference - measurement\naction = f(error)  // f is designed to reduce |error|\n"
      })
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: [(0,jsx_runtime.jsx)(_components.strong, {
        children: "Positive feedback"
      }), " adds the measured output to the reference, amplifying deviations. A microphone held too close to a speaker produces a shrieking crescendo — positive feedback. Positive feedback is useful for ", (0,jsx_runtime.jsx)(_components.strong, {
        children: "exploration, divergence, and escape from local optima"
      }), " but is dangerous for goal-seeking. In agent systems, positive feedback appears in:"]
    }), "\n", (0,jsx_runtime.jsxs)(_components.ul, {
      children: ["\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Self-reinforcing loops"
        }), ": an agent that praises its own output and uses it as future training data"]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Exploration bonuses"
        }), ": adding noise proportional to uncertainty to encourage novel actions"]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Adversarial amplification"
        }), ": two agents that each make the other's argument more extreme"]
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.pre, {
      children: (0,jsx_runtime.jsx)(_components.code, {
        className: "language-typescript",
        children: "// Negative feedback: reduce error\ngain = 0.5;\nerror = target - current;\nadjustment = gain * error;   // diminishes as error shrinks\n\n// Positive feedback: amplify deviation\ngain = 1.2;\ndeviation = current - baseline;\nadjustment = gain * deviation; // accelerates away from baseline\n"
      })
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: [(0,jsx_runtime.jsx)(_components.strong, {
        children: "Key insight for agents:"
      }), " the ReAct loop (", (0,jsx_runtime.jsx)(_components.code, {
        children: "thought → action → observation → thought"
      }), ") is fundamentally a ", (0,jsx_runtime.jsx)(_components.strong, {
        children: "negative feedback control system"
      }), ". Each observation corrects the next thought. If your agent ignores observations and repeats the same action, positive feedback has taken over — the loop is diverging."]
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "3-loop-stability",
      children: "3. Loop Stability"
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["A stable loop converges to a bounded region around the target. An unstable loop diverges, oscillates, or enters a limit cycle. Stability is governed by ", (0,jsx_runtime.jsx)(_components.strong, {
        children: "gain"
      }), " — the amplification factor applied to the error signal per cycle."]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: [(0,jsx_runtime.jsx)(_components.strong, {
        children: "Gain Margin"
      }), " is how much additional gain the loop can tolerate before it becomes unstable. In an agent context, gain is the ", (0,jsx_runtime.jsx)(_components.strong, {
        children: "aggressiveness"
      }), " with which the agent responds to each observation. A very high gain means the agent overcorrects on every cycle — one failed tool call causes it to abandon the entire plan."]
    }), "\n", (0,jsx_runtime.jsx)(_components.pre, {
      children: (0,jsx_runtime.jsx)(_components.code, {
        children: "gain_margin = gain_at_instability / current_gain\n"
      })
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "A gain margin of 2× means you could double the aggressiveness before hitting instability. Production agent loops should target a gain margin of 3× or higher."
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: [(0,jsx_runtime.jsx)(_components.strong, {
        children: "Phase Margin"
      }), " measures how much ", (0,jsx_runtime.jsx)(_components.strong, {
        children: "delay"
      }), " the loop can tolerate before oscillation. Every cycle introduces a phase delay: the time between taking an action and receiving its observation. If that delay approaches the loop's natural period, the feedback becomes positive."]
    }), "\n", (0,jsx_runtime.jsx)(_components.pre, {
      children: (0,jsx_runtime.jsx)(_components.code, {
        children: "phase_margin = 180° - phase_lag_at_crossover\n"
      })
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "In agent terms: if a tool call takes 10 seconds to return, and the agent's natural cycle frequency is one thought per 2 seconds, the phase margin is low. You need either faster tool calls or slower thinking."
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: [(0,jsx_runtime.jsx)(_components.strong, {
        children: "Oscillation Criteria (the Barkhausen Criterion)"
      }), " states that a loop oscillates when:"]
    }), "\n", (0,jsx_runtime.jsxs)(_components.ol, {
      children: ["\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: ["The ", (0,jsx_runtime.jsx)(_components.strong, {
          children: "gain around the loop"
        }), " is ≥ 1 (unity gain), AND"]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: ["The ", (0,jsx_runtime.jsx)(_components.strong, {
          children: "phase shift around the loop"
        }), " is 0° (or 360°)."]
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "In plain English: an agent oscillates when its corrections are strong enough AND arrive at exactly the wrong time. This manifests as:"
    }), "\n", (0,jsx_runtime.jsxs)(_components.ul, {
      children: ["\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Flip-flopping"
        }), ": alternating between two contradictory conclusions"]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Thrashing"
        }), ": repeatedly attempting and abandoning the same approach"]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Tone-switching"
        }), ": oscillating between sycophantic and hostile in successive messages"]
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "4-convergence-rate-error-per-cycle-settling-time",
      children: "4. Convergence Rate, Error per Cycle, Settling Time"
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["These three numbers describe ", (0,jsx_runtime.jsx)(_components.strong, {
        children: "how fast"
      }), " a loop reaches its target."]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: [(0,jsx_runtime.jsx)(_components.strong, {
        children: "Error per cycle"
      }), " (", (0,jsx_runtime.jsx)(_components.code, {
        children: "e_t"
      }), ") is the remaining distance to the target after cycle ", (0,jsx_runtime.jsx)(_components.code, {
        children: "t"
      }), ". For an agent, this might be the fraction of unverified test cases, the semantic distance between the generated output and the spec, or the number of unresolved sub-tasks."]
    }), "\n", (0,jsx_runtime.jsx)(_components.pre, {
      children: (0,jsx_runtime.jsx)(_components.code, {
        children: "e_t = distance_to_target_after_cycle_t\ninitial_error = e_0\n"
      })
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: [(0,jsx_runtime.jsx)(_components.strong, {
        children: "Convergence rate"
      }), " (", (0,jsx_runtime.jsx)(_components.code, {
        children: "r"
      }), ") measures the fraction of remaining error eliminated each cycle. A constant-rate loop follows:"]
    }), "\n", (0,jsx_runtime.jsx)(_components.pre, {
      children: (0,jsx_runtime.jsx)(_components.code, {
        children: "e_t = e_0 * (1 - r)^t\n"
      })
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["If ", (0,jsx_runtime.jsx)(_components.code, {
        children: "r = 0.5"
      }), ", each cycle halves the remaining error. After 3 cycles, error is reduced to ", (0,jsx_runtime.jsx)(_components.code, {
        children: "e_0 * 0.125"
      }), ". In practice, agent loops rarely achieve constant rates — the first cycles make big progress, later cycles struggle with edge cases."]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: [(0,jsx_runtime.jsx)(_components.strong, {
        children: "Settling time"
      }), " is the number of cycles required for the error to stay below a threshold (typically 2% or 5% of the initial error). For a constant-rate loop:"]
    }), "\n", (0,jsx_runtime.jsx)(_components.pre, {
      children: (0,jsx_runtime.jsx)(_components.code, {
        children: "t_settle = log(threshold / e_0) / log(1 - r)\n"
      })
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["With ", (0,jsx_runtime.jsx)(_components.code, {
        children: "r = 0.3"
      }), " and a 5% threshold: ", (0,jsx_runtime.jsx)(_components.code, {
        children: "t_settle = log(0.05) / log(0.7) ≈ 8.4"
      }), " cycles."]
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "5-measuring-loop-quality",
      children: "5. Measuring Loop Quality"
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "Production agent loops need four observability signals:"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", (0,jsx_runtime.jsxs)(_components.table, {
      children: [(0,jsx_runtime.jsx)(_components.thead, {
        children: (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.th, {
            children: "Metric"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Definition"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Warning Sign"
          })]
        })
      }), (0,jsx_runtime.jsxs)(_components.tbody, {
        children: [(0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: (0,jsx_runtime.jsx)(_components.strong, {
              children: "Cycle time"
            })
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Wall-clock duration of one full iteration"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Growing cycle time suggests tool degradation"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: (0,jsx_runtime.jsx)(_components.strong, {
              children: "Convergence rate"
            })
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Fraction of error eliminated per cycle"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Rate < 0.1 means the loop is stalled"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: (0,jsx_runtime.jsx)(_components.strong, {
              children: "Error per cycle"
            })
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Distance to target after each cycle"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Error that increases indicates divergence"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: (0,jsx_runtime.jsx)(_components.strong, {
              children: "Settling time"
            })
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Cycles to reach threshold"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Exceeding budget × 3 suggests wrong approach"
          })]
        })]
      })]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["Every loop runner should emit a ", (0,jsx_runtime.jsx)(_components.strong, {
        children: "trace"
      }), " — an array of per-cycle measurements — that can be post-processed for these metrics. The examples below build this tracing infrastructure."]
    }), "\n", (0,jsx_runtime.jsx)(_components.hr, {}), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "examples",
      children: "Examples"
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "example-1-generic-loop-runner-with-convergence-measurement",
      children: "Example 1: Generic Loop Runner with Convergence Measurement"
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["This example builds a ", (0,jsx_runtime.jsx)(_components.code, {
        children: "LoopRunner"
      }), " that executes any async callback ", (0,jsx_runtime.jsx)(_components.code, {
        children: "N"
      }), " times and records per-cycle telemetry. It is the foundation for every loop in this course."]
    }), "\n", (0,jsx_runtime.jsx)(_components.pre, {
      children: (0,jsx_runtime.jsx)(_components.code, {
        className: "language-typescript",
        children: "// ch01-example1-loop-runner.ts\n// bun run ch01-example1-loop-runner.ts\n\ninterface CycleResult<T> {\n  cycle: number;\n  output: T;\n  error: number | null;\n  durationMs: number;\n}\n\ninterface LoopSummary {\n  totalCycles: number;\n  totalDurationMs: number;\n  avgCycleTimeMs: number;\n  finalError: number | null;\n  settled: boolean;\n  settlingCycle: number | null;\n  convergenceRate: number | null;\n  trace: CycleResult<unknown>[];\n}\n\nclass LoopRunner<T> {\n  private trace: CycleResult<T>[] = [];\n\n  constructor(\n    private readonly options: {\n      maxCycles: number;\n      target: number;\n      tolerance?: number;\n      onCycle?: (cycle: number, result: CycleResult<T>) => void;\n    }\n  ) {}\n\n  async run(\n    cycleFn: (cycle: number, previous: T | null) => Promise<T>,\n    errorFn: (output: T) => number\n  ): Promise<LoopSummary> {\n    const { maxCycles, target, tolerance = 0.05 } = this.options;\n    let previous: T | null = null;\n    const startTime = performance.now();\n\n    for (let i = 0; i < maxCycles; i++) {\n      const cycleStart = performance.now();\n      const output = await cycleFn(i, previous);\n      const durationMs = performance.now() - cycleStart;\n      const error = errorFn(output);\n\n      const result: CycleResult<T> = {\n        cycle: i,\n        output,\n        error,\n        durationMs,\n      };\n\n      this.trace.push(result);\n      this.options.onCycle?.(i, result);\n\n      if (error !== null && error <= tolerance) {\n        const elapsed = performance.now() - startTime;\n        const errors = this.trace.map((r) => r.error).filter((e) => e !== null) as number[];\n        const rate = errors.length >= 2\n          ? 1 - errors[errors.length - 1] / errors[errors.length - 2]\n          : null;\n\n        return {\n          totalCycles: i + 1,\n          totalDurationMs: elapsed,\n          avgCycleTimeMs: elapsed / (i + 1),\n          finalError: error,\n          settled: true,\n          settlingCycle: i + 1,\n          convergenceRate: rate,\n          trace: [...this.trace],\n        };\n      }\n\n      previous = output;\n    }\n\n    const elapsed = performance.now() - startTime;\n    const errors = this.trace.map((r) => r.error).filter((e) => e !== null) as number[];\n\n    const rate =\n      errors.length >= 2\n        ? 1 - errors[errors.length - 1] / errors[errors.length - 2]\n        : null;\n\n    return {\n      totalCycles: maxCycles,\n      totalDurationMs: elapsed,\n      avgCycleTimeMs: elapsed / maxCycles,\n      finalError: errors[errors.length - 1] ?? null,\n      settled: false,\n      settlingCycle: null,\n      convergenceRate: rate,\n      trace: [...this.trace],\n    };\n  }\n}\n\n// ─── Demo ──────────────────────────────────────────────────────────\n\nasync function approximatePi(cycles: number): Promise<number> {\n  let inside = 0;\n  for (let i = 0; i < 10_000; i++) {\n    const x = Math.random();\n    const y = Math.random();\n    if (x * x + y * y <= 1) inside++;\n  }\n  return (inside / 10_000) * 4;\n}\n\nasync function main() {\n  const runner = new LoopRunner({\n    maxCycles: 20,\n    target: Math.PI,\n    tolerance: 0.01,\n    onCycle: (c, r) => {\n      console.log(\n        `Cycle ${c}: pi ≈ ${(r.output as number).toFixed(4)}, ` +\n        `error=${r.error?.toFixed(6)}, ${r.durationMs.toFixed(0)}ms`\n      );\n    },\n  });\n\n  const summary = await runner.run(\n    () => approximatePi(10_000),\n    (output: number) => Math.abs(output - Math.PI)\n  );\n\n  console.log(\"\\n── Loop Summary ──\");\n  console.log(`Settled: ${summary.settled} (cycle ${summary.settlingCycle})`);\n  console.log(`Final error: ${summary.finalError?.toFixed(6)}`);\n  console.log(`Convergence rate: ${summary.convergenceRate?.toFixed(4)}`);\n  console.log(`Avg cycle time: ${summary.avgCycleTimeMs.toFixed(1)}ms`);\n  console.log(`Total: ${summary.totalDurationMs.toFixed(0)}ms`);\n}\n\nawait main();\n"
      })
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: (0,jsx_runtime.jsx)(_components.strong, {
        children: "Key concepts demonstrated:"
      })
    }), "\n", (0,jsx_runtime.jsxs)(_components.ul, {
      children: ["\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Generic typing"
        }), " — the runner works with any ", (0,jsx_runtime.jsx)(_components.code, {
          children: "T"
        }), "; only the error function is domain-specific"]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Per-cycle telemetry"
        }), " — every iteration records output, error, and timing"]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Early termination"
        }), " — the loop stops when error drops below tolerance (the settling condition)"]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Convergence rate estimation"
        }), " — simple ratio of consecutive errors approximates ", (0,jsx_runtime.jsx)(_components.code, {
          children: "r"
        })]
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "example-2-feedback-controller--positive-vs-negative-feedback",
      children: "Example 2: Feedback Controller — Positive vs Negative Feedback"
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["This example builds a ", (0,jsx_runtime.jsx)(_components.code, {
        children: "FeedbackController"
      }), " that adjusts a parameter toward a target using configurable gain. You can flip the sign to see positive feedback diverge."]
    }), "\n", (0,jsx_runtime.jsx)(_components.pre, {
      children: (0,jsx_runtime.jsx)(_components.code, {
        className: "language-typescript",
        children: "// ch01-example2-feedback-controller.ts\n// bun run ch01-example2-feedback-controller.ts\n\ninterface FeedbackConfig {\n  target: number;\n  initialValue: number;\n  gain: number;\n  feedbackSign: 1 | -1; // +1 for positive, -1 for negative\n  noise?: number;       // simulated disturbance per cycle\n  maxCycles: number;\n}\n\ninterface FeedbackTrace {\n  cycle: number;\n  value: number;\n  error: number;\n  adjustment: number;\n}\n\nfunction runFeedback(config: FeedbackConfig): {\n  trace: FeedbackTrace[];\n  settled: boolean;\n  finalError: number;\n} {\n  const { target, gain, feedbackSign, noise = 0, maxCycles } = config;\n  const trace: FeedbackTrace[] = [];\n  let value = config.initialValue;\n  const tolerance = 0.001;\n\n  for (let i = 0; i < maxCycles; i++) {\n    const error = target - value;\n\n    // Core feedback equation: adjustment = sign × gain × error\n    const adjustment = feedbackSign * gain * error;\n\n    value += adjustment;\n\n    // Simulate random disturbance\n    value += (Math.random() - 0.5) * noise;\n\n    trace.push({ cycle: i, value, error, adjustment });\n\n    if (Math.abs(error) <= tolerance) {\n      return { trace, settled: true, finalError: error };\n    }\n  }\n\n  return { trace, settled: false, finalError: target - value };\n}\n\nfunction analyzeTrace(trace: FeedbackTrace[]): void {\n  const errors = trace.map((t) => t.error);\n  const values = trace.map((t) => t.value);\n\n  // Check for oscillation: count sign changes in error\n  let signChanges = 0;\n  for (let i = 1; i < errors.length; i++) {\n    if (errors[i] * errors[i - 1] < 0) signChanges++;\n  }\n\n  // Check for divergence: error magnitude growing?\n  const diverging = errors.length >= 3 &&\n    errors.slice(-3).every((e, i, arr) => i === 0 || Math.abs(e) > Math.abs(arr[i - 1]));\n\n  console.log(`  Final value: ${values[values.length - 1].toFixed(4)}`);\n  console.log(`  Final error: ${errors[errors.length - 1].toFixed(6)}`);\n  console.log(`  Sign changes (oscillation indicator): ${signChanges}`);\n  console.log(`  Diverging: ${diverging}`);\n  console.log(`  Value range: [${Math.min(...values).toFixed(4)}, ${Math.max(...values).toFixed(4)}]`);\n}\n\n// ─── Demo ──────────────────────────────────────────────────────────\n\nconsole.log(\"=== Negative Feedback (stable convergence) ===\");\nconst negResult = runFeedback({\n  target: 100,\n  initialValue: 0,\n  gain: 0.3,\n  feedbackSign: -1,\n  noise: 0.5,\n  maxCycles: 30,\n});\nanalyzeTrace(negResult.trace);\nconsole.log(`  Settled: ${negResult.settled}`);\n\nconsole.log(\"\\n=== Positive Feedback (divergence) ===\");\nconst posResult = runFeedback({\n  target: 100,\n  initialValue: 0,\n  gain: 0.3,\n  feedbackSign: 1,\n  noise: 0,\n  maxCycles: 30,\n});\nanalyzeTrace(posResult.trace);\nconsole.log(`  Settled: ${posResult.settled}`);\n\nconsole.log(\"\\n=== High-Gain Negative Feedback (oscillation) ===\");\nconst highGainResult = runFeedback({\n  target: 100,\n  initialValue: 0,\n  gain: 1.8,\n  feedbackSign: -1,\n  noise: 0.2,\n  maxCycles: 30,\n});\nanalyzeTrace(highGainResult.trace);\nconsole.log(`  Settled: ${highGainResult.settled}`);\n\nconsole.log(\"\\n=== Critical Gain (boundary of stability) ===\");\nconst criticalResult = runFeedback({\n  target: 100,\n  initialValue: 0,\n  gain: 1.0,\n  feedbackSign: -1,\n  noise: 0,\n  maxCycles: 30,\n});\nanalyzeTrace(criticalResult.trace);\n"
      })
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: (0,jsx_runtime.jsx)(_components.strong, {
        children: "Expected behavior:"
      })
    }), "\n", (0,jsx_runtime.jsxs)(_components.ul, {
      children: ["\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Negative feedback (gain=0.3):"
        }), " smooth convergence; error decreases monotonically"]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Positive feedback (gain=0.3):"
        }), " value accelerates away from target; error grows"]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "High-gain negative (gain=1.8):"
        }), " oscillation — the controller overcorrects each cycle, producing a decaying or sustained limit cycle depending on gain"]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Critical gain (gain=1.0):"
        }), " sustained oscillation (the Barkhausen criterion — gain = 1, phase = 180° which is effectively 0° for a discrete-time loop with one-cycle delay)"]
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "example-3-convergence-analysis-tool",
      children: "Example 3: Convergence Analysis Tool"
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "This example runs a loop multiple times under different configurations and reports error per cycle, convergence rate, and settling time. It's the diagnostic toolkit you'll use throughout this course."
    }), "\n", (0,jsx_runtime.jsx)(_components.pre, {
      children: (0,jsx_runtime.jsx)(_components.code, {
        className: "language-typescript",
        children: "// ch01-example3-convergence-analysis.ts\n// bun run ch01-example3-convergence-analysis.ts\n\ninterface ConvergenceConfig {\n  label: string;\n  initialValue: number;\n  target: number;\n  gain: number;\n  noise: number;\n  maxCycles: number;\n  tolerance: number;\n}\n\ninterface PerCycleData {\n  cycle: number;\n  value: number;\n  error: number;\n}\n\ninterface ConvergenceReport {\n  label: string;\n  reachedTarget: boolean;\n  settlingCycle: number | null;\n  settlingTimeMs: number;\n  errors: number[];\n  avgConvergenceRate: number | null;\n  cycleTimesMs: number[];\n}\n\nfunction simulateConvergence(config: ConvergenceConfig): ConvergenceReport {\n  const { label, initialValue, target, gain, noise, maxCycles, tolerance } = config;\n  const trace: PerCycleData[] = [];\n  const cycleTimes: number[] = [];\n  let value = initialValue;\n\n  for (let i = 0; i < maxCycles; i++) {\n    const start = performance.now();\n    const error = target - value;\n    const adjustment = gain * error;\n    value += adjustment;\n    value += (Math.random() - 0.5) * noise;\n    const elapsed = performance.now() - start;\n\n    trace.push({ cycle: i, value, error });\n    cycleTimes.push(elapsed);\n\n    if (Math.abs(error) <= tolerance) {\n      return buildReport(label, trace, cycleTimes, i);\n    }\n  }\n\n  return buildReport(label, trace, cycleTimes, null);\n}\n\nfunction buildReport(\n  label: string,\n  trace: PerCycleData[],\n  cycleTimes: number[],\n  settlingCycle: number | null\n): ConvergenceReport {\n  const errors = trace.map((t) => t.error);\n  const absErrors = errors.map(Math.abs);\n\n  // Convergence rate: geometric mean of per-cycle error ratios\n  let rate: number | null = null;\n  if (absErrors.length >= 3 && absErrors[0] > 0) {\n    const ratios: number[] = [];\n    for (let i = 1; i < absErrors.length; i++) {\n      if (absErrors[i - 1] > 0) {\n        ratios.push(absErrors[i] / absErrors[i - 1]);\n      }\n    }\n    if (ratios.length >= 2) {\n      const product = ratios.reduce((a, b) => a * b, 1);\n      rate = 1 - Math.pow(product, 1 / ratios.length);\n    }\n  }\n\n  return {\n    label,\n    reachedTarget: settlingCycle !== null,\n    settlingCycle: settlingCycle !== null ? settlingCycle + 1 : null,\n    settlingTimeMs: settlingCycle !== null ? cycleTimes.slice(0, settlingCycle + 1).reduce((a, b) => a + b, 0) : -1,\n    errors,\n    avgConvergenceRate: rate,\n    cycleTimesMs: cycleTimes,\n  };\n}\n\nfunction printReport(report: ConvergenceReport): void {\n  const last = report.errors[report.errors.length - 1];\n  const avgCycle = report.cycleTimesMs.reduce((a, b) => a + b, 0) / report.cycleTimesMs.length;\n\n  console.log(`\\n── ${report.label} ──`);\n  console.log(`  Target reached: ${report.reachedTarget}`);\n  console.log(`  Settling cycle: ${report.settlingCycle ?? \"did not settle\"}`);\n  console.log(`  Settling time:  ${report.settlingTimeMs.toFixed(1)}ms`);\n  console.log(`  Final error:    ${Math.abs(last).toFixed(6)}`);\n  console.log(`  Avg convergence rate: ${(report.avgConvergenceRate ?? 0).toFixed(4)}`);\n  console.log(`  Avg cycle time: ${avgCycle.toFixed(2)}ms`);\n\n  // Print error trace for visual inspection\n  if (report.errors.length <= 20) {\n    console.log(\"\\n  Error per cycle:\");\n    for (const e of report.errors) {\n      const bar = \"█\".repeat(Math.min(Math.round(Math.abs(e) * 50), 50));\n      console.log(`    ${bar} ${Math.abs(e).toFixed(4)}`);\n    }\n  }\n}\n\n// ─── Demo: Compare Gains ───────────────────────────────────────────\n\nconst configs: ConvergenceConfig[] = [\n  { label: \"Conservative (gain=0.2)\", initialValue: 0, target: 100, gain: 0.2, noise: 0.3, maxCycles: 40, tolerance: 0.5 },\n  { label: \"Moderate (gain=0.5)\",    initialValue: 0, target: 100, gain: 0.5, noise: 0.3, maxCycles: 40, tolerance: 0.5 },\n  { label: \"Aggressive (gain=0.8)\",  initialValue: 0, target: 100, gain: 0.8, noise: 0.3, maxCycles: 40, tolerance: 0.5 },\n  { label: \"Too High (gain=1.5)\",    initialValue: 0, target: 100, gain: 1.5, noise: 0.3, maxCycles: 40, tolerance: 0.5 },\n];\n\nconsole.log(\"Convergence Analysis — Gain Comparison\");\nconsole.log(\"======================================\");\n\nconst reports = configs.map((c) => simulateConvergence(c));\n\n// Find the best trade-off\nconst best = reports\n  .filter((r) => r.reachedTarget)\n  .sort((a, b) => a.settlingCycle! - b.settlingCycle!)[0];\n\nfor (const report of reports) {\n  printReport(report);\n}\n\nconsole.log(\"\\n── Best Configuration ──\");\nif (best) {\n  console.log(`  ${best.label} settled in ${best.settlingCycle} cycles (${best.settlingTimeMs.toFixed(0)}ms)`);\n} else {\n  console.log(\"  None of the configurations reached the target within the cycle budget.\");\n}\n\n// Compute optimal gain for this system\nconsole.log(\"\\n── Gain Sweep ──\");\nfor (let g = 0.1; g <= 2.0; g += 0.1) {\n  const r = simulateConvergence({\n    label: `gain=${g.toFixed(1)}`,\n    initialValue: 0,\n    target: 100,\n    gain: g,\n    noise: 0.2,\n    maxCycles: 40,\n    tolerance: 0.5,\n  });\n  const cycles = r.reachedTarget ? `${r.settlingCycle}` : \"∞\";\n  const rate = r.avgConvergenceRate !== null ? r.avgConvergenceRate.toFixed(3) : \"N/A\";\n  const osc = r.errors.length >= 4 && r.errors.slice(-4).some((e, i, a) => i > 0 && e * a[i - 1] < 0) ? \" ⚠ OSC\" : \"\";\n  console.log(`  gain=${g.toFixed(1)}  settle=${cycles.padEnd(3)}  rate=${rate}${osc}`);\n}\n"
      })
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: (0,jsx_runtime.jsx)(_components.strong, {
        children: "What the gain sweep reveals:"
      })
    }), "\n", (0,jsx_runtime.jsxs)(_components.ul, {
      children: ["\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Gains < 0.3: slow but guaranteed convergence"
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Gains 0.3–0.8: fastest convergence; the \"sweet spot\""
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Gains 0.9–1.2: fast initial progress, then oscillation (ringing)"
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Gains > 1.2: diverging oscillation or monotonic divergence"
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "This maps directly to agent loops: a low-gain agent is cautious and takes many cycles but never diverges; a high-gain agent makes big moves but may thrash."
    }), "\n", (0,jsx_runtime.jsx)(_components.hr, {}), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "extended-implementation-loop-gain-analyzer-and-pid-controller-suite",
      children: "Extended Implementation: Loop Gain Analyzer and PID Controller Suite"
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "This section builds a comprehensive control-theory toolkit: a gain/phase analyzer with Bode-plot data generation, a Barkhausen criterion checker, a configurable PID controller, an adaptive gain scheduler, a discrete-time transfer function simulator, and a stability margin calculator."
    }), "\n", (0,jsx_runtime.jsx)(_components.pre, {
      children: (0,jsx_runtime.jsx)(_components.code, {
        className: "language-typescript",
        children: "// ch01-advanced-control-suite.ts\n// bun run ch01-advanced-control-suite.ts\n\n// ─── Bode Plot Data Generator ──────────────────────────────────────────\n\ninterface BodePoint {\n  frequencyRad: number;\n  magnitudeDb: number;\n  phaseDeg: number;\n}\n\nclass BodeAnalyzer {\n  generateData(\n    frequencies: number[],\n    transferFunction: (omega: number) => { magnitude: number; phase: number }\n  ): BodePoint[] {\n    return frequencies.map((omega) => {\n      const { magnitude, phase } = transferFunction(omega);\n      return {\n        frequencyRad: omega,\n        magnitudeDb: 20 * Math.log10(Math.max(magnitude, 1e-10)),\n        phaseDeg: (phase * 180) / Math.PI,\n      };\n    });\n  }\n\n  findCrossoverFrequencies(data: BodePoint[]): {\n    gainCrossoverRad: number | null;\n    phaseCrossoverRad: number | null;\n  } {\n    let gainCrossover: number | null = null;\n    let phaseCrossover: number | null = null;\n\n    for (let i = 1; i < data.length; i++) {\n      if (data[i - 1].magnitudeDb >= 0 && data[i].magnitudeDb <= 0) {\n        gainCrossover = data[i].frequencyRad;\n      }\n      if (\n        Math.abs(Math.abs(data[i - 1].phaseDeg) - 180) <= 5 ||\n        Math.abs(Math.abs(data[i].phaseDeg) - 180) <= 5\n      ) {\n        phaseCrossover = data[i].frequencyRad;\n      }\n    }\n    return { gainCrossoverRad: gainCrossover, phaseCrossoverRad: phaseCrossover };\n  }\n\n  computeGainMargin(data: BodePoint[]): number | null {\n    for (const point of data) {\n      if (Math.abs(Math.abs(point.phaseDeg) - 180) <= 1) {\n        return -point.magnitudeDb;\n      }\n    }\n    return null;\n  }\n\n  computePhaseMargin(data: BodePoint[]): number | null {\n    for (const point of data) {\n      if (Math.abs(point.magnitudeDb) <= 0.5) {\n        return 180 - Math.abs(point.phaseDeg);\n      }\n    }\n    return null;\n  }\n}\n\n// ─── Barkhausen Criterion Checker ──────────────────────────────────────\n\ninterface BarkhausenResult {\n  oscillates: boolean;\n  gainCondition: boolean;\n  phaseCondition: boolean;\n  loopGain: number;\n  loopPhaseDeg: number;\n}\n\nclass BarkhausenChecker {\n  check(loopGain: number, loopPhaseDeg: number): BarkhausenResult {\n    const gainCondition = loopGain >= 1.0;\n    const phaseCondition = Math.abs(loopPhaseDeg % 360) < 5;\n    return {\n      oscillates: gainCondition && phaseCondition,\n      gainCondition,\n      phaseCondition,\n      loopGain,\n      loopPhaseDeg,\n    };\n  }\n\n  isMarginallyStable(loopGain: number, loopPhaseDeg: number): boolean {\n    return Math.abs(loopGain - 1.0) < 0.05 && Math.abs(loopPhaseDeg % 360) < 10;\n  }\n\n  recommendedGain(phaseDeg: number, targetMarginDeg: number = 45): number {\n    const phaseMargin = 180 - Math.abs(phaseDeg % 360);\n    if (phaseMargin < targetMarginDeg) {\n      const safetyFactor = phaseMargin / targetMarginDeg;\n      return Math.max(0.1, 0.5 * safetyFactor);\n    }\n    return 0.7;\n  }\n}\n\n// ─── PID Controller Simulator ──────────────────────────────────────────\n\ninterface PIDConfig {\n  kp: number;\n  ki: number;\n  kd: number;\n  dt: number;\n  outputMin: number;\n  outputMax: number;\n}\n\ninterface PIDState {\n  proportional: number;\n  integral: number;\n  derivative: number;\n  output: number;\n  setpoint: number;\n  measurement: number;\n}\n\nclass PIDController {\n  private config: PIDConfig;\n  private integral = 0;\n  private prevError = 0;\n\n  constructor(config: PIDConfig) {\n    this.config = config;\n  }\n\n  update(setpoint: number, measurement: number): PIDState {\n    const { kp, ki, kd, dt, outputMin, outputMax } = this.config;\n    const error = setpoint - measurement;\n    const proportional = kp * error;\n    this.integral += ki * error * dt;\n    this.integral = Math.max(outputMin, Math.min(outputMax, this.integral));\n    const derivative = kd * ((error - this.prevError) / (dt || 1e-6));\n    let output = proportional + this.integral + derivative;\n    output = Math.max(outputMin, Math.min(outputMax, output));\n    this.prevError = error;\n    return { proportional, integral: this.integral, derivative, output, setpoint, measurement };\n  }\n\n  reset(): void {\n    this.integral = 0;\n    this.prevError = 0;\n  }\n\n  simulateStepResponse(\n    setpoint: number,\n    initialValue: number,\n    plantFn: (control: number) => number,\n    steps: number\n  ): PIDState[] {\n    const trace: PIDState[] = [];\n    let measurement = initialValue;\n    for (let i = 0; i < steps; i++) {\n      const state = this.update(setpoint, measurement);\n      measurement = plantFn(state.output);\n      trace.push(state);\n    }\n    return trace;\n  }\n\n  static tuneZieglerNichols(ultimateGain: number, ultimatePeriod: number): PIDConfig {\n    return {\n      kp: 0.6 * ultimateGain,\n      ki: 1.2 * ultimateGain / ultimatePeriod,\n      kd: 0.075 * ultimateGain * ultimatePeriod,\n      dt: 0.01,\n      outputMin: -100,\n      outputMax: 100,\n    };\n  }\n\n  getConfig(): PIDConfig {\n    return { ...this.config };\n  }\n}\n\n// ─── Convergence Rate Estimator ────────────────────────────────────────\n\ninterface ConvergenceStats {\n  estimatedRate: number;\n  settlingCycles: number | null;\n  overshoot: number;\n  steadyStateError: number;\n  oscillationDetected: boolean;\n  noiseTolerance: number;\n}\n\nclass ConvergenceRateEstimator {\n  constructor(private readonly tolerance: number = 0.05) {}\n\n  analyze(errorTrace: number[]): ConvergenceStats {\n    const absErrors = errorTrace.map(Math.abs);\n    const n = absErrors.length;\n    let rate = 0;\n    if (n >= 3 && absErrors[0] > 0) {\n      const ratios: number[] = [];\n      for (let i = 1; i < n; i++) {\n        if (absErrors[i - 1] > 0) ratios.push(absErrors[i] / absErrors[i - 1]);\n      }\n      if (ratios.length > 0) {\n        const product = ratios.reduce((a, b) => a * b, 1);\n        rate = 1 - Math.pow(product, 1 / ratios.length);\n      }\n    }\n\n    let settlingCycle: number | null = null;\n    for (let i = 0; i < n; i++) {\n      if (absErrors[i] <= this.tolerance) {\n        settlingCycle = i + 1;\n        break;\n      }\n    }\n\n    const peakError = Math.max(...absErrors);\n    const finalError = absErrors[absErrors.length - 1];\n    const overshoot = peakError > absErrors[0] ? (peakError - absErrors[0]) / absErrors[0] : 0;\n\n    let signChanges = 0;\n    for (let i = 2; i < n; i++) {\n      if (errorTrace[i] * errorTrace[i - 2] < 0) signChanges++;\n    }\n\n    const noiseEstimate = n >= 5\n      ? absErrors.slice(-5).reduce((s, e, i, a) => s + (i > 0 ? Math.abs(e - a[i - 1]) : 0), 0) / 4\n      : 0;\n\n    return {\n      estimatedRate: rate,\n      settlingCycles: settlingCycle,\n      overshoot,\n      steadyStateError: finalError,\n      oscillationDetected: signChanges >= 3,\n      noiseTolerance: noiseEstimate,\n    };\n  }\n\n  predictCyclesRemaining(currentError: number, estimatedRate: number): number {\n    if (estimatedRate <= 0) return Infinity;\n    if (currentError <= this.tolerance) return 0;\n    return Math.ceil(Math.log(this.tolerance / currentError) / Math.log(1 - estimatedRate));\n  }\n}\n\n// ─── Adaptive Gain Scheduler ────────────────────────────────────────────\n\nclass AdaptiveGainScheduler {\n  private gain: number;\n  private errorHistory: number[] = [];\n  private readonly minGain = 0.05;\n  private readonly maxGain = 2.0;\n  private signChangeCount = 0;\n  private consecutiveImprovement = 0;\n\n  constructor(initialGain: number = 0.5) {\n    this.gain = initialGain;\n  }\n\n  adapt(error: number): number {\n    this.errorHistory.push(error);\n    if (this.errorHistory.length < 2) return this.gain;\n\n    const prevError = this.errorHistory[this.errorHistory.length - 2];\n    const improving = Math.abs(error) < Math.abs(prevError);\n\n    if (error * prevError < 0) {\n      this.signChangeCount++;\n      this.consecutiveImprovement = 0;\n      if (this.signChangeCount >= 2) {\n        this.gain *= 0.5;\n        this.signChangeCount = 0;\n      }\n    } else if (improving) {\n      this.consecutiveImprovement++;\n      this.signChangeCount = 0;\n      if (this.consecutiveImprovement >= 3) {\n        this.gain *= 1.1;\n        this.consecutiveImprovement = 0;\n      }\n    } else {\n      this.consecutiveImprovement = 0;\n    }\n\n    this.gain = Math.max(this.minGain, Math.min(this.maxGain, this.gain));\n    return this.gain;\n  }\n\n  getGain(): number {\n    return this.gain;\n  }\n\n  reset(gain?: number): void {\n    this.gain = gain ?? 0.5;\n    this.errorHistory = [];\n    this.signChangeCount = 0;\n    this.consecutiveImprovement = 0;\n  }\n}\n\n// ─── Discrete-Time Transfer Function Simulator ─────────────────────────\n\nclass DiscreteTransferFunction {\n  private numCoeffs: number[];\n  private denCoeffs: number[];\n  private inputHistory: number[] = [];\n  private outputHistory: number[] = [];\n\n  constructor(numCoeffs: number[], denCoeffs: number[]) {\n    this.numCoeffs = numCoeffs;\n    this.denCoeffs = denCoeffs;\n  }\n\n  step(input: number): number {\n    this.inputHistory.unshift(input);\n    if (this.inputHistory.length > this.numCoeffs.length) {\n      this.inputHistory.pop();\n    }\n    let output = 0;\n    for (let i = 0; i < this.numCoeffs.length; i++) {\n      output += this.numCoeffs[i] * (this.inputHistory[i] ?? 0);\n    }\n    for (let i = 1; i < this.denCoeffs.length; i++) {\n      output -= this.denCoeffs[i] * (this.outputHistory[i - 1] ?? 0);\n    }\n    const denom = this.denCoeffs[0] ?? 1;\n    output /= denom;\n    this.outputHistory.unshift(output);\n    if (this.outputHistory.length > this.denCoeffs.length) {\n      this.outputHistory.pop();\n    }\n    return output;\n  }\n\n  simulate(inputs: number[]): number[] {\n    return inputs.map((u) => this.step(u));\n  }\n\n  reset(): void {\n    this.inputHistory = [];\n    this.outputHistory = [];\n  }\n}\n\n// ─── Stability Margin Calculator ──────────────────────────────────────\n\ninterface StabilityMargins {\n  gainMargin: number | null;\n  phaseMarginDeg: number | null;\n  delayMargin: number | null;\n  verdict: \"stable\" | \"marginally-stable\" | \"unstable\";\n}\n\nclass StabilityCalculator {\n  compute(\n    openLoopGain: number,\n    openLoopPhaseDeg: number,\n    crossoverFreqRad: number\n  ): StabilityMargins {\n    const gm = openLoopGain > 0 ? 1 / openLoopGain : null;\n    const pm = 180 - Math.abs(openLoopPhaseDeg % 360);\n    const dm = crossoverFreqRad > 0 ? (pm * Math.PI) / (180 * crossoverFreqRad) : null;\n    let verdict: StabilityMargins[\"verdict\"] = \"stable\";\n    if (gm !== null && gm < 1) verdict = \"unstable\";\n    else if (pm < 0) verdict = \"unstable\";\n    else if ((gm !== null && gm < 2) || pm < 30) verdict = \"marginally-stable\";\n    return { gainMargin: gm, phaseMarginDeg: pm, delayMargin: dm, verdict };\n  }\n\n  static computeFromBode(bodeData: BodePoint[]): StabilityMargins[] {\n    const analyzer = new BodeAnalyzer();\n    const margins: StabilityMargins[] = [];\n    for (const point of bodeData) {\n      margins.push({\n        gainMargin: analyzer.computeGainMargin(bodeData),\n        phaseMarginDeg: analyzer.computePhaseMargin(bodeData),\n        delayMargin: null,\n        verdict: \"stable\",\n      });\n    }\n    return margins;\n  }\n}\n\n// ─── Demo ──────────────────────────────────────────────────────────────\n\nfunction main() {\n  console.log(\"=== Extended Control Suite Demo ===\\n\");\n\n  // 1. Bode Analyzer + Barkhausen\n  const analyzer = new BodeAnalyzer();\n  const freqs = [0.1, 0.5, 1, 2, 5, 10, 20, 50, 100];\n  const tf = (omega: number) => ({\n    magnitude: 5 / Math.sqrt(1 + (omega * 0.2) ** 2),\n    phase: -Math.atan2(omega * 0.2, 1),\n  });\n  const bodeData = analyzer.generateData(freqs, tf);\n  console.log(\"Bode Data (first 3 points):\");\n  bodeData.slice(0, 3).forEach((p) =>\n    console.log(`  ω=${p.frequencyRad}rad  |G|=${p.magnitudeDb.toFixed(1)}dB  φ=${p.phaseDeg.toFixed(1)}°`)\n  );\n\n  const checker = new BarkhausenChecker();\n  const result = checker.check(1.2, 358);\n  console.log(`\\nBarkhausen (gain=1.2, phase=358°): oscillates=${result.oscillates}`);\n\n  // 2. PID Controller\n  const pid = new PIDController({ kp: 2.0, ki: 0.5, kd: 0.1, dt: 0.01, outputMin: -50, outputMax: 50 });\n  const plant = (u: number) => u * 0.8 + (Math.random() - 0.5) * 0.2;\n  const trace = pid.simulateStepResponse(100, 0, plant, 50);\n  const finalState = trace[trace.length - 1];\n  console.log(`\\nPID Step Response (50 steps): final=${finalState.measurement.toFixed(2)} error=${(100 - finalState.measurement).toFixed(2)}`);\n\n  // 3. Convergence Estimator\n  const estimator = new ConvergenceRateEstimator(0.05);\n  const errorTrace = Array.from({ length: 20 }, (_, i) => 100 * Math.pow(0.6, i));\n  const stats = estimator.analyze(errorTrace);\n  console.log(`\\nConvergence Stats: rate=${stats.estimatedRate.toFixed(3)} settling=${stats.settlingCycles} overshoot=${(stats.overshoot * 100).toFixed(1)}%`);\n  console.log(`Predicted remaining cycles (error=2.5, rate=0.4): ${estimator.predictCyclesRemaining(2.5, 0.4)}`);\n\n  // 4. Adaptive Gain Scheduler\n  const scheduler = new AdaptiveGainScheduler(0.5);\n  const errors = [50, 30, -10, 5, -2, 1, 0.5];\n  console.log(\"\\nAdaptive Gain Schedule:\");\n  for (const e of errors) {\n    const g = scheduler.adapt(e);\n    console.log(`  error=${e.toFixed(1)} → gain=${g.toFixed(3)}`);\n  }\n\n  // 5. Transfer Function\n  const tfsys = new DiscreteTransferFunction([0.2, 0.15], [1, -0.7, 0.1]);\n  const inputs = Array.from({ length: 10 }, (_, i) => (i === 0 ? 1 : 0));\n  const outputs = tfsys.simulate(inputs);\n  console.log(`\\nTransfer Function Impulse Response (first 5): ${outputs.slice(0, 5).map((o) => o.toFixed(4)).join(\", \")}`);\n\n  // 6. Stability Margin\n  const stabCalc = new StabilityCalculator();\n  const margins = stabCalc.compute(0.8, 35, 5);\n  console.log(`\\nStability: ${margins.verdict}  GM=${margins.gainMargin?.toFixed(2) ?? \"N/A\"}  PM=${margins.phaseMarginDeg?.toFixed(1)}°`);\n}\n\nmain();\n"
      })
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: (0,jsx_runtime.jsx)(_components.strong, {
        children: "Key concepts demonstrated:"
      })
    }), "\n", (0,jsx_runtime.jsxs)(_components.ul, {
      children: ["\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Bode plots"
        }), " map frequency-domain gain/phase for stability analysis"]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Barkhausen criterion"
        }), " predicts oscillation from loop gain and phase conditions"]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "PID controller"
        }), " with configurable gains, anti-windup clamping, and Ziegler-Nichols tuning"]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Convergence rate estimator"
        }), " computes settling time, overshoot, and noise tolerance from error traces"]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Adaptive gain scheduler"
        }), " detects oscillation sign changes and adjusts gain dynamically"]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Discrete transfer function"
        }), " simulates any rational system in the z-domain"]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Stability margins"
        }), " (gain, phase, delay) give concrete pass/fail criteria for loop design"]
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.hr, {}), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "advanced-tooling-loop-analyzers-optimizers-and-filters",
      children: "Advanced Tooling: Loop Analyzers, Optimizers, and Filters"
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["This section adds production-grade analysis and filtering tools: a ", (0,jsx_runtime.jsx)(_components.code, {
        children: "LoopAnalyzerTool"
      }), " that computes gain/phase margins from transfer function data, a ", (0,jsx_runtime.jsx)(_components.code, {
        children: "SettlingTimeOptimizer"
      }), " using golden-section search, a ", (0,jsx_runtime.jsx)(_components.code, {
        children: "NoiseFilter"
      }), " combining EMA and median filtering, a ", (0,jsx_runtime.jsx)(_components.code, {
        children: "StepResponseAnalyzer"
      }), " that measures rise time/overshoot/settling time, and a ", (0,jsx_runtime.jsx)(_components.code, {
        children: "BodePlotGenerator"
      }), " that maps frequency response magnitude/phase."]
    }), "\n", (0,jsx_runtime.jsx)(_components.pre, {
      children: (0,jsx_runtime.jsx)(_components.code, {
        className: "language-typescript",
        children: "// ch01-advanced-tooling.ts\n// bun run ch01-advanced-tooling.ts\n\n// ─── Loop Type Comparison Mermaid Diagram ───────────────────────────────\n\n/*\n```mermaid\ngraph TD\n    subgraph \"Open-Loop Control\"\n        A1[Reference] --> B1[Controller] --> C1[Plant] --> D1[Output]\n    end\n    \n    subgraph \"Closed-Loop Control\"\n        A2[Reference] --> B2[Comparator] --> C2[Controller] --> D2[Plant] --> E2[Output]\n        E2 --> F2[Sensor] --> B2\n    end\n    \n    subgraph \"Positive Feedback\"\n        A3[Reference] --> B3[Sum] --> C3[Controller] --> D3[Plant] --> E3[Output]\n        E3 --> F3[Sensor] -->|+ added to reference| B3\n    end\n    \n    subgraph \"Negative Feedback\"\n        A4[Reference] --> B4[Sum] --> C4[Controller] --> D4[Plant] --> E4[Output]\n        E4 --> F4[Sensor] -->|- subtracted from reference| B4\n    end\n    \n    style D1 fill:#e74c3c,color:#fff\n    style E2 fill:#2ecc71,color:#fff\n    style E3 fill:#e74c3c,color:#fff\n    style E4 fill:#2ecc71,color:#fff\n```\n*/\n\n// ─── LoopAnalyzerTool ──────────────────────────────────────────────────\n\ninterface GainPhaseData {\n  frequencyRad: number;\n  gainLinear: number;\n  phaseRad: number;\n}\n\ninterface MarginResult {\n  gainMargin: number | null;\n  gainMarginDb: number | null;\n  phaseMarginDeg: number | null;\n  crossoverFreqGain: number | null;\n  crossoverFreqPhase: number | null;\n  verdict: \"stable\" | \"marginally-stable\" | \"unstable\";\n}\n\nclass LoopAnalyzerTool {\n  computeMargins(data: GainPhaseData[]): MarginResult {\n    let gainMargin: number | null = null;\n    let phaseMarginDeg: number | null = null;\n    let crossoverFreqGain: number | null = null;\n    let crossoverFreqPhase: number | null = null;\n\n    for (let i = 1; i < data.length; i++) {\n      const prev = data[i - 1];\n      const curr = data[i];\n\n      if (Math.abs(prev.phaseRad) >= Math.PI && Math.abs(curr.phaseRad) <= Math.PI) {\n        const gainAtPhaseCrossover = (prev.gainLinear + curr.gainLinear) / 2;\n        gainMargin = gainAtPhaseCrossover > 0 ? 1 / gainAtPhaseCrossover : null;\n        gainMarginDb = gainMargin !== null ? 20 * Math.log10(gainMargin) : null;\n        crossoverFreqPhase = curr.frequencyRad;\n      }\n\n      if (prev.gainLinear >= 1 && curr.gainLinear <= 1) {\n        const interp = (1 - prev.gainLinear) / (curr.gainLinear - prev.gainLinear);\n        const phaseAtGainCrossoverRad = prev.phaseRad + interp * (curr.phaseRad - prev.phaseRad);\n        phaseMarginDeg = 180 - Math.abs(phaseAtGainCrossoverRad * 180 / Math.PI);\n        crossoverFreqGain = curr.frequencyRad;\n      }\n    }\n\n    let verdict: MarginResult[\"verdict\"] = \"stable\";\n    if (gainMargin !== null && gainMargin < 1) verdict = \"unstable\";\n    if (phaseMarginDeg !== null && phaseMarginDeg < 0) verdict = \"unstable\";\n    if ((gainMargin !== null && gainMargin < 2) || (phaseMarginDeg !== null && phaseMarginDeg < 30)) {\n      if (verdict !== \"unstable\") verdict = \"marginally-stable\";\n    }\n\n    return { gainMargin, gainMarginDb, phaseMarginDeg, crossoverFreqGain, crossoverFreqPhase, verdict };\n  }\n\n  static generateTestData(\n    baseGain: number,\n    poleRad: number,\n    frequencies: number[]\n  ): GainPhaseData[] {\n    return frequencies.map((omega) => {\n      const h = baseGain / (1 + 1j * omega / poleRad);\n      const magnitude = Math.sqrt(h.real * h.real + h.imag * h.imag);\n      const phase = Math.atan2(h.imag, h.real);\n      return { frequencyRad: omega, gainLinear: magnitude, phaseRad: phase };\n    });\n  }\n}\n\n// Complex number helper for the static method\nconst 1j = { real: 0, imag: 1 } as const;\nfunction complexDiv(num: { real: number; imag: number }, den: { real: number; imag: number }): { real: number; imag: number } {\n  const denom = den.real * den.real + den.imag * den.imag;\n  return {\n    real: (num.real * den.real + num.imag * den.imag) / denom,\n    imag: (num.imag * den.real - num.real * den.imag) / denom,\n  };\n}\n\n// ─── SettlingTimeOptimizer (Golden-Section Search) ─────────────────────\n\nclass SettlingTimeOptimizer {\n  private readonly phi = (1 + Math.sqrt(5)) / 2;\n  private readonly resphi = 2 - this.phi;\n\n  optimize(\n    gainRange: [number, number],\n    tolerance: number,\n    target: number,\n    noiseLevel: number,\n    maxCycles: number,\n    iterations: number = 20\n  ): { optimalGain: number; settlingTime: number; iterations: number } {\n    let [a, b] = gainRange;\n    let c = b - this.resphi * (b - a);\n    let d = a + this.resphi * (b - a);\n\n    for (let i = 0; i < iterations; i++) {\n      const fc = this.simulateSettlingTime(c, tolerance, target, noiseLevel, maxCycles);\n      const fd = this.simulateSettlingTime(d, tolerance, target, noiseLevel, maxCycles);\n\n      if (fc < fd) {\n        b = d;\n      } else {\n        a = c;\n      }\n\n      c = b - this.resphi * (b - a);\n      d = a + this.resphi * (b - a);\n\n      if (Math.abs(b - a) < 1e-4) break;\n    }\n\n    const optimalGain = (a + b) / 2;\n    const settlingTime = this.simulateSettlingTime(optimalGain, tolerance, target, noiseLevel, maxCycles);\n    return { optimalGain, settlingTime, iterations };\n  }\n\n  private simulateSettlingTime(\n    gain: number,\n    tolerance: number,\n    target: number,\n    noiseLevel: number,\n    maxCycles: number\n  ): number {\n    let value = 0;\n    for (let i = 0; i < maxCycles; i++) {\n      const error = target - value;\n      if (Math.abs(error) <= tolerance) return i;\n      value += gain * error + (Math.random() - 0.5) * noiseLevel;\n    }\n    return maxCycles;\n  }\n\n  gainSweep(\n    gains: number[],\n    tolerance: number,\n    target: number,\n    noiseLevel: number,\n    maxCycles: number\n  ): Array<{ gain: number; settlingTime: number }> {\n    return gains.map((g) => ({\n      gain: g,\n      settlingTime: this.simulateSettlingTime(g, tolerance, target, noiseLevel, maxCycles),\n    }));\n  }\n}\n\n// ─── NoiseFilter (EMA + Median) ────────────────────────────────────────\n\nclass NoiseFilter {\n  private emaValue: number | null = null;\n  private medianWindow: number[] = [];\n  private readonly emaAlpha: number;\n  private readonly medianWindowSize: number;\n\n  constructor(emaAlpha: number = 0.3, medianWindowSize: number = 5) {\n    this.emaAlpha = emaAlpha;\n    this.medianWindowSize = medianWindowSize;\n  }\n\n  ema(input: number): number {\n    if (this.emaValue === null) {\n      this.emaValue = input;\n    } else {\n      this.emaValue = this.emaAlpha * input + (1 - this.emaAlpha) * this.emaValue;\n    }\n    return this.emaValue;\n  }\n\n  median(input: number): number {\n    this.medianWindow.push(input);\n    if (this.medianWindow.length > this.medianWindowSize) {\n      this.medianWindow.shift();\n    }\n    const sorted = [...this.medianWindow].sort((a, b) => a - b);\n    const mid = Math.floor(sorted.length / 2);\n    return sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];\n  }\n\n  both(input: number): number {\n    const emaOut = this.ema(input);\n    return this.median(emaOut);\n  }\n\n  reset(): void {\n    this.emaValue = null;\n    this.medianWindow = [];\n  }\n\n  static filterNoiseTrace(\n    rawTrace: number[],\n    alpha: number,\n    windowSize: number\n  ): { raw: number[]; ema: number[]; median: number[]; combined: number[] } {\n    const emaFilter = new NoiseFilter(alpha, windowSize);\n    const medianFilter = new NoiseFilter(alpha, windowSize);\n    const combinedFilter = new NoiseFilter(alpha, windowSize);\n\n    const ema: number[] = [];\n    const median: number[] = [];\n    const combined: number[] = [];\n\n    for (const v of rawTrace) {\n      ema.push(emaFilter.ema(v));\n      median.push(medianFilter.median(v));\n      combined.push(combinedFilter.both(v));\n    }\n\n    return { raw: rawTrace, ema, median, combined };\n  }\n}\n\n// ─── StepResponseAnalyzer ──────────────────────────────────────────────\n\ninterface StepResponseMetrics {\n  riseTime: number;\n  overshoot: number;\n  settlingTime: number;\n  peakValue: number;\n  steadyStateValue: number;\n  delayTime: number;\n}\n\nclass StepResponseAnalyzer {\n  analyze(trace: number[], setpoint: number, tolerance: number = 0.02): StepResponseMetrics {\n    const n = trace.length;\n    const finalValue = trace[n - 1];\n    const steadyStateValue = trace.slice(-Math.min(5, n)).reduce((a, b) => a + b, 0) / Math.min(5, n);\n\n    const targetLow = setpoint * (1 - tolerance);\n    const targetHigh = setpoint * (1 + tolerance);\n    const settleBandLow = steadyStateValue * (1 - tolerance);\n    const settleBandHigh = steadyStateValue * (1 + tolerance);\n\n    let riseStart = 0;\n    let riseEnd = 0;\n    let settlingTime = n;\n    let peakValue = trace[0];\n    let delayTime = 0;\n\n    for (let i = 0; i < n; i++) {\n      if (trace[i] >= setpoint * 0.1 && riseStart === 0) riseStart = i;\n      if (trace[i] >= setpoint * 0.9 && riseStart > 0 && riseEnd === 0) {\n        riseEnd = i;\n      }\n      if (trace[i] >= setpoint * 0.5 && delayTime === 0) delayTime = i;\n      if (trace[i] > peakValue) peakValue = trace[i];\n    }\n\n    for (let i = n - 1; i >= 0; i--) {\n      if (trace[i] < settleBandLow || trace[i] > settleBandHigh) {\n        settlingTime = i + 2;\n        break;\n      }\n    }\n\n    const overshoot = steadyStateValue > 0\n      ? ((peakValue - steadyStateValue) / steadyStateValue) * 100\n      : 0;\n\n    return {\n      riseTime: Math.max(0, riseEnd - riseStart),\n      overshoot: Math.max(0, overshoot),\n      settlingTime: Math.min(settlingTime, n),\n      peakValue,\n      steadyStateValue,\n      delayTime,\n    };\n  }\n\n  static generateStepResponse(\n    gain: number,\n    timeConstant: number,\n    steps: number,\n    noise: number = 0\n  ): number[] {\n    const trace: number[] = [];\n    let value = 0;\n    for (let i = 0; i < steps; i++) {\n      value += (gain * 100 - value) / timeConstant;\n      value += (Math.random() - 0.5) * noise;\n      trace.push(value);\n    }\n    return trace;\n  }\n\n  printMetrics(metrics: StepResponseMetrics): void {\n    console.log(`  Rise time: ${metrics.riseTime} samples`);\n    console.log(`  Overshoot: ${metrics.overshoot.toFixed(1)}%`);\n    console.log(`  Settling time: ${metrics.settlingTime} samples`);\n    console.log(`  Peak value: ${metrics.peakValue.toFixed(2)}`);\n    console.log(`  Steady-state value: ${metrics.steadyStateValue.toFixed(2)}`);\n    console.log(`  Delay time: ${metrics.delayTime} samples`);\n  }\n}\n\n// ─── BodePlotGenerator ─────────────────────────────────────────────────\n\ninterface BodePoint {\n  frequencyRad: number;\n  magnitudeDb: number;\n  phaseDeg: number;\n}\n\nclass BodePlotGenerator {\n  generate(\n    frequencies: number[],\n    numeratorZeros: number[],\n    denominatorPoles: number[],\n    gain: number\n  ): BodePoint[] {\n    return frequencies.map((omega) => {\n      const s = { real: 0, imag: omega };\n      let num = { real: gain, imag: 0 };\n      for (const zero of numeratorZeros) {\n        const term = { real: s.real - zero, imag: s.imag };\n        num = this.complexMultiply(num, term);\n      }\n      let den = { real: 1, imag: 0 };\n      for (const pole of denominatorPoles) {\n        const term = { real: s.real - pole, imag: s.imag };\n        den = this.complexMultiply(den, term);\n      }\n      const h = this.complexDivide(num, den);\n      const magnitudeDb = 20 * Math.log10(Math.sqrt(h.real * h.real + h.imag * h.imag) + 1e-15);\n      const phaseDeg = (Math.atan2(h.imag, h.real) * 180) / Math.PI;\n      return { frequencyRad: omega, magnitudeDb, phaseDeg };\n    });\n  }\n\n  private complexMultiply(a: { real: number; imag: number }, b: { real: number; imag: number }): { real: number; imag: number } {\n    return {\n      real: a.real * b.real - a.imag * b.imag,\n      imag: a.real * b.imag + a.imag * b.real,\n    };\n  }\n\n  private complexDivide(a: { real: number; imag: number }, b: { real: number; imag: number }): { real: number; imag: number } {\n    const denom = b.real * b.real + b.imag * b.imag;\n    return {\n      real: (a.real * b.real + a.imag * b.imag) / denom,\n      imag: (a.imag * b.real - a.real * b.imag) / denom,\n    };\n  }\n\n  findCrossover(data: BodePoint[]): { gainCrossover: number | null; phaseCrossover: number | null } {\n    let gainCrossover: number | null = null;\n    let phaseCrossover: number | null = null;\n    for (let i = 1; i < data.length; i++) {\n      if (data[i - 1].magnitudeDb >= 0 && data[i].magnitudeDb <= 0) gainCrossover = data[i].frequencyRad;\n      if (Math.abs(data[i].phaseDeg) >= 175 && Math.abs(data[i].phaseDeg) <= 185) phaseCrossover = data[i].frequencyRad;\n    }\n    return { gainCrossover, phaseCrossover };\n  }\n}\n\n// ─── Demo ──────────────────────────────────────────────────────────────\n\nfunction mainAdvancedTools() {\n  console.log(\"=== Advanced Loop Tooling Demo ===\\n\");\n\n  // 1. Loop Analyzer\n  const analyzer = new LoopAnalyzerTool();\n  const freqs = [0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50];\n  const testData: GainPhaseData[] = freqs.map((omega) => {\n    const mag = 5 / Math.sqrt(1 + (omega * 0.3) ** 2);\n    const phase = -Math.atan2(omega * 0.3, 1);\n    return { frequencyRad: omega, gainLinear: mag, phaseRad: phase };\n  });\n  const margins = analyzer.computeMargins(testData);\n  console.log(\"Loop Analyzer — Margins:\");\n  console.log(`  Gain Margin: ${margins.gainMargin?.toFixed(2) ?? \"N/A\"} (${margins.gainMarginDb?.toFixed(1) ?? \"N/A\"} dB)`);\n  console.log(`  Phase Margin: ${margins.phaseMarginDeg?.toFixed(1) ?? \"N/A\"}°`);\n  console.log(`  Verdict: ${margins.verdict}`);\n\n  // 2. Settling Time Optimizer\n  const optimizer = new SettlingTimeOptimizer();\n  const result = optimizer.optimize([0.05, 1.5], 0.5, 100, 0.2, 50, 15);\n  console.log(`\\nSettlingTime Optimizer: optimal gain=${result.optimalGain.toFixed(3)}, settle=${result.settlingTime} cycles`);\n  \n  const sweep = optimizer.gainSweep([0.1, 0.3, 0.5, 0.7, 0.9, 1.1, 1.3], 0.5, 100, 0.2, 50);\n  console.log(\"Gain sweep:\");\n  for (const s of sweep) {\n    console.log(`  gain=${s.gain.toFixed(1)} → settle=${s.settlingTime} cycles`);\n  }\n\n  // 3. Noise Filter\n  const rawSignal: number[] = [];\n  let sig = 0;\n  for (let i = 0; i < 30; i++) {\n    sig += (100 - sig) * 0.2;\n    rawSignal.push(sig + (Math.random() - 0.5) * 30);\n  }\n  const filtered = NoiseFilter.filterNoiseTrace(rawSignal, 0.25, 5);\n  const lastRaw = rawSignal[rawSignal.length - 1];\n  const lastCombined = filtered.combined[filtered.combined.length - 1];\n  console.log(`\\nNoise Filter: raw=${lastRaw.toFixed(1)} ema=${filtered.ema[filtered.ema.length - 1].toFixed(1)} median=${filtered.median[filtered.median.length - 1].toFixed(1)} combined=${lastCombined.toFixed(1)}`);\n\n  // 4. Step Response Analyzer\n  const stepTrace = StepResponseAnalyzer.generateStepResponse(0.8, 5, 40, 0.5);\n  const stepAnalyzer = new StepResponseAnalyzer();\n  const metrics = stepAnalyzer.analyze(stepTrace, 80);\n  console.log(\"\\nStep Response Analyzer:\");\n  stepAnalyzer.printMetrics(metrics);\n\n  // 5. Bode Plot Generator\n  const bode = new BodePlotGenerator();\n  const bodeFreqs = [0.1, 0.2, 0.5, 1, 2, 5, 10, 20];\n  const points = bode.generate(bodeFreqs, [], [-5], 10);\n  console.log(\"\\nBode Plot Generator (first 3 points):\");\n  points.slice(0, 3).forEach((p) => {\n    console.log(`  ω=${p.frequencyRad.toFixed(1)} rad  |G|=${p.magnitudeDb.toFixed(1)} dB  φ=${p.phaseDeg.toFixed(1)}°`);\n  });\n  const cross = bode.findCrossover(points);\n  console.log(`  Gain crossover: ${cross.gainCrossover ?? \"none\"} rad/s`);\n  console.log(`  Phase crossover: ${cross.phaseCrossover ?? \"none\"} rad/s`);\n}\n\nmainAdvancedTools();\n"
      })
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: (0,jsx_runtime.jsx)(_components.strong, {
        children: "Key concepts demonstrated:"
      })
    }), "\n", (0,jsx_runtime.jsxs)(_components.ul, {
      children: ["\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "LoopAnalyzerTool"
        }), " computes gain margin, phase margin, and stability verdict from frequency-domain data; includes crossover frequency detection"]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "SettlingTimeOptimizer"
        }), " uses golden-section search to find the gain that minimizes settling cycles without exhaustive sweep"]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "NoiseFilter"
        }), " combines exponential moving average (smoothing) with median filtering (spike rejection) for robust feedback signal conditioning"]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "StepResponseAnalyzer"
        }), " measures rise time (10%-90%), overshoot (percentage above steady state), settling time (within 2% band), peak value, and delay time"]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "BodePlotGenerator"
        }), " accepts numerator zeros and denominator poles to produce magnitude/phase arrays suitable for plotting or crossover analysis"]
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.hr, {}), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "summary",
      children: "Summary"
    }), "\n", (0,jsx_runtime.jsxs)(_components.ol, {
      children: ["\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: ["\n", (0,jsx_runtime.jsxs)(_components.p, {
          children: [(0,jsx_runtime.jsx)(_components.strong, {
            children: "All agent loops are feedback control systems."
          }), " The ReAct cycle (", (0,jsx_runtime.jsx)(_components.code, {
            children: "thought → action → observation"
          }), ") is a negative-feedback closed loop. Understanding control theory lets you debug convergence failures by reasoning about gain, phase, and stability."]
        }), "\n"]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: ["\n", (0,jsx_runtime.jsxs)(_components.p, {
          children: [(0,jsx_runtime.jsx)(_components.strong, {
            children: "Closed loops reject disturbances; open loops do not."
          }), " Every production agent needs feedback from tools, evaluations, or humans. Without it, errors compound silently."]
        }), "\n"]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: ["\n", (0,jsx_runtime.jsxs)(_components.p, {
          children: [(0,jsx_runtime.jsx)(_components.strong, {
            children: "Negative feedback drives error toward zero; positive feedback amplifies deviation."
          }), " Most agent architectures use negative feedback. Positive feedback appears in exploration, adversarial setups, and — accidentally — in runaway loops."]
        }), "\n"]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: ["\n", (0,jsx_runtime.jsxs)(_components.p, {
          children: [(0,jsx_runtime.jsx)(_components.strong, {
            children: "Loop stability depends on gain and phase."
          }), " The Barkhausen criterion (gain ≥ 1, phase = 0° around the loop) predicts oscillation. A gain margin of 3× is a safe target for production agents."]
        }), "\n"]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: ["\n", (0,jsx_runtime.jsxs)(_components.p, {
          children: [(0,jsx_runtime.jsx)(_components.strong, {
            children: "Three numbers quantify loop quality:"
          }), " convergence rate (fraction of error eliminated per cycle), error per cycle (remaining distance to target), and settling time (cycles to reach tolerance)."]
        }), "\n"]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: ["\n", (0,jsx_runtime.jsxs)(_components.p, {
          children: [(0,jsx_runtime.jsx)(_components.strong, {
            children: "Gain sweep analysis finds the optimal operating point."
          }), " Run your agent architecture under different \"aggressiveness\" configurations and measure settling time vs stability. The knee of the curve is your optimal gain."]
        }), "\n"]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: ["\n", (0,jsx_runtime.jsxs)(_components.p, {
          children: [(0,jsx_runtime.jsx)(_components.strong, {
            children: "Always instrument every loop."
          }), " The trace array — one entry per cycle with output, error, and duration — is the single most valuable diagnostic tool for agent debugging."]
        }), "\n"]
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.hr, {}), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "exercises",
      children: "Exercises"
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "review-questions",
      children: "Review Questions"
    }), "\n", (0,jsx_runtime.jsxs)(_components.ol, {
      children: ["\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: ["\n", (0,jsx_runtime.jsxs)(_components.p, {
          children: [(0,jsx_runtime.jsx)(_components.strong, {
            children: "RQ1:"
          }), " What is the fundamental difference between an open-loop and a closed-loop system? Give one example of each from the domain of AI agents."]
        }), "\n"]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: ["\n", (0,jsx_runtime.jsxs)(_components.p, {
          children: [(0,jsx_runtime.jsx)(_components.strong, {
            children: "RQ2:"
          }), " Explain why the ReAct pattern (Thought → Action → Observation) is a negative-feedback closed loop. Where is the \"comparator\"? Where is the \"plant\"?"]
        }), "\n"]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: ["\n", (0,jsx_runtime.jsxs)(_components.p, {
          children: [(0,jsx_runtime.jsx)(_components.strong, {
            children: "RQ3:"
          }), " According to the Barkhausen criterion, what two conditions must be met for a loop to oscillate? Translate these conditions into prose about an agent that keeps repeating the same failed tool call."]
        }), "\n"]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: ["\n", (0,jsx_runtime.jsxs)(_components.p, {
          children: [(0,jsx_runtime.jsx)(_components.strong, {
            children: "RQ4:"
          }), " What does a convergence rate of ", (0,jsx_runtime.jsx)(_components.code, {
            children: "r = 0.4"
          }), " mean? If the initial error is 100 units and the rate stays constant, what is the error after 5 cycles?"]
        }), "\n"]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: ["\n", (0,jsx_runtime.jsxs)(_components.p, {
          children: [(0,jsx_runtime.jsx)(_components.strong, {
            children: "RQ5:"
          }), " Why does high gain cause oscillation in a discrete-time feedback loop? Use the terms \"overcorrection\" and \"phase delay\" in your answer."]
        }), "\n"]
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "application-problems",
      children: "Application Problems"
    }), "\n", (0,jsx_runtime.jsxs)(_components.ol, {
      children: ["\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: ["\n", (0,jsx_runtime.jsxs)(_components.p, {
          children: [(0,jsx_runtime.jsx)(_components.strong, {
            children: "AP1:"
          }), " Modify ", (0,jsx_runtime.jsx)(_components.code, {
            children: "LoopRunner"
          }), " (Example 1) to emit a ", (0,jsx_runtime.jsx)(_components.code, {
            children: "\"diverged\""
          }), " event when the error increases for three consecutive cycles. Test it by using a positive-feedback error function."]
        }), "\n"]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: ["\n", (0,jsx_runtime.jsxs)(_components.p, {
          children: [(0,jsx_runtime.jsx)(_components.strong, {
            children: "AP2:"
          }), " Implement an ", (0,jsx_runtime.jsx)(_components.strong, {
            children: "adaptive gain controller"
          }), " that starts with ", (0,jsx_runtime.jsx)(_components.code, {
            children: "gain = 0.8"
          }), " but reduces gain by half whenever the error sign changes (a crude phase-margin detector). Compare settling time against fixed-gain runs."]
        }), "\n"]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: ["\n", (0,jsx_runtime.jsxs)(_components.p, {
          children: [(0,jsx_runtime.jsx)(_components.strong, {
            children: "AP3:"
          }), " Using the convergence analysis tool (Example 3), add a ", (0,jsx_runtime.jsx)(_components.strong, {
            children: "noise profile"
          }), " parameter that models latency spikes: every 5th cycle should have 5× the normal noise. Report how this affects settling time and convergence rate."]
        }), "\n"]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: ["\n", (0,jsx_runtime.jsxs)(_components.p, {
          children: [(0,jsx_runtime.jsx)(_components.strong, {
            children: "AP4:"
          }), " Build a loop that converges on ", (0,jsx_runtime.jsx)(_components.strong, {
            children: "two targets simultaneously"
          }), " (like balancing speed and quality). Use two separate error signals with different gains. Plot the trade-off curve."]
        }), "\n"]
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "challenge-problem",
      children: "Challenge Problem"
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: (0,jsx_runtime.jsx)(_components.strong, {
        children: "CP1: Self-Tuning Agent Loop"
      })
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["Design and implement a ", (0,jsx_runtime.jsx)(_components.code, {
        children: "SelfTuningLoop"
      }), " that:"]
    }), "\n", (0,jsx_runtime.jsxs)(_components.ul, {
      children: ["\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Runs a configurable task function in a loop (like a code-generation agent)"
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Uses negative feedback with an initial gain of 0.3"
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Measures the error after each cycle (your choice of error metric — test pass rate, lint error count, spec coverage, etc.)"
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Adapts gain online"
        }), ": if the error sign changes (oscillation detected), reduce gain by 20%. If error has shrunk for 3 consecutive cycles without a sign change, increase gain by 10%."]
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Emits a trace and stops when error < 5% or maxCycles reached"
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "Your submission must include:"
    }), "\n", (0,jsx_runtime.jsxs)(_components.ol, {
      children: ["\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "A full TypeScript implementation"
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "A demonstration with a simulated agent task (writing a function, optimizing a query, etc.)"
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "A report comparing the self-tuning loop against fixed-gain baselines at gains 0.2, 0.5, and 0.9"
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: (0,jsx_runtime.jsx)(_components.strong, {
        children: "Hints:"
      })
    }), "\n", (0,jsx_runtime.jsxs)(_components.ul, {
      children: ["\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "The key challenge is distinguishing oscillation from noise. Require 2 consecutive sign changes before declaring oscillation."
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Gain adaptation is itself a feedback loop — be careful of the meta-gain."
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Test with both a well-behaved task (smoothly improving) and a noisy task (random success/failure)."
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
---
id: index
slug: /artificial-intelligence
title: "Artificial Intelligence — Complete University Textbook"
description: "This course offers a rigorous, university-level introduction to the foundational principles and modern practice of Artificial Intelligence. Beginning with"
---

# Artificial Intelligence — Complete University Textbook

## Course Description

This course offers a rigorous, university-level introduction to the foundational principles and modern practice of Artificial Intelligence. Beginning with philosophical questions of what it means to be intelligent, it systematically develops the core techniques that power intelligent systems: search algorithms for problem-solving, logical reasoning under knowledge, probabilistic inference under uncertainty, and learning from data. The course culminates in an exploration of modern neural networks and deep learning, the technology behind today's most transformative AI applications.

Students will progress from classical symbolic AI—agents, search, logic, constraint satisfaction—through statistical methods including Bayesian networks and machine learning, to contemporary deep learning architectures. Each chapter combines formal theoretical foundations with practical algorithmic implementation, building the intellectual toolkit required to understand, design, and critique intelligent systems.

## Prerequisites

- Discrete mathematics (sets, relations, functions, graph theory)
- Probability and statistics fundamentals
- Programming experience in Python or a similar language
- Basic algorithms and data structures (trees, graphs, complexity analysis)

## Study Path

The course follows the classic arc from symbolic to statistical AI. Chapters 1–2 establish the agent paradigm. Chapters 3–5 cover search-based problem solving in deterministic and adversarial settings. Chapters 6–7 introduce logical reasoning. Chapter 8 handles uncertainty with probability. Chapter 9 covers machine learning from examples, and Chapter 10 introduces probabilistic reasoning. Each chapter builds on the last; completion in sequence is strongly recommended.

## Chapter Listing

| #  | Chapter | Topics |
|----|---------|--------|
| 01 | [Introduction to Artificial Intelligence](01-introduction.md) | AI definitions, Turing Test, history of AI, foundational disciplines, subfields, ethical considerations |
| 02 | [Intelligent Agents](02-agents.md) | Agent-environment interaction, rational agents, PEAS framework, environment properties, agent architectures (reflex, model-based, goal-based, utility-based) |
| 03 | [Solving Problems by Searching](03-search.md) | Problem formulation, state-space search, BFS and DFS, uniform-cost search, A* search, admissible and consistent heuristics |
| 04 | [Adversarial Search and Games](04-adversarial-search.md) | Zero-sum games, game trees, Minimax algorithm, Alpha-Beta pruning, heuristic evaluation, games with imperfect information |
| 05 | [Constraint Satisfaction Problems](05-csp.md) | CSP formulation, backtracking search, arc consistency (AC-3), MRV and LCV heuristics, forward checking, structure-driven solving |
| 06 | [Logical Agents and Propositional Logic](06-logic.md) | Knowledge-based agents, syntax and semantics, truth tables, logical equivalence, Modus Ponens, Resolution, Horn clauses |
| 07 | [First-Order Logic and Inference](07-fol.md) | FOL syntax and semantics, quantifiers and scope, Unification, Generalized Modus Ponens, Forward and Backward Chaining, Resolution |
| 08 | [Uncertainty and Probabilistic Reasoning](08-uncertainty.md) | Probability foundations, Bayes' Rule, Bayesian networks, conditional independence, Variable Elimination, approximate inference |
| 09 | [Machine Learning: Learning from Examples](09-machine-learning.md) | Supervised vs. unsupervised learning, Decision Trees, Information Gain, inductive bias, Bias-Variance Tradeoff, model evaluation and validation |
| 10 | [Probabilistic Reasoning](10-probabilistic-reasoning.md) | Bayesian networks, d-separation, variable elimination, approximate inference (Gibbs sampling, likelihood weighting), structure learning |

## Supplementary Resources

- **Textbook:** Russell & Norvig, *Artificial Intelligence: A Modern Approach* (4th Edition)
- **Textbook:** Ian Goodfellow, Yoshua Bengio, Aaron Courville, *Deep Learning*
- **Online:** Stanford CS221 (Artificial Intelligence), CS229 (Machine Learning), CS231n (Convolutional Neural Networks)
- **Tools:** Python, NumPy, scikit-learn, PyTorch or TensorFlow


## Course practice checkpoint

Trace breadth-first search on edges A–B, A–C, B–D, C–D. Visit neighbors alphabetically.

**Answer check.** The order is A, B, C, D. Mark a node when it is queued so D enters the queue once.

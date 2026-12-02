---
id: visual-notes
slug: /compiler-design/visual-notes
title: "Visual Notes - Compiler Design"
sidebar_label: "Visual Notes"
sidebar_position: 0
description: "Visual notes - Compiler Design. One diagram, the full picture: glance at it before the first chapter and again before the exam or interview."
---

# Visual Notes - Compiler Design

> One diagram, the whole course. Read it before chapter one, then again the week before the paper or interview.

![Six compiler stages from source through lexer, parser, type checker, IR and code generation](/img/visual/compiler-design-passes.svg)

## What the diagram shows

A compiler is six passes, and each pass is a smaller, dumber program than the whole. The lexer turns characters into tokens, the parser turns tokens into a tree using the grammar, the type checker enforces the language rules, the IR turns that tree into a form no machine owns, and codegen turns the IR into instructions for one machine. The IR is focal because it is the seam: every front end can feed every back end only because the IR exists, which is why one compiler can target many CPUs.

## How to use it

1. Look at the diagram for sixty seconds and say the shape out loud before you read anything.
2. Read the course chapters, then come back and point at the part each chapter just explained.
3. In the last week, cover the labels with a sheet of paper and redraw the shape from memory. If you cannot, that is the chapter to reread.

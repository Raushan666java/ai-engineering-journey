---
id: visual-notes
slug: /theory-of-computation/visual-notes
title: "Visual Notes - Theory of Computation"
sidebar_label: "Visual Notes"
sidebar_position: 0
description: "Visual notes - Theory of Computation. One diagram, the full picture: glance at it before the first chapter and again before the exam or interview."
---

# Visual Notes - Theory of Computation

> One diagram, the whole course. Read it before chapter one, then again the week before the paper or interview.

![The language hierarchy from regular languages through context-free to recursively enumerable](/img/visual/theory-of-computation-hierarchy.svg)

## What the diagram shows

The hierarchy is five answers to one question: how much memory does a machine need to recognise a language? A regular language needs none beyond its current state, so a DFA suffices and no regex can count to two. A context-free language needs a stack, which is why a PDA and a CFG describe the same class and why nested brackets work but equal counts do not. Everything above needs an unbounded tape, and the top level is the one where the machine might never stop. Context-free is focal because grammars, parsing, and the pumping lemma questions all live there.

## How to use it

1. Look at the diagram for sixty seconds and say the shape out loud before you read anything.
2. Read the course chapters, then come back and point at the part each chapter just explained.
3. In the last week, cover the labels with a sheet of paper and redraw the shape from memory. If you cannot, that is the chapter to reread.

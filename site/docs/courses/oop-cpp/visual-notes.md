---
id: visual-notes
slug: /oop-cpp/visual-notes
title: "Visual Notes - Object-Oriented Programming in C++"
sidebar_label: "Visual Notes"
sidebar_position: 0
description: "Visual notes - Object-Oriented Programming in C++. One diagram, the full picture: glance at it before the first chapter and again before the exam or interview."
---

# Visual Notes - Object-Oriented Programming in C++

> One diagram, the whole course. Read it before chapter one, then again the week before the paper or interview.

![Six C++ object-oriented topics as cards, with polymorphism as the focal card](/img/visual/oop-cpp-pillars.svg)

## What the diagram shows

C++ object orientation is six ideas that only work together. Classes put state and behaviour in one place, inheritance expresses is-a and immediately creates the slicing trap, polymorphism makes a base pointer call the derived behaviour, templates do the same dispatch at compile time, RAII guarantees cleanup because destructors run, and the STL is the proof that all five compose. Polymorphism is focal because virtual dispatch, the vtable, and the cost of a virtual call are what an interviewer probes first.

## How to use it

1. Look at the diagram for sixty seconds and say the shape out loud before you read anything.
2. Read the course chapters, then come back and point at the part each chapter just explained.
3. In the last week, cover the labels with a sheet of paper and redraw the shape from memory. If you cannot, that is the chapter to reread.

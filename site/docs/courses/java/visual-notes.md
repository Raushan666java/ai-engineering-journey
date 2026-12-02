---
id: visual-notes
slug: /java/visual-notes
title: "Visual Notes - Java"
sidebar_label: "Visual Notes"
sidebar_position: 0
description: "Visual notes - Java. One diagram, the full picture: glance at it before the first chapter and again before the exam or interview."
---

# Visual Notes - Java

> One diagram, the whole course. Read it before chapter one, then again the week before the paper or interview.

![Layer stack from Java source through javac and the JVM to the operating system](/img/visual/java-runtime-stack.svg)

## What the diagram shows

Java is four layers, and the interesting one is the third. Source compiles to bytecode that no CPU executes directly, the JVM loads that bytecode, lays objects out on a heap it owns, reclaims them with a garbage collector, and compiles the hot paths to native code at runtime. The JVM is focal because memory leaks, stop-the-world pauses, class loading, and the difference between a stack and a heap are all questions about that one box, not about the language.

## How to use it

1. Look at the diagram for sixty seconds and say the shape out loud before you read anything.
2. Read the course chapters, then come back and point at the part each chapter just explained.
3. In the last week, cover the labels with a sheet of paper and redraw the shape from memory. If you cannot, that is the chapter to reread.

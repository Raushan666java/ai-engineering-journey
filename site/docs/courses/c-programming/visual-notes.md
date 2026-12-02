---
id: visual-notes
slug: /c-programming/visual-notes
title: "Visual Notes - C Programming"
sidebar_label: "Visual Notes"
sidebar_position: 0
description: "Visual notes - C Programming. One diagram, the full picture: glance at it before the first chapter and again before the exam or interview."
---

# Visual Notes - C Programming

> One diagram, the whole course. Read it before chapter one, then again the week before the paper or interview.

![Six build stages from source file through preprocessor, compiler, assembler, linker to executable](/img/visual/c-programming-build.svg)

## What the diagram shows

C is the language where the build is part of the language. The preprocessor pastes text before the compiler ever sees it, the compiler turns C into assembly and is the stage that warns you about the bug you are about to ship, the assembler turns that into object code, and the linker resolves the symbols across files and libraries. The compiler is focal because undefined behaviour, pointer arithmetic, and the difference between a warning and an error are all decided there.

## How to use it

1. Look at the diagram for sixty seconds and say the shape out loud before you read anything.
2. Read the course chapters, then come back and point at the part each chapter just explained.
3. In the last week, cover the labels with a sheet of paper and redraw the shape from memory. If you cannot, that is the chapter to reread.

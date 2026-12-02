---
id: visual-notes
slug: /computer-architecture/visual-notes
title: "Visual Notes - Computer Architecture"
sidebar_label: "Visual Notes"
sidebar_position: 0
description: "Visual notes - Computer Architecture. One diagram, the full picture: glance at it before the first chapter and again before the exam or interview."
---

# Visual Notes - Computer Architecture

> One diagram, the whole course. Read it before chapter one, then again the week before the paper or interview.

![Memory hierarchy from registers through cache and RAM to SSD and network](/img/visual/computer-architecture-memory-hierarchy.svg)

## What the diagram shows

Computer architecture is one trade-off repeated five times: the closer a level is to the CPU, the faster and smaller it is. Registers hold what the next instruction needs, cache holds what the next thousand instructions need, main memory holds the program, and SSD and network hold everything that must survive a reboot. Main memory is focal because virtual memory, page tables, and the cache miss that costs you a hundred cycles are all measured against it, and that is what the numericals ask.

## How to use it

1. Look at the diagram for sixty seconds and say the shape out loud before you read anything.
2. Read the course chapters, then come back and point at the part each chapter just explained.
3. In the last week, cover the labels with a sheet of paper and redraw the shape from memory. If you cannot, that is the chapter to reread.

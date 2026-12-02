---
id: visual-notes
slug: /database-management-systems/visual-notes
title: "Visual Notes - Database Management Systems"
sidebar_label: "Visual Notes"
sidebar_position: 0
description: "Visual notes - Database Management Systems. One diagram, the full picture: glance at it before the first chapter and again before the exam or interview."
---

# Visual Notes - Database Management Systems

> One diagram, the whole course. Read it before chapter one, then again the week before the paper or interview.

![A query path from SQL text through parser, optimizer, executor, buffer pool to disk](/img/visual/database-management-systems-query-path.svg)

## What the diagram shows

The same SQL can take a millisecond or a minute, and nothing about the text changed. The parser turns the text into a tree, the optimizer picks one plan out of many using statistics, the executor runs that plan, the buffer pool decides how much of it happens in RAM, and the disk pays for everything that does not fit. The optimizer is focal because indexing, joins, and the difference between a scan and a seek are all decisions it makes before a single row is read.

## How to use it

1. Look at the diagram for sixty seconds and say the shape out loud before you read anything.
2. Read the course chapters, then come back and point at the part each chapter just explained.
3. In the last week, cover the labels with a sheet of paper and redraw the shape from memory. If you cannot, that is the chapter to reread.

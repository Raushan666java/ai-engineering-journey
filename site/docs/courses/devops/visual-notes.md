---
id: visual-notes
slug: /devops/visual-notes
title: "Visual Notes - DevOps"
sidebar_label: "Visual Notes"
sidebar_position: 0
description: "Visual notes - DevOps. One diagram, the full picture: glance at it before the first chapter and again before the exam or interview."
---

# Visual Notes - DevOps

> One diagram, the whole course. Read it before chapter one, then again the week before the paper or interview.

![Six delivery steps from commit through build, test, package, deploy and monitor](/img/visual/devops-delivery-loop.svg)

## What the diagram shows

DevOps is six steps that must be boring. A commit should be small enough to revert, a build should produce the same artefact every time, tests should fail before users do, a package should be tagged by digest rather than by "latest", a deploy should be reversible within a minute, and monitoring should tell you before a customer does. Deploy is focal because it is the only step where a mistake reaches a user, which is why blue-green, canaries, and rollbacks exist.

## How to use it

1. Look at the diagram for sixty seconds and say the shape out loud before you read anything.
2. Read the course chapters, then come back and point at the part each chapter just explained.
3. In the last week, cover the labels with a sheet of paper and redraw the shape from memory. If you cannot, that is the chapter to reread.

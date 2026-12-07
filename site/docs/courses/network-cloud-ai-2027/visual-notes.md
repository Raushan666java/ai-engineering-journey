---
id: visual-notes
slug: /network-cloud-ai-2027/visual-notes
title: "Visual Notes - Network, Cloud and AI Infrastructure 2027"
sidebar_label: "Visual Notes"
sidebar_position: 0
description: "Visual notes - Network, Cloud and AI Infrastructure 2027. One diagram, the full picture: glance at it before the first chapter and again before the exam or interview."
---

# Visual Notes - Network, Cloud and AI Infrastructure 2027

> One diagram, the whole course. Read it before chapter one, then again the week before the paper or interview.

![Gantt chart of six phases across twenty-four weeks](/img/visual/network-cloud-ai-2027-phases.svg)

## What the diagram shows

Six phases of four weeks each, and the order is the whole plan. Linux and networking come first because every later tool assumes them; CCNA comes second because it is the vocabulary the rest of the plan is written in; Linux operations and Python come third so you can automate what you just learned; AWS and Docker come fourth because that is where the infrastructure actually lives; CI/CD, Terraform and Kubernetes come fifth because that is what a job interview calls "production"; AI infrastructure and the portfolio come last because they are the differentiator, not the foundation.

## How to use it

1. Look at the diagram for sixty seconds and say the shape out loud before you read anything.
2. Read the course chapters, then come back and point at the part each chapter just explained.
3. In the last week, cover the labels with a sheet of paper and redraw the shape from memory. If you cannot, that is the chapter to reread.


## Course practice checkpoint

An inference service works internally but clients cannot connect after a release. Trace the request path and decide what to check first.

**Answer check.** Check name resolution, the load-balancer health state, network policy, and the service logs in order. Use evidence from each hop to narrow the fault.

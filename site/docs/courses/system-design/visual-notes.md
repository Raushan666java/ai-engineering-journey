---
id: visual-notes
slug: /system-design/visual-notes
title: "Visual Notes - System Design"
sidebar_label: "Visual Notes"
sidebar_position: 0
description: "Visual notes - System Design. One diagram, the full picture: glance at it before the first chapter and again before the exam or interview."
---

# Visual Notes - System Design

> One diagram, the whole course. Read it before chapter one, then again the week before the paper or interview.

![A request path from client through CDN, load balancer and API to cache and database](/img/visual/system-design-request-path.svg)

## What the diagram shows

Every system design answer is this diagram with different numbers. The client asks for bytes, the CDN answers most of them without touching your servers, the load balancer picks a healthy instance, the API service holds no state so it can be copied, the cache answers the repeated question, and the database is the only place that must be right. Interviewers grade you on knowing which box fails first and what the system does when it does.

## How to use it

1. Look at the diagram for sixty seconds and say the shape out loud before you read anything.
2. Read the course chapters, then come back and point at the part each chapter just explained.
3. In the last week, cover the labels with a sheet of paper and redraw the shape from memory. If you cannot, that is the chapter to reread.

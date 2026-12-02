---
id: visual-notes
slug: /computer-networks/visual-notes
title: "Visual Notes - Computer Networks"
sidebar_label: "Visual Notes"
sidebar_position: 0
description: "Visual notes - Computer Networks. One diagram, the full picture: glance at it before the first chapter and again before the exam or interview."
---

# Visual Notes - Computer Networks

> One diagram, the whole course. Read it before chapter one, then again the week before the paper or interview.

![Layer stack of application, transport, network, data link and physical layers](/img/visual/computer-networks-layers.svg)

## What the diagram shows

The five layers are a contract, not a diagram to memorise. Each layer adds exactly one header, hands the packet down, and trusts the layer below to deliver it. Application names the service, transport guarantees delivery and orders it, network finds a path between machines, data link moves a frame across one hop, and physical moves bits across one wire. Transport is focal because TCP versus UDP, ports, and congestion control are the questions that separate a candidate who read the chapter from one who understood it.

## How to use it

1. Look at the diagram for sixty seconds and say the shape out loud before you read anything.
2. Read the course chapters, then come back and point at the part each chapter just explained.
3. In the last week, cover the labels with a sheet of paper and redraw the shape from memory. If you cannot, that is the chapter to reread.

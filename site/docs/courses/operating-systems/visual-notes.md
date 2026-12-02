---
id: visual-notes
slug: /operating-systems/visual-notes
title: "Visual Notes - Operating Systems"
sidebar_label: "Visual Notes"
sidebar_position: 0
description: "Visual notes - Operating Systems. One diagram, the full picture: glance at it before the first chapter and again before the exam or interview."
---

# Visual Notes - Operating Systems

> One diagram, the whole course. Read it before chapter one, then again the week before the paper or interview.

![Layer stack from applications through the system call interface and kernel to hardware](/img/visual/operating-systems-kernel.svg)

## What the diagram shows

Every operating systems question is asked at one of four layers. Applications are what the user runs; the system call interface is the only legal way to ask the kernel for anything; the kernel owns the CPU, the memory, the files and the devices; and the hardware is what everything eventually becomes. The kernel is focal because scheduling, virtual memory, synchronisation, deadlock and file systems are all the same story told at that layer, and interviews almost never leave it.

## How to use it

1. Look at the diagram for sixty seconds and say the shape out loud before you read anything.
2. Read the course chapters, then come back and point at the part each chapter just explained.
3. In the last week, cover the labels with a sheet of paper and redraw the shape from memory. If you cannot, that is the chapter to reread.

---
id: visual-notes
slug: /big-data/visual-notes
title: "Visual Notes - Big Data"
sidebar_label: "Visual Notes"
sidebar_position: 0
description: "Visual notes - Big Data. One diagram, the full picture: glance at it before the first chapter and again before the exam or interview."
---

# Visual Notes - Big Data

> One diagram, the whole course. Read it before chapter one, then again the week before the paper or interview.

![Five stages from raw data through HDFS, MapReduce and Spark to MLlib](/img/visual/big-data-pipeline.svg)

## What the diagram shows

Big data is one pipeline with a storage problem and a compute problem. Sources are too large for one machine, HDFS solves that by splitting files into blocks and replicating them, MapReduce solves the compute by moving code to the data, and Spark replaces the disk-heavy shuffle with an in-memory DAG. MLlib is the same compute pointed at model training. Spark is focal because it is what a job interview means by big data today, and because "why is Spark faster than MapReduce" is the question that reveals whether you understand the shuffle.

## How to use it

1. Look at the diagram for sixty seconds and say the shape out loud before you read anything.
2. Read the course chapters, then come back and point at the part each chapter just explained.
3. In the last week, cover the labels with a sheet of paper and redraw the shape from memory. If you cannot, that is the chapter to reread.

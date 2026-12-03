---
id: visual-notes
slug: /laravel/visual-notes
title: "Visual Notes - Laravel"
sidebar_label: "Visual Notes"
sidebar_position: 0
description: "Visual notes - Laravel. One diagram, the full picture: glance at it before the first chapter and again before the exam or interview."
---

# Visual Notes - Laravel

> One diagram, the whole course. Read it before chapter one, then again the week before the paper or interview.

![Six stages of a Laravel request: request, router, middleware, controller, Eloquent, response](/img/visual/laravel-request-lifecycle.svg)

## What the diagram shows

Laravel is a request pipeline, and every framework question is a question about one stage. The router picks the handler, middleware decides whether the request is allowed to continue, the controller validates and decides, Eloquent loads the data, and the response renders it. Eloquent is focal because the N+1 query, lazy versus eager loading, and the cost of a relationship are the mistakes that reach production, and they are all made in that one box.

## How to use it

1. Look at the diagram for sixty seconds and say the shape out loud before you read anything.
2. Read the course chapters, then come back and point at the part each chapter just explained.
3. In the last week, cover the labels with a sheet of paper and redraw the shape from memory. If you cannot, that is the chapter to reread.

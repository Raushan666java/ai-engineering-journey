---
id: visual-notes
slug: /ai-engineering-placement/00-core-computer-science/visual-notes
title: "Visual Notes — Core Computer Science"
sidebar_label: "Visual Notes"
sidebar_position: 9
description: "A six-layer map of the computer science foundations behind an AI service, with chapter links and a latency debugging exercise."
---

# Visual Notes — Core Computer Science

Use this map to connect a symptom in an AI service to the part of the system you would investigate.

![Six layers from computer architecture at the base to security at the top, with operating systems highlighted](/img/visual/00-foundation-stack.svg)

## What the diagram shows

Read the diagram from the hardware up to the application and its security controls.

| Layer | Chapter | Question to ask |
| --- | --- | --- |
| 1 | [Computer architecture](04-computer-architecture.md) | Is inference limited by compute or memory bandwidth? |
| 2 | [Operating systems](02-operating-systems.md) | Is the worker waiting for I/O or being throttled? |
| 3 | [Computer networks](01-computer-networks.md) | How much time does the request spend connecting to another service? |
| 4 | [Database internals](03-database-internals.md) | Does the query use an index or scan a large table? |
| 5 | [OOP and design patterns](05-oop-design-patterns.md) | Where can you replace the model provider without changing the request handler? |
| 6 | [Security case studies](06-ethical-hacking.md) | Which services can access the request data and how is access audited? |

## Practice with a slow request

A retrieval endpoint slows from 200 ms to 900 ms at the 95th percentile during peak traffic. Compare traces from the two periods and break the request into queue wait, retrieval time, network time, and inference time. If the retrieval span grows, inspect the query plan and database wait metrics before changing an index. If inference grows, compare worker utilization, token counts, and model queue times.

## Quick revision

- **Big-O** — the cost of an operation as input grows: `O(1)`, `O(log n)`, `O(n)`, `O(n log n)`, `O(n²)`.
- **Memory hierarchy** — registers, caches, RAM, and storage differ in capacity and latency. Benchmark the workload on the hardware you deploy.
- **Key protocols** — TCP (reliable, ordered), UDP (fast, lossy), HTTP/1.1 vs HTTP/2 vs HTTP/3.
- **Containers** — cgroups for resource limits, namespaces for isolation. Docker = easier to ship, not a VM.

[Return to the module outline](index.md).

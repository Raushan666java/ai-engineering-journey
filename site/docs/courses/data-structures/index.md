---
id: index
slug: /data-structures
title: "Data Structures — Complete Course"
description: "A rigorous treatment of data structures: the fundamental building blocks of efficient computation. This course covers the design, analysis, and"
---

# Data Structures — Complete Course

## Course Description

A rigorous treatment of data structures: the fundamental building blocks of efficient computation. This course covers the design, analysis, and implementation of classical data structures, their asymptotic complexity, and their application to real-world problems. Students will develop both conceptual understanding and practical coding ability through extensive C++ implementations.

## Prerequisites

- Proficiency in C++ (pointers, dynamic memory, templates, recursion)
- Discrete mathematics (sets, relations, graphs, logic)
- Basic calculus (for asymptotic analysis)

## Learning Outcomes

Upon completion, students will be able to:

1. Analyze the time and space complexity of algorithms using Big-O, Omega, and Theta notation.
2. Implement fundamental data structures from scratch in C++.
3. Select the appropriate data structure for a given problem based on operational trade-offs.
4. Apply data structures to design efficient solutions to complex problems.
5. Understand the internal mechanics of hash tables, balanced trees, heaps, and graphs.

## Textbook

### Chapter List

| # | Chapter | Key Topics |
|---|---------|------------|
| 1 | [Complexity Analysis](01-complexity.md) | Big-O, Omega, Theta, best/average/worst case |
| 2 | [Arrays](02-arrays.md) | Static/dynamic arrays, 2D, two-pointer technique |
| 3 | [Singly Linked List](03-singly-linked-list.md) | Node, insertion, deletion, reversal |
| 4 | [Doubly Linked List](04-doubly-linked-list.md) | Doubly linked, circular linked, comparison |
| 5 | [Stacks](05-stacks.md) | Array/list stack, expression evaluation, parenthesis matching |
| 6 | [Queues](06-queues.md) | Circular queue, priority queue, deque |
| 7 | [Hash Tables](07-hash-tables.md) | Hash functions, chaining, open addressing, rehashing |
| 8 | [Binary Trees](08-binary-trees.md) | Traversals, properties, threaded binary tree |
| 9 | [Binary Search Trees](09-bst.md) | Search, insert, delete, successor/predecessor |
| 10 | [Heaps](10-heaps.md) | Min-heap, max-heap, heapify, heap sort |
| 11 | [Graphs](11-graphs.md) | Adjacency matrix/list, directed/undirected, weighted |
| 12 | [Graph Traversals](12-graph-traversals.md) | BFS, DFS, topological sort, cycle detection |
| 13 | [AVL Trees](13-avl.md) | Balance factor, rotations, balanced insertion |
| 14 | [Red-Black Trees](14-red-black.md) | RB properties, rotations, comparison with AVL |
| 15 | [B-Trees](15-b-trees.md) | B-tree, B+ tree, database indexing |
| 16 | [Trie](16-trie.md) | Prefix tree, autocomplete, word break |
| 17 | [Segment Tree & Fenwick Tree](17-segment-tree.md) | Range queries, lazy propagation, BIT |
| 18 | [Union-Find](18-union-find.md) | DSU, path compression, union by rank, Kruskal |

## Grading Scheme

| Component | Weight |
|-----------|--------|
| Programming assignments | 40% |
| Midterm examination | 25% |
| Final examination | 30% |
| In-class quizzes | 5% |

## Recommended References

- Cormen, Leiserson, Rivest, Stein. *Introduction to Algorithms*, 4th ed. MIT Press.
- Sedgewick, Wayne. *Algorithms*, 4th ed. Addison-Wesley.
- Weiss. *Data Structures and Algorithm Analysis in C++*, 4th ed. Pearson.


## Course practice checkpoint

Starting with an empty queue, enqueue A, enqueue B, dequeue, and enqueue C. State the removed item and final order.

**Answer check.** A is removed. From front to back the queue contains B, C.

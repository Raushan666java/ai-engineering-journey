---
id: visual-notes
slug: /information-security/visual-notes
title: "Visual Notes - Information Security"
sidebar_label: "Visual Notes"
sidebar_position: 0
description: "Visual notes - Information Security. One diagram, the full picture: glance at it before the first chapter and again before the exam or interview."
---

# Visual Notes - Information Security

> One diagram, the whole course. Read it before chapter one, then again the week before the paper or interview.

![Five stages of a protected message: plaintext, encryption, ciphertext, channel, decryption](/img/visual/information-security-crypto-path.svg)

## What the diagram shows

Every security control in the course is a variation on this one path. Plaintext goes into a cipher with a key, the output is indistinguishable from random, the channel is assumed hostile, and the receiver reverses the operation with the same key or its pair. Symmetric and asymmetric ciphers differ only in which keys exist, hashing drops the reverse step, and PKI is the problem of trusting the key you were given. Encryption is focal because confidentiality, integrity, signatures, and banking security are all arguments about that one box.

## How to use it

1. Look at the diagram for sixty seconds and say the shape out loud before you read anything.
2. Read the course chapters, then come back and point at the part each chapter just explained.
3. In the last week, cover the labels with a sheet of paper and redraw the shape from memory. If you cannot, that is the chapter to reread.

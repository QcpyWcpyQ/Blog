---
title: "Week 7"
published: 2026-11-30
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

## Countability

These four problems follow the binary-string workshop on page 57 of the course notes.

- **Problem 1**
  Prove that the union of a finite set $F$ and a countable set $C$ is countable.

  - **Solution 1.1**
    Take an injection $i:C\to\mathbb N$ and list the elements of $F\setminus C$ as $x_0,\ldots,x_{r-1}$. Map $x_j$ to $j$ and each $c\in C$ to $r+i(c)$. The ranges are disjoint and the map is injective.

---

- **Problem 2**
  A natural-number sequence $(s_n)_{n\geq0}$ is eventually constant if $s_n=s$ for all $n\geq n_0$ for some $n_0$ and $s$. Show that all such sequences form a countable set.

  - **Solution 2.1**
    Take the least such $n_0$ and encode the sequence by the finite tuple $(s_0,\ldots,s_{n_0})$. Its last entry repeats forever, so decoding is unique. Finite tuples of natural numbers form a countable set.

---

- **Problem 3**
  A sequence is eventually periodic if there are $n_0\geq0$ and $p\geq1$ with $s_{n+p}=s_n$ for all $n\geq n_0$. Prove that the set of all such natural-number sequences is countable.

  - **Solution 3.1**
    Use the least possible starting index, then the least period at that index. Record $(n_0,p,s_0,\ldots,s_{n_0+p-1})$. The prefix and the repeating block determine the sequence uniquely. This injects the set into the countable set of finite tuples.

---

- **Problem 4**
  A sequence of natural numbers is an arithmetic progression if $s_{n+1}=s_n+d$ for every $n$ and some $d\in\mathbb N$. Prove that all such progressions form a countable set.

  - **Solution 4.1**
    The pair $(s_0,d)$ determines every term by $s_n=s_0+nd$. Distinct progressions give distinct pairs, and $\mathbb N^2$ is countable by diagonal enumeration.

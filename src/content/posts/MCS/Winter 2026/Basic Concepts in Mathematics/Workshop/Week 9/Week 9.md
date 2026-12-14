---
title: "Week 9"
published: 2026-12-14
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

Throughout, $\mathbb N=\{0,1,2,\ldots\}$. For Exercise 1(a), [Lecture 0x07, Example 4.4](../../../lecture/0x07_cardinality-and-countability/cardinality-and-countability/#example-44) numbers the integers starting at $1$, so $n\mapsto h^{-1}(n+1)$ gives the required bijection. [Example 5.2](../../../lecture/0x07_cardinality-and-countability/cardinality-and-countability/#example-52) proves the countability of $\mathbb Q$ for Exercise 2(a).

- **Exercise 1 (Explicit bijections)**
  (b) Give a bijection $\mathbb N\to\mathbb N\times\{1,2,3\}$.

  (c) Remove all integers from $\mathbb R$ by a bijection.

  (d) Construct a bijection from a circle onto the circle with one prescribed point removed.

  - **Solution 1.1**
    Division by three gives $n=3q+r$ uniquely with $0\le r<3$. Send it to $(q,r+1)$. The inverse is $(q,j)\mapsto3q+j-1$.

  - **Solution 1.2**
    For each $k\in\mathbb Z$ take $x_{k,0}=k$ and $x_{k,n}=k+1/(n+1)$ for $n\ge1$. These sequences are disjoint since each stays in $[k,k+1)$. Send each $x_{k,n}$ to $x_{k,n+1}$ and fix all other points. Each integer is skipped and each other point has exactly one preimage.

  - **Solution 1.3**
    Identify the circle with the unit circle and the specified point with $z_0=1$. Take $z_n=e^{i/n}$ for $n\ge1$. Send $z_n$ to $z_{n+1}$ for $n\ge0$ and fix the complement. The inverse moves each listed point with index at least one back by one place.

---

- **Exercise 2 (Countable sets)**
  Prove countable infinitude for (b) points with rational coordinates in the plane, (c) finite words in a finite nonempty alphabet, including the empty word, and (d) polynomials with integer coefficients, including zero.

  - **Solution 2.1**
    Enumerate $\mathbb Q$ once and index the two coordinates by a pair of natural numbers. Diagonal enumeration of $\mathbb N^2$ lists every pair. Already the points $(n,0)$ give an infinite subset.

  - **Solution 2.2**
    Order words by length, then lexicographically within each length. For an alphabet of size $k$ there are $k^n$ words of length $n$, starting with one empty word. Repeating one letter gives a word of every length.

  - **Solution 2.3**
    For a fixed degree bound $d$ the coefficient tuples form $\mathbb Z^{d+1}$, a countable set. Taking the countable union over $d$ includes zero and all finite degrees. The integer constants show infinitude.

---

- **Exercise 3 (Algebraic and transcendental numbers)**
  A real number is algebraic if some nonzero polynomial with integer coefficients vanishes there. Prove that the algebraic reals are countable and that the transcendental reals are uncountable.

  - **Solution 3.1**
    Each nonzero polynomial has finitely many real roots. Exercise 2 gives countably many polynomials, hence a countable union of finite root sets. Every integer $m$ is a root of $x-m$, so this union is infinite. If its complement were countable as well, their union $\mathbb R$ would be countable.

---

- **Exercise 4 (Disjoint open intervals)**
  Let $(I_\alpha)_{\alpha\in J}$ be pairwise disjoint nonempty open intervals of $\mathbb R$. Prove $J$ is countable.

  - **Solution 4.1**
    Fix an enumeration $(q_n)$ of $\mathbb Q$. Density makes $n(\alpha)=\min\{n:q_n\in I_\alpha\}$ well-defined. If two indices had the same minimum, both intervals would contain the corresponding rational. Disjointness makes the assignment injective.

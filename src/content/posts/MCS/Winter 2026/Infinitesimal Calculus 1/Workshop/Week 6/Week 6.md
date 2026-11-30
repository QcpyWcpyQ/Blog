---
title: "Week 6"
published: 2026-11-30
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

- **Problem 1**
  Determine the interior, boundary, and closure of each set in $\mathbb R$.

  (a) $A=\{(-1)^n+2/n:n\in\mathbb N,\ n\geqslant1\}$.

  (b) $B=\{x\in\mathbb Q:0<x<1\}$.

  - **Solution 1.1**
    The even terms $1+1/k$ tend to $1$, and the odd terms $-1+2/(2k-1)$ tend to $-1$. These are the only possible accumulation points, since outside any neighbourhoods of the two limits only finitely many terms remain. The set $A$ is countable, so it contains no open interval. Thus
    $$
    A^\circ=\varnothing,\qquad \partial A=\overline A=A\cup\{-1,1\}=A\cup\{-1\}.
    $$
    Here $1$ already belongs to $A$ at $n=1$.

  - **Solution 1.2**
    Every neighbourhood of each point of $[0,1]$ contains a rational number in $(0,1)$ and an irrational number. Outside $[0,1]$ there is a neighbourhood disjoint from $B$. Therefore
    $$
    B^\circ=\varnothing,\qquad \partial B=\overline B=[0,1].
    $$

---

- **Problem 2**
  Prove the following limits using the $\varepsilon$-$\delta$ definition.

  (a) $\displaystyle\lim_{x\to5}(3x+4)=19$.

  (b) $\displaystyle\lim_{x\to-2}x^3=-8$.

  (c) $\displaystyle\lim_{x\to2}(x^2+x-1)=5$.

  - **Solution 2.1**
    Given $\varepsilon>0$, take $\delta=\varepsilon/3$. Then $0<|x-5|<\delta$ implies $|3x+4-19|=3|x-5|<\varepsilon$.

  - **Solution 2.2**
    Take $\delta=\min\{1,\varepsilon/19\}$. If $0<|x+2|<\delta$, then $|x|<3$ and
    $$
    |x^3+8|=|x+2||x^2-2x+4|<(9+6+4)|x+2|<\varepsilon.
    $$

  - **Solution 2.3**
    Take $\delta=\min\{1,\varepsilon/6\}$. If $0<|x-2|<\delta$, then $1<x<3$, so
    $$
    |(x^2+x-1)-5|=|x-2||x+3|<6|x-2|<\varepsilon.
    $$

---

- **Problem 3**
  Compute each limit. You may use the algebra of limits.

  (a) $\displaystyle\lim_{x\to9}\frac{9-x}{3-\sqrt x}$.

  (b) $\displaystyle\lim_{x\to1}\left(\frac1{x^3-x}-\frac1{x-1}\right)$.

  - **Solution 3.1**
    For $x\ne9$ near $9$, factor $9-x=(3-\sqrt x)(3+\sqrt x)$. The quotient is $3+\sqrt x$, whose limit is $6$.

  - **Solution 3.2**
    Near $1$, for $x\ne1$,
    $$
    \frac1{x^3-x}-\frac1{x-1}=\frac{1-x(x+1)}{x(x+1)}\cdot\frac1{x-1}.
    $$
    The first factor tends to $-1/2$. Thus the left limit is $+\infty$ and the right limit is $-\infty$. The two-sided limit does not exist.

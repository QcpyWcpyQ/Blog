---
title: "Week 5"
published: 2026-11-30
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

- **Problem 1**
  Determine the interior, boundary, and closure of each set in $\mathbb R$.

  (a) $A=(0,3]\cup\{4\}$.

  (b) $B=\mathbb I\cap[0,1]$, where $\mathbb I$ denotes the irrational numbers.

  - **Solution 1.1**
    Every point of $(0,3)$ has a neighbourhood in $A$. Every neighbourhood of $0$, $3$, or $4$ meets both $A$ and its complement. Every other point lies outside the closure. Thus
    $$
    A^\circ=(0,3),\qquad \partial A=\{0,3,4\},\qquad \overline A=[0,3]\cup\{4\}.
    $$

  - **Solution 1.2**
    Every neighbourhood of a point of $[0,1]$ contains both rational and irrational numbers in $(0,1)$. Points outside $[0,1]$ have a neighbourhood disjoint from $B$. Hence
    $$
    B^\circ=\varnothing,\qquad \partial B=\overline B=[0,1].
    $$

---

- **Problem 2**
  Prove the following limits using the $\varepsilon$-$\delta$ definition.

  (a) $\displaystyle\lim_{x\to-5}\sqrt{1-3x}=4$.

  (b) $\displaystyle\lim_{x\to2}\frac1{x^2}=\frac14$.

  (c) $\displaystyle\lim_{x\to3}(5x^2-10)=35$.

  - **Solution 2.1**
    Given $\varepsilon>0$, choose $\delta=\min\{1,4\varepsilon/3\}$. If $0<|x+5|<\delta$, then $x<-4$ and
    $$
    \left|\sqrt{1-3x}-4\right|=\frac{3|x+5|}{\sqrt{1-3x}+4}\leqslant\frac34|x+5|<\varepsilon.
    $$

  - **Solution 2.2**
    Given $\varepsilon>0$, choose $\delta=\min\{1,4\varepsilon/5\}$. If $0<|x-2|<\delta$, then $1<x<3$, so
    $$
    \left|\frac1{x^2}-\frac14\right|=\frac{|x-2||x+2|}{4x^2}<\frac54|x-2|<\varepsilon.
    $$

  - **Solution 2.3**
    Given $\varepsilon>0$, choose $\delta=\min\{1,\varepsilon/35\}$. If $0<|x-3|<\delta$, then $2<x<4$, so
    $$
    |5x^2-10-35|=5|x-3||x+3|<35|x-3|<\varepsilon.
    $$

---

- **Problem 3**
  Compute each limit. You may use the algebra of limits.

  (a) $\displaystyle\lim_{x\to22}\frac{x^4-16}{x^2-5x+6}$.

  (b) $\displaystyle\lim_{x\to-3}\left(\frac{x^2}{x^2-9}+\frac{6-x^2}{x^2+4x+3}\right)$.

  - **Solution 3.1**
    Factor the numerator as $(x-2)(x+2)(x^2+4)$ and the denominator as $(x-2)(x-3)$. At the printed limit point $22$, this gives
    $$
    \lim_{x\to22}\frac{(x+2)(x^2+4)}{x-3}=\frac{24\cdot488}{19}=\frac{11712}{19}.
    $$

  - **Solution 3.2**
    Near $-3$, for $x\ne-3$, the common denominator gives
    $$
    \frac{x^2(x+1)+(6-x^2)(x-3)}{(x+3)(x-3)(x+1)}=\frac{(x+3)(4x-6)}{(x+3)(x-3)(x+1)}.
    $$
    Cancel $x+3$ and substitute $x=-3$ to obtain $-18/12=-3/2$.

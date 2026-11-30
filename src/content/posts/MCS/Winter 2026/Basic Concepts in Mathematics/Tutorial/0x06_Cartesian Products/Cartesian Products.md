---
title: "Cartesian Products"
published: 2026-11-23
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

- **Problem 1**
  Let $f\colon X\to Y$ be a function, and let $B\subset Y$. Compute
  $$
  \pi_X(\Gamma_f\cap(X\times B)).
  $$

  - **Solution 1.1**
    A point $(x,f(x))$ of the graph lies in $X\times B$ exactly when $f(x)\in B$. Projecting onto the first coordinate gives
    $$
    \pi_X(\Gamma_f\cap(X\times B))
    =\{x\in X:f(x)\in B\}
    =f^{-1}(B).
    $$

---

- **Problem 2**
  Let $f\colon X\to Y$ be a function, and let $A\subset X$. Compute
  $$
  \pi_Y(\Gamma_f\cap(A\times Y)).
  $$

  - **Solution 2.1**
    The intersection consists of the points $(x,f(x))$ with $x\in A$. Projecting onto the second coordinate gives
    $$
    \pi_Y(\Gamma_f\cap(A\times Y))
    =\{f(x):x\in A\}
    =f(A).
    $$

---

- **Problem 3**
  Let $A$ and $B$ be finite sets. Show that
  $$
  \left(2^A\right)^B\neq2^{\left(A^B\right)}.
  $$

  - **Solution 3.1**
    Since $2^{(A^B)}$ is the power set of $A^B$, it contains $\varnothing$. If $B\ne\varnothing$, every function from $B$ to $2^A$ has a nonempty graph. Thus $\varnothing\notin(2^A)^B$, which distinguishes the two sets.

    If $B=\varnothing$, the empty function is the unique function from $B$ to either $A$ or $2^A$. Hence
    $$
    (2^A)^B=\{\varnothing\},\qquad
    2^{(A^B)}=\mathcal P(\{\varnothing\})
    =\{\varnothing,\{\varnothing\}\}.
    $$
    The two sets are therefore distinct in this case as well.

---

- **Problem 4**
  For functions $f:A\to B$ and $g:B\to C$, express the graph of $g\circ f$ using the graphs of $f$ and $g$.

  - **Solution 4.1**
    In $A\times B\times C$ take the intersection $(\Gamma_f\times C)\cap(A\times\Gamma_g)$, identifying nested tuples with triples. Its elements satisfy $b=f(a)$ and $c=g(b)$. Project onto the first and third coordinates:
    $$
    \Gamma_{g\circ f}=\pi_{A,C}\big((\Gamma_f\times C)\cap(A\times\Gamma_g)\big).
    $$

---

- **Problem 5 (Projections and countable intersections)**
  For $\pi_A:A\times B\to A$ and a family $(E_i)_{i\in I}$ of subsets of $A\times B$, show that projection preserves unions and gives an inclusion for intersections. Can that inclusion be strict? Find a decreasing sequence in $\mathbb R^2$ with empty intersection and with the intersection of its horizontal projections equal to $\mathbb R$.

  - **Solution 5.1**
    A point $a$ lies in $\pi_A(\bigcup_i E_i)$ exactly when some $b$ and some $i$ satisfy $(a,b)\in E_i$. Interchanging the two existential quantifiers gives $\pi_A(\bigcup_i E_i)=\bigcup_i\pi_A(E_i)$.

    If $(a,b)$ belongs to every $E_i$, the same $b$ witnesses $a\in\pi_A(E_i)$ for each $i$. Hence
    $$
    \pi_A\left(\bigcap_i E_i\right)\subseteq\bigcap_i\pi_A(E_i).
    $$
    In the reverse direction, different sets can require different witnesses. Take $E_n=\mathbb R\times[n,\infty)$ for $n\ge1$. These sets decrease and every projection is $\mathbb R$. No real second coordinate is at least every positive integer, so their intersection is empty.

    The course notes connect this distinction to a claim of Lebesgue and to Suslin's 1916 discovery, which led to work by Suslin and Luzin on analytic sets.

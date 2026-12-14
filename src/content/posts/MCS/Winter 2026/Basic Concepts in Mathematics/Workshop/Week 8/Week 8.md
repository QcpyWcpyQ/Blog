---
title: "Week 8"
published: 2026-12-14
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

The first four exercises on cube vertices, lattice paths and binary digits appear in [Week 7, Binary strings and lattice paths](../../../workshop/week-7/week-7/#binary-strings-and-lattice-paths). We keep the worksheet numbering and use $\mathbb N=\{0,1,2,\ldots\}$.

- **Exercise 5**
  Let $E$ be a set of $n\ge1$ elements.

  (a) Construct a bijection between the even-sized and odd-sized subsets of $E$.

  (b) Count the even-sized subsets.

  (c) Count the binary strings of length $n$ containing an even number of ones.

  - **Solution 5.1**
    Fix $a\in E$ and toggle its membership by $T(S)=S\mathbin{\triangle}\{a\}$. This changes the size by one in either direction. Since $T(T(S))=S$, its restrictions to the two parity classes are inverse bijections.

  - **Solution 5.2**
    The two classes partition the $2^n$ subsets into equal halves. Each contains $2^{n-1}$ members.

  - **Solution 5.3**
    Record the positions of the ones. This gives a bijection with the even-sized subsets of $\{1,\ldots,n\}$, hence $2^{n-1}$ strings.

---

- **Exercise 6**
  Let $\mathcal F$ be the family of all finite subsets of $\mathbb N$.

  (a) Show that $b(S)=\sum_{j\in S}2^j$ is a bijection $\mathcal F\to\mathbb N$, with $b(\varnothing)=0$. Describe the inverse.

  (b) Explain how $\mathcal F$ can be countably infinite while $\mathcal P(\mathbb N)$ is uncountable.

  - **Solution 6.1**
    Each summand sets a distinct binary digit. Recover the positions by
    $$
    b^{-1}(m)=\{j\in\mathbb N:\lfloor m/2^j\rfloor\text{ is odd}\}.
    $$
    This set is finite because $2^j>m$ eventually. Uniqueness of the finite binary expansion gives both inverse identities. For instance $13=1+4+8$ decodes to $\{0,2,3\}$.

  - **Solution 6.2**
    The bijection proves countable infinitude. Its codes have only finitely many ones. The full power set also includes the subsets requiring infinitely many ones, and Cantor's theorem makes the full family uncountable.

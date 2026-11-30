---
title: "Week 7"
published: 2026-11-30
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

- **Exercise 1**
  Let $A$ be the set of natural numbers in the indicated range that are divisible by at least one of $3,5,7,9$. Find $|A|$.

  (a) From $1$ to $30$, inclusive.

  (b) From $1$ to $100$, inclusive.

  - **Solution 1.1**
    Every multiple of $9$ is a multiple of $3$. For $3,5,7$, the pairwise least common multiples are $15,21,35$ and the triple least common multiple is $105$. Inclusion–exclusion gives
    $$
    |A|=10+6+4-2-1-0+0=17.
    $$

  - **Solution 1.2**
    For the second range the same divisors give
    $$
    |A|=33+20+14-6-4-2+0=55.
    $$

---

- **Exercise 2**
  Let $A,B,C,D$ be finite sets satisfying $A\cap B=C\cap D=\varnothing$. Express $|A\cup B\cup C\cup D|$ in terms of the four individual cardinalities and $|A\cap C|,|A\cap D|,|B\cap C|,|B\cap D|$.

  **Hint.** Draw an Euler–Venn diagram and assign a variable to the number of elements in each region. Use these variables to express the given cardinalities.

  - **Solution 2.1**
    In the diagram, $a,b,c,d$ count the elements belonging only to the corresponding set. Let $p,q,r,s$ count the elements in $A\cap C,A\cap D,B\cap C,B\cap D$, respectively.

    ![Two disjoint horizontal sets A and B cross two disjoint vertical sets C and D. The four intersections are labelled p, q, r, and s.](./four-sets.svg)

    Thus $|A|=a+p+q$, $|B|=b+r+s$, $|C|=c+p+r$, and $|D|=d+q+s$. Summing counts each of the four intersections twice, so
    $$
    |A\cup B\cup C\cup D|=|A|+|B|+|C|+|D|-|A\cap C|-|A\cap D|-|B\cap C|-|B\cap D|.
    $$

---

- **Exercise 3**
  Let $E$ and $F$ be sets with $A,C\subseteq E$ and $B,D\subseteq F$.

  (a) Prove that $(A\times B)\cap(C\times D)=(A\cap C)\times(B\cap D)$.

  (b) For finite $A,B,C,D$, express $|(A\times B)\cup(C\times D)|$ in terms of $|A|,|B|,|C|,|D|,|A\cap C|$, and $|B\cap D|$.

  - **Solution 3.1**
    An ordered pair $(x,y)$ belongs to both products exactly when $x\in A$, $y\in B$, $x\in C$, and $y\in D$. Regrouping the conditions gives $x\in A\cap C$ and $y\in B\cap D$. This proves the equality in both directions.

  - **Solution 3.2**
    By inclusion–exclusion for two finite sets, and by part (a),
    $$
    |(A\times B)\cup(C\times D)|=|A||B|+|C||D|-|A\cap C|\,|B\cap D|.
    $$

---

- **Exercise 4**
  Let $D=\{(x,y)\in\mathbb R^2:x^2+y^2\leqslant1\}$. Prove that there are no sets $X,Y\subseteq\mathbb R$ such that $D=X\times Y$.

  - **Solution 4.1**
    Suppose $D=X\times Y$. Since $(1,0)\in D$, we have $1\in X$. Since $(0,1)\in D$, we also have $1\in Y$. The product would then contain $(1,1)$, but $1^2+1^2=2>1$. This contradiction rules out such a product.

---

## Binary strings and lattice paths

These are the workshop problems in Section 2.4.2 of the course notes.

- **Problem 1**
  Give an explicit bijection, in both directions, between the vertices of the $n$-dimensional unit cube $\{0,1\}^n$ and the subsets of $\{1,\ldots,n\}$.

  - **Solution 1.1**
    Map $(b_1,\ldots,b_n)$ to $\{i:b_i=1\}$. Given $S\subseteq\{1,\ldots,n\}$, put $b_i=1$ exactly when $i\in S$. Both compositions preserve each coordinate or membership decision.

---

- **Problem 2**
  Show that binary strings of length $n$ with exactly $k$ ones correspond bijectively to lattice paths from $(0,0)$ to $(n-k,k)$ with steps $(1,0)$ and $(0,1)$.

  - **Solution 2.1**
    Read the string from left to right, taking a right step for $0$ and an up step for $1$. The $n-k$ zeros and $k$ ones give the required endpoint. Recording the step directions recovers the string uniquely.

---

- **Problem 3**
  For paths from $(0,0)$ to $(m,n)$ using only right and up steps, construct a bijection with the $m$-element subsets of a set of size $m+n$. Deduce the number of paths.

  - **Solution 3.1**
    Number the steps from $1$ to $m+n$ and record the positions of the $m$ right steps. Conversely, take a right step at each selected position and an up step elsewhere. Thus the number of paths is $\binom{m+n}{m}$.

---

- **Problem 4**
  Let $n=\sum_{j=0}^m\varepsilon_j2^j$, where each digit is $0$ or $1$ and $\varepsilon_0$ is least significant. Fix $k\geq0$ and put $q_k=\lfloor n/2^k\rfloor$. Prove that $\varepsilon_k\equiv q_k\pmod2$, taking missing leading digits as zero.

  - **Solution 4.1**
    The terms below position $k$ contribute a fraction in $[0,1)$ to $n/2^k$. Therefore $q_k=\sum_{j\geq k}\varepsilon_j2^{j-k}$. Every term with $j>k$ is even, leaving the digit $\varepsilon_k$ as the remainder modulo $2$.

---
title: "Cardinality and Countability"
published: 2026-12-14
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

We use $\mathbb N=\{0,1,2,\ldots\}$ and $2^A=\mathcal P(A)$. The problem numbers are those of the Lecture and Tutorial Handbook, Section 1.5. Exercises 1.73–1.74 are [Problems 2–3 of Explicit Bijections](../../../tutorial/0x07_explicit-bijections/explicit-bijections/#problem-2). Exercises 1.79–1.82 appear in [Workshop 7, Binary strings and lattice paths](../../../workshop/week-7/week-7/#binary-strings-and-lattice-paths).

The proofs use [Cantor's theorem](../../../lecture/0x07_cardinality-and-countability/cardinality-and-countability/#theorem-1-cantors-theorem) to compare a set with its power set and [Cantor–Bernstein](../../../lecture/0x08_cantor-schroeder-bernstein-theorem/cantor-schroeder-bernstein-theorem/#theorem-1-cantorschröderbernstein) to turn two injections into a cardinality equality.

- **Problem 1.70**
  Construct a bijection $(0,1)\to[0,1)$.

  - **Solution 1.70.1**
    Put $a_0=0$ and $a_n=1/(n+2)$ for $n\ge1$. Map $a_n$ to $a_{n-1}$ for $n\ge1$ and leave the remaining points fixed. Every point of the sequence in the target has the unique preimage $a_{n+1}$ when its index is $n$.

---

- **Problem 1.71**
  Construct a bijection $(0,1)\to[0,1]$.

  - **Solution 1.71.1**
    Use the preceding shift on $a_n$ and its reflection on $b_n=1-a_n$. The first sequence lies in $[0,1/3]$ and the second in $[2/3,1]$, so the rules never conflict. Send $b_n$ to $b_{n-1}$ for $n\ge1$ and keep points outside the two sequences fixed. The two shifts cover the missing endpoints exactly once.

---

- **Problem 1.72**
  Construct a bijection $\mathbb R\to\mathbb R\setminus\mathbb Q$.

  - **Solution 1.72.1**
    Every rational has a separate sequence $q,q+\sqrt2,q+2\sqrt2,\ldots$. Indeed $q+n\sqrt2=r+m\sqrt2$ implies $n=m$ by irrationality and then $q=r$. Define
    $$
    F(x)=\begin{cases}
    x+\sqrt2 & x=q+n\sqrt2,\ q\in\mathbb Q,\ n\in\mathbb N,\\
    x & \text{otherwise}.
    \end{cases}
    $$
    Each sequence loses exactly its first member. Subtracting $\sqrt2$ on the remaining sequence points and leaving the rest fixed gives the inverse.

---

- **Problem 1.75 (Hilbert's hotel)**
  An occupied hotel has rooms $1,2,\ldots$. Give explicit room assignments in each case.

  (a) Ten guests arrive.

  (b) One bus arrives carrying countably many guests.

  (c) Countably many buses arrive, each with countably many guests.

  - **Solution 1.75.1**
    Move resident $n$ to $n+10$. Place the ten new arrivals in rooms $1$ through $10$.

  - **Solution 1.75.2**
    Move resident $n$ to $2n$ and passenger $k\ge1$ to $2k-1$. Every room is assigned once.

  - **Solution 1.75.3**
    Treat the residents as bus zero. Put passenger $k\ge1$ from bus $j\ge0$ in room $2^j(2k-1)$. Every positive integer has a unique factorization into a power of two and an odd part. This proves existence and uniqueness of the assignment.

---

- **Problem 1.76 (Cantor–Bernstein)**
  Give injections both ways for each pair and deduce equal cardinalities.

  (a) The unit circle and the open unit disc.

  (b) The graph of $y=x^2$ and the plane.

  (c) All straight lines in the plane and $\mathbb R$.

  - **Solution 1.76.1**
    Scaling by $1/2$ embeds the circle in the disc. For the reverse map first inject $\mathbb R^2$ into $(0,1)$ by sending each coordinate through $t\mapsto\tfrac12+\arctan(t)/\pi$ and interleaving canonical decimal digits. Denote the result by $J(x,y)$. Map each disc point to $(\cos(2\pi J),\sin(2\pi J))$. Angles in $(0,2\pi)$ give distinct points.

  - **Solution 1.76.2**
    Inclusion embeds the parabola in the plane. In reverse, send $(x,y)$ to $(J(x,y),J(x,y)^2)$. Its first coordinate distinguishes all inputs.

  - **Solution 1.76.3**
    Each real $c$ gives the vertical line $x=c$. To encode lines in the other direction, write $s(c)=\tfrac12+\arctan(c)/\pi$. Encode $x=c$ by $-s(c)$ and $y=mx+b$ by $J(m,b)$. The sign records the type of line. Each code recovers its parameters, so Cantor–Bernstein applies in all three cases.

---

- **Problem 1.77 (Diagonal argument)**
  Given subsets $A_0,A_1,\ldots$ of $\mathbb N$, exhibit a subset missing from the entire sequence.

  - **Solution 1.77.1**
    Put $B=\{n\in\mathbb N:n\notin A_n\}$. At index $n$ the two sets $A_n$ and $B$ disagree on the membership of $n$. Thus $B\ne A_n$ for every $n$.

---

- **Problem 1.78 (Infinite products)**
  Let $A=\{0,1\}^{\mathbb N}$ and let $B$ consist of the sequences in $A$ which eventually vanish. Show that $A$ is uncountable and $B$ is countable.

  - **Solution 1.78.1**
    Sending a sequence to the set of positions occupied by ones identifies $A$ with $2^{\mathbb N}$, uncountable by the diagonal argument. The same correspondence identifies $B$ with the finite subsets of $\mathbb N$, enumerated by the binary codes in [Workshop 8, Exercise 6](../../../workshop/week-8/week-8/#exercise-6).

---
title: "Week 10"
published: 2026-12-21
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

**The Collatz sequence**

- **Definition 12 (Collatz map)**
  For a positive integer $n$ define
  $$
  T(n)=\begin{cases}
  n/2&n\text{ even},\\
  3n+1&n\text{ odd}.
  \end{cases}
  $$
  Its trajectory starts with $T^0(n)=n$ and continues with $T(n),T^2(n),\ldots$. The Collatz conjecture asks whether every trajectory reaches $1$ and hence enters the cycle $1\to4\to2\to1$.

The problems in Basic Concepts §2.6.3 examine particular families and necessary conditions for a counterexample.

---

- **Problem 1**
  Start at $18$ and iterate until the first occurrence of $1$.

  - **Solution 1.1**
    $$
    \begin{aligned}
    18&\to9\to28\to14\to7\to22\to11\\
      &\to34\to17\to52\to26\to13\to40\\
      &\to20\to10\to5\to16\to8\to4\to2\to1.
    \end{aligned}
    $$
    Thus $T^{20}(18)=1$.

---

- **Problem 2**
  Convert $(1)_2,(101)_2,(10101)_2,(1010101)_2$ to decimal and compute their trajectories.

  - **Solution 2.1**
    The decimal values are $1,5,21,85$. Including the first return for $1$, the trajectories are
    $$
    \begin{aligned}
    1&\to4\to2\to1,\\
    5&\to16\to8\to4\to2\to1,\\
    21&\to64\to32\to16\to8\to4\to2\to1,\\
    85&\to256\to128\to64\to32\to16\to8\to4\to2\to1.
    \end{aligned}
    $$
    In every case the first step produces a power of four.

---

- **Problem 3**
  Let $a_m$ have alternating binary digits starting and ending in $1$, with $m\ge1$ ones. Find a geometric sum and a closed formula for $a_m$. Compute $T(a_m)$ and allow any number of trailing zeros.

  - **Solution 3.1**
    The occupied positions are $0,2,\ldots,2m-2$. Hence
    $$
    a_m=\sum_{j=0}^{m-1}2^{2j}=\sum_{j=0}^{m-1}4^j=\frac{4^m-1}3.
    $$

  - **Solution 3.2**
    Since $a_m$ is odd, $T(a_m)=3a_m+1=4^m=2^{2m}$. Appending $r$ zeros gives $2^ra_m$. After $r$ halvings the trajectory reaches $a_m$, then $2^{2m}$, and after a further $2m$ halvings it reaches $1$.

---

- **Problem 4**
  Conversely, show that every positive odd $n$ with $T(n)$ a power of two has the alternating binary form of Problem 3.

  - **Solution 4.1**
    If $3n+1=2^k$, then $(-1)^k\equiv1\pmod3$. Thus $k=2m$ for some $m\ge1$, and $n=(4^m-1)/3=a_m$.

---

- **Problem 5**
  Suppose that $n$ is odd and reaches $1$. Show that $2n$ and $4n+1$ also reach $1$. Interpret the two operations in binary and construct infinitely many odd examples starting from $1$.

  - **Solution 5.1**
    We have $T(2n)=n$. For the other operation,
    $$
    T(4n+1)=12n+4=4T(n),\qquad T^3(4n+1)=T(n).
    $$
    Thus both trajectories join a known trajectory.

  - **Solution 5.2**
    Multiplication by two appends a zero. Multiplication by four followed by adding one appends the digits $01$. Starting with $1$ and repeatedly appending $01$ gives the strictly increasing odd sequence $1,5,21,85,\ldots$.

---

- **Problem 6 (A least counterexample)**
  Suppose a least positive counterexample $N$ exists. Prove that $N$ is odd, rule out $1$ modulo $4$ and then rule out $3$ modulo $16$. Give the remaining residues modulo $16$.

  - **Solution 6.1**
    Since $1$ already reaches $1$, $N>1$. No iterate can be smaller than $N$, because every smaller positive integer reaches $1$. An even $N$ would immediately drop to $N/2$, so $N$ is odd.

  - **Solution 6.2**
    For $n=4q+1>1$ the first three steps are
    $$
    4q+1\to12q+4\to6q+2\to3q+1<4q+1.
    $$
    Thus $N\equiv3\pmod4$.

  - **Solution 6.3**
    For $n=16q+3$, $q\ge0$, the parity of each intermediate value gives
    $$
    \begin{aligned}
    16q+3&\to48q+10\to24q+5\to72q+16\\
    &\to36q+8\to18q+4\to9q+2.
    \end{aligned}
    $$
    Since $9q+2<16q+3$, this case is impossible. Of the residues $3,7,11,15$ modulo $16$, only $7,11,15$ remain possible.

---

- **Bonus (Odd predecessors)**
  Let $n$ be odd and suppose its trajectory reaches $1$. Determine all $k\ge1$ for which $b_k=(2^kn-1)/3$ is a positive integer. Prove that such $b_k$ also reach $1$, and give five odd examples whose trajectories pass through $5$.

  - **Solution B.1**
    An integral $b_k$ is positive and odd since $2^kn-1$ is positive and odd. Then $T(b_k)=2^kn$, and $k$ halvings recover $n$. Thus $T^{k+1}(b_k)=n$.

  - **Solution B.2**
    Integrality is equivalent to $(-1)^kn\equiv1\pmod3$. If $n\equiv0$ there is no solution. If $n\equiv1$ every positive even $k$ works, and if $n\equiv2$ every positive odd $k$ works. Hence infinitely many choices exist exactly when $3\nmid n$.

  - **Solution B.3**
    For $n=5$ take $k=1,3,5,7,9$. The corresponding odd predecessors are $3,13,53,213,853$. Each maps first to $5\cdot2^k$.

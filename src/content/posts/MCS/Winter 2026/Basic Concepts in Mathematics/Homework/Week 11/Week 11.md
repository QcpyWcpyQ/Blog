---
title: "Week 11"
published: 2026-12-21
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

**Egyptian fractions**

- **Definition 13**
  A unit fraction is $1/d$ for a positive integer $d$. An Egyptian decomposition expresses a positive rational number as a sum of unit fractions with pairwise distinct denominators.

- **Example 7**
  Sharing five loaves among eight people gives $5/8=1/2+1/8$ per person. Halve four loaves and cut only the fifth into eighths.

- **Lemma 8 (Splitting a unit fraction)**
  For $n\ge1$,
  $$
  \frac1n=\frac1{n+1}+\frac1{n(n+1)}.
  $$

  - **Proof**
    Multiplying by $n(n+1)$ gives $n+1=n+1$. For $n>1$ the new denominators are distinct and both exceed $n$. For $n=1$ the identity gives two equal halves, so it needs a further split to give an Egyptian decomposition.

- **Definition 14 (Fibonacci algorithm)**
  At each step write the positive proper remainder as $k/n$. Choosing $d=\lceil n/k\rceil$ gives the largest unit fraction that fits and leaves the remainder shown below.
  $$
  \frac{k}{n}=\frac1d+\frac{kd-n}{nd}.
  $$
  Stop at zero. Otherwise repeat on the remainder.

---

- **Exercise 1 (Basic Concepts §3.1.2)**
  Apply the Fibonacci algorithm to $5/13$ and $7/19$. List the successive unit fractions.

  - **Solution 1.1**
    For $5/13$, the first choice is $\lceil13/5\rceil=3$. The remainder is $2/39$, so the next denominator is $\lceil39/2\rceil=20$. Thus
    $$
    \frac5{13}=\frac13+\frac2{39}
    =\frac13+\frac1{20}+\frac1{780}.
    $$

  - **Solution 1.2**
    For $7/19$, the first choice is $\lceil19/7\rceil=3$. The remainder $2/57$ gives $\lceil57/2\rceil=29$, so
    $$
    \frac7{19}=\frac13+\frac2{57}
    =\frac13+\frac1{29}+\frac1{1653}.
    $$

---

- **Exercise 2 (Theorem 11)**
  Prove that starting from $0<k<n$, the Fibonacci algorithm terminates after at most $k$ steps and gives distinct denominators.

  - **Solution 2.1 (Termination)**
    The ceiling property $d-1<n/k\le d$ implies
    $$
    0\le kd-n<k.
    $$
    The numerator of the new remainder is therefore a smaller nonnegative integer. Reducing the fraction can only decrease it further. Starting at $k$, there can be at most $k$ such decreases before the numerator reaches zero.

  - **Solution 2.2 (Distinctness)**
    Since $d\ge2$ and $k/n<1/(d-1)$, a positive remainder $r$ satisfies
    $$
    0<r=\frac kn-\frac1d
    <\frac1{d-1}-\frac1d=\frac1{d(d-1)}\le\frac1d.
    $$
    Therefore $\lceil1/r\rceil>d$. The denominators strictly increase, and adding the successive subtractions recovers the original fraction.

- **Example 8 (Length of the expansion)**
  The greedy choice need not give the fewest terms. For $5/121$ the algorithm begins with $1/25$ and leaves $4/3025$. The next two denominators are $757$ and $763309$, with a positive remainder still left. Yet
  $$
  \frac5{121}=\frac1{33}+\frac1{121}+\frac1{363}.
  $$

---

- **Exercise 3**
  For $n=4,5,6,7$, find positive, pairwise distinct integers $x,y,z$ such that $4/n=1/x+1/y+1/z$.

  - **Solution 3.1**
    Start with $1/2$ in each case. The remainders are $1/2,3/10,1/6,1/14$. Split the first, third and fourth with Lemma 8, and write $3/10=1/4+1/20$. This gives
    $$
    \begin{aligned}
    \frac44&=\frac12+\frac13+\frac16,\\
    \frac45&=\frac12+\frac14+\frac1{20},\\
    \frac46&=\frac12+\frac17+\frac1{42},\\
    \frac47&=\frac12+\frac1{15}+\frac1{210}.
    \end{aligned}
    $$
    These four constructions verify the requested cases. The general Erdős–Straus problem asks for three positive integer denominators for every $n\ge2$ and allows repetitions.

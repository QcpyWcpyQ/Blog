---
title: "Week 11"
published: 2026-12-21
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

**Divisibility and squares**

The numbering follows Basic Concepts, Workshop Week 11. The examples on page 98 correspond to Exercises 1–3. The six questions following those examples correspond to Exercises 4 and 7–11.

- **Exercise 1**
  Prove $6\mid n^3-n$ for all integers $n$.

  - **Solution 1.1**
    The product $(n-1)n(n+1)$ contains three consecutive integers, including a multiple of $3$ and an even number. Since $2$ and $3$ are coprime, $6$ divides the product.

---

- **Exercise 2**
  Prove that infinitely many positive integers cannot be written as a sum of three integer squares.

  - **Solution 2.1**
    Squares modulo $8$ are $0,1,4$. Three such residues with no $4$ sum to at most $3$. With one $4$ the sum is $4,5$ or $6$. With at least two $4$'s, two of them cancel modulo $8$ and the remaining residue is $0,1$ or $4$. Thus every $8k+7$ for $k\ge0$ is excluded.

---

- **Exercise 3**
  Show that a decimal numeral containing exactly three ones and otherwise only zeros cannot represent a square.

  - **Solution 3.1**
    Its digit sum is $3$, so the number is divisible by $3$ but has remainder $3$ modulo $9$. If $3\mid m^2$, then $3\mid m$ and $9\mid m^2$, a contradiction.

---

- **Exercise 4**
  For every prime $p>3$, prove $24\mid p^2-1$.

  - **Solution 4.1**
    Both $p-1$ and $p+1$ are even and one is divisible by $4$. Hence $8$ divides their product. As $p\equiv\pm1\pmod3$, the product is also divisible by $3$. Coprimality gives $24\mid(p-1)(p+1)$.

---

- **Exercise 5**
  Find all integers $n$ for which $n-4$ divides $3n-17$.

  - **Solution 5.1**
    Since $3n-17=3(n-4)-5$, the divisor $n-4$ must divide $5$. Conversely each of $\pm1,\pm5$ works. Adding $4$ gives $n\in\{-1,3,5,9\}$.

---

- **Exercise 6**
  Prove by induction that $40^n n!\mid(5n)!$ for $n\ge1$.

  - **Solution 6.1**
    Let $q_n=(5n)!/(40^n n!)$. The base case is $q_1=3$. Cancelling $5(n+1)$ in the induction step gives
    $$
    q_{n+1}=q_n\frac{(5n+1)(5n+2)(5n+3)(5n+4)}8.
    $$
    In four consecutive integers there are two even numbers and one is a multiple of $4$. Thus the fraction is integral and so is $q_{n+1}$.

---

- **Exercise 7**
  For which integers $n$ is $2^n-1$ an integer divisible by $7$?

  - **Solution 7.1**
    Negative $n$ give a number strictly between $-1$ and $0$. For $n\ge0$, write $n=3q+r$ with $0\le r<3$. Since $2^3\equiv1\pmod7$, the possible residues of $2^n$ are $1,2,4$ according to $r$. The answers are $n=0,3,6,\ldots$.

---

- **Exercise 8**
  Suppose $6\mid(a_1+\cdots+a_m)$ for natural numbers $a_i$. Prove that $6$ divides the sum of their cubes.

  - **Solution 8.1**
    Exercise 1 gives $a_i^3\equiv a_i\pmod6$ term by term. Summation gives $\sum_i a_i^3\equiv\sum_i a_i\equiv0\pmod6$.

---

- **Exercise 9**
  An arithmetic progression $a,a+d,a+2d,\ldots$ with $a,d\in\mathbb Z$ and $d>0$ contains a square. Show that it contains infinitely many distinct squares.

  - **Solution 9.1**
    Write $r^2=a+kd$ with $r,k\ge0$. For each integer $j\ge0$,
    $$
    (r+jd)^2=a+d(k+2rj+j^2d).
    $$
    The new index is a nonnegative integer and the squares strictly increase with $j$.

---

- **Exercise 10**
  A six-digit integer is divisible by $7$. Prove that moving its last digit to the front preserves divisibility, even if the new leading digit is zero.

  - **Solution 10.1**
    Write $N=10a+b$ and $M=10^5b+a$. Then $10M-N=(10^6-1)b$. Since $10^3\equiv-1\pmod7$, we get $10M\equiv N\equiv0\pmod7$. Cancel $10$ modulo $7$ to conclude $7\mid M$.

---

- **Exercise 11**
  Find three pairwise coprime integers such that the sum of each pair is divisible by the remaining integer.

  - **Solution 11.1**
    Take $1,2,3$. They are pairwise coprime, and $1+2=3$, $1+3=2\cdot2$, $2+3=5\cdot1$.

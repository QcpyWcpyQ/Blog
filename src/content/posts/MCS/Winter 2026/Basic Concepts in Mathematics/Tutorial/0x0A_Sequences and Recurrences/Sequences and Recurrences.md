---
title: "Sequences and Recurrences"
published: 2026-12-21
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

**Powers of conjugates and almost-integers**

Basic Concepts, Week 10, §2.6.1, Problems 1–3 correspond to Handbook Exercises 1.142–1.144. The next two handbook exercises are covered in Workshop Week 10, Exercises 1–2.

- **Problem 1 (Uniqueness of representation)**
  Suppose $a,b,c,d\in\mathbb Q$ and $a+b\sqrt2=c+d\sqrt2$. Prove that $a=c$ and $b=d$.

  - **Solution 1.1**
    If $b\ne d$, then $\sqrt2=(c-a)/(b-d)$ is rational. This is impossible since a reduced fraction $p/q$ satisfying $p^2=2q^2$ would have both $p$ and $q$ even. Thus $b=d$ and then $a=c$.

---

- **Problem 2 (Powers of $1\pm\sqrt2$)**
  Write $(1-\sqrt2)^n=a_n-b_n\sqrt2$ with rational coefficients. Compute the first three pairs, prove integrality and derive a common recurrence. Show that the same coefficients work for the conjugate power.

  - **Solution 2.1**
    Expanding for $n=0,1,2$ gives $(1,0),(1,1),(3,2)$. Rationality matters here. If arbitrary real coefficients were allowed, changing $(a_n,b_n)$ by $(s\sqrt2,s)$ would preserve the expression.

  - **Solution 2.2**
    Multiplication by $1-\sqrt2$ gives
    $$
    a_{n+1}=a_n+2b_n,\qquad b_{n+1}=a_n+b_n.
    $$
    Starting with $(1,0)$, both entries stay integral by induction.

  - **Solution 2.3**
    Both roots $r=1\pm\sqrt2$ satisfy $r^2=2r+1$. Multiply by $r^n$ for $r=1-\sqrt2$ and use Problem 1 to compare rational coefficients. For $x=a$ and $x=b$ we obtain
    $$
    x_{n+2}=2x_{n+1}+x_n.
    $$
    The plus sign in Handbook Exercise 1.143 agrees with $a_2=2a_1+a_0=3$.

  - **Solution 2.4**
    Multiplying $a_n+b_n\sqrt2$ by $1+\sqrt2$ gives the same update for the pair. Starting at $1$ proves $(1+\sqrt2)^n=a_n+b_n\sqrt2$.

---

- **Problem 3 (Almost-integers)**
  For $u_n=(1+\sqrt2)^n+(1-\sqrt2)^n$, show integrality, derive a recurrence and compute $u_0$ through $u_4$. For positive $k$ and even $n>k\log_2 10$, prove that the first $k$ decimal digits after the point in $(1+\sqrt2)^n$ are all nines.

  - **Solution 3.1**
    Adding the conjugates cancels the irrational terms, so $u_n=2a_n\in\mathbb Z$. From $u_{n+2}=2u_{n+1}+u_n$ we obtain $2,2,6,14,34$.

  - **Solution 3.2**
    Since $0<\sqrt2-1<1/2$, the bound on $n$ gives
    $$
    |1-\sqrt2|^n<2^{-n}<10^{-k}.
    $$
    When $n$ is even, the small conjugate is positive. Hence
    $$
    u_n-10^{-k}<(1+\sqrt2)^n<u_n.
    $$
    Its integer part is $u_n-1$, and its fractional part exceeds $1-10^{-k}$. For instance $(1+\sqrt2)^4=17+12\sqrt2$ is just below $34$.

---

**Week 10 practice problems**

Here $\mathbb N$ starts at $0$. The exercise numbers below follow the separate Sequences practice sheet.

- **Exercise 1 (Pointwise operations)**
  Write the first six terms of $a_n=1+(-1)^n$ and $b_n=1-(-1)^n$. Find their pointwise sum and product.

  - **Solution 1.1**
    The terms are $(2,0,2,0,2,0)$ and $(0,2,0,2,0,2)$. Their sum is constantly $2$. At each index exactly one factor vanishes, so the product is the zero sequence although each factor has infinitely many nonzero terms.

---

- **Exercise 2 (Shifting a recurrence)**
  Given $u_0=3$ and $u_{n+1}=2u_n+5$, choose $c$ so that $v_n=u_n+c$ satisfies $v_{n+1}=2v_n$. Find $u_n$.

  - **Solution 2.1**
    Comparing $2u_n+5+c$ with $2u_n+2c$ gives $c=5$. Thus $v_0=8$, $v_n=8\cdot2^n$ and $u_n=8\cdot2^n-5$.

---

- **Exercise 3 (Characteristic polynomial)**
  Solve $u_{n+2}=u_{n+1}+6u_n$ with $u_0=1$ and $u_1=5$.

  - **Solution 3.1**
    The polynomial $r^2-r-6=(r-3)(r+2)$ gives $u_n=A3^n+B(-2)^n$. Solving $A+B=1$ and $3A-2B=5$ yields
    $$
    u_n=\frac{7\cdot3^n-2(-2)^n}{5}.
    $$

---

- **Exercise 4 (Recovering the recurrence)**
  Find the unique real pair $(c_1,c_2)$ such that $u_n=3^n+2^n$ satisfies $u_{n+2}=c_1u_{n+1}+c_2u_n$.

  - **Solution 4.1**
    The polynomial $(r-3)(r-2)=r^2-5r+6$ gives $(5,-6)$. For uniqueness the first four terms $2,5,13,35$ require
    $$
    5c_1+2c_2=13,\qquad 13c_1+5c_2=35.
    $$
    The coefficient determinant is $25-26=-1$, so there is only one solution.

---

**Fibonacci identities**

Let $F_0=0$, $F_1=1$ and $F_{n+2}=F_{n+1}+F_n$.

- **Exercise 5**
  Prove $\sum_{k=0}^n F_k^2=F_nF_{n+1}$.

  - **Solution 5.1**
    For $k\ge1$, $F_k^2=F_k(F_{k+1}-F_{k-1})$. Summing cancels the intermediate products and leaves $F_nF_{n+1}-F_0F_1$. The omitted $k=0$ term is zero. The identity also holds at $n=0$.

---

- **Exercise 6**
  Express $F_{n+3}$ in terms of $F_{n+1}$ and $F_n$. Determine precisely when $F_n$ is even.

  - **Solution 6.1**
    Twice applying the recurrence gives $F_{n+3}=2F_{n+1}+F_n$. Thus $F_{n+3}\equiv F_n\pmod2$. The first three parities are $0,1,1$, so $F_n$ is even exactly when $3\mid n$.

---

- **Exercise 7 (Addition identity)**
  Fix $m\ge0$ and compare $a_n=F_{m+n+1}$ with $b_n=F_{m+1}F_{n+1}+F_mF_n$. Deduce a sum of two squares for $F_{2n+1}$.

  - **Solution 7.1**
    A shift of the Fibonacci sequence satisfies the same recurrence, as does a fixed linear combination of two shifts. Therefore $a$ and $b$ both satisfy it. Their initial values satisfy
    $$
    a_0=b_0=F_{m+1},\qquad a_1=F_{m+2}=F_{m+1}+F_m=b_1.
    $$
    Each later term is determined by its predecessors. Thus $a_n=b_n$ for every $n$, and setting $m=n$ gives $F_{2n+1}=F_{n+1}^2+F_n^2$.

---

**The Thue–Morse sequence**

Let $s_2(n)$ count the ones in the binary expansion of $n$. Then $t_n=s_2(n)\bmod2$, so $t_{2n}=t_n$ and $t_{2n+1}=1-t_n$.

- **Exercise 8**
  Compute $s_2(2026)$ and $t_{2026}$. For which $k\ge1$ is $t_{2^k-1}=1$?

  - **Solution 8.1**
    Since $2026=(11111101010)_2$, its digit sum is $8$ and $t_{2026}=0$. The binary expansion of $2^k-1$ contains $k$ ones, so its term is $1$ exactly for odd $k$.

---

- **Exercise 9**
  Count the ones among the first $2m$ and the first $2m+1$ terms.

  - **Solution 9.1**
    Each pair $(t_{2j},t_{2j+1})=(t_j,1-t_j)$ contributes one. The first $2m$ terms contain $m$ ones. Including index $2m$ gives $m+t_m$.

---

- **Exercise 10 (Equal sums of indices)**
  Determine the four-term blocks beginning at $4j$. Partition the indices $0,\ldots,4m-1$ according to their terms and compare the two sums.

  - **Solution 10.1**
    Applying the recursion twice gives
    $$
    (t_{4j},t_{4j+1},t_{4j+2},t_{4j+3})=(t_j,1-t_j,1-t_j,t_j).
    $$
    The block is $(0,1,1,0)$ or $(1,0,0,1)$. In either case the two outer indices sum to $8j+3$, as do the inner indices. Summing over $0\le j<m$ gives the common total $m(4m-1)$.

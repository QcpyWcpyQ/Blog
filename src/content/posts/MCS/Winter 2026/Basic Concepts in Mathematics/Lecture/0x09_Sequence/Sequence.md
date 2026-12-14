---
title: "Sequence"
published: 2026-12-14
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

- **Definition 1 (Sequence)**  
  A **sequence** in a set $A$ is a function $u\colon\mathbb N\to A$. We write $u_n=u(n)$ and denote the sequence by $(u_n)_{n\in\mathbb N}$. In this lecture $\mathbb N=\{0,1,2,\ldots\}$. A real sequence takes values in $\mathbb R$.

  Two sequences with the same index set $I$ are equal precisely when their terms agree at every index.
  $$
  (u_i)_{i\in I}=(v_i)_{i\in I}
  \quad\Longleftrightarrow\quad
  u_i=v_i\quad\text{for every }i\in I.
  $$

- **Example 1.1 (The Fibonacci Sequence)**  
  The Fibonacci sequence starts with $F_0=0$ and $F_1=1$. Each subsequent term is the sum of the two preceding terms.
  $$
  F_{n+1}:=F_n+F_{n-1}\qquad(n\geqslant 1).
  $$
  Its first terms are
  $$
  0,\ 1,\ 1,\ 2,\ 3,\ 5,\ 8,\ 13,\ 21,\ 34,\ \ldots
  $$
  The recurrence tells us how to compute the next term. Can we find a formula for $F_n$ directly in terms of $n$?

---

- **Definition 2 (Pointwise Operations)**  
  Let $A=\mathbb R$ or $\mathbb C$, and let $a=(a_i)_{i\in I}$ and $b=(b_i)_{i\in I}$ be sequences in $A$. Their **pointwise sum** $a+b$ and **pointwise product** $a\cdot b$ are defined for each $i\in I$ by
  $$
  \begin{aligned}
  (a+b)_i&:=a_i+b_i,\\
  (a\cdot b)_i&:=a_i b_i.
  \end{aligned}
  $$
  In particular, if $\lambda\in A$ is constant, then $(\lambda a)_i=\lambda a_i$.

- **Example 2.1**  
  For each positive integer $n$, let $a_n=1/n$ and $b_n=3+2n^2$. Then
  $$
  \begin{aligned}
  (a+b)_n&=\frac1n+3+2n^2,\\
  (a\cdot a)_n&=\frac1{n^2},\\
  (a\cdot b)_n&=\frac{3+2n^2}{n}.
  \end{aligned}
  $$

---

- **Definition 3 (Second-Order Linear Recurrence)**  
  Let $A=\mathbb R$ or $\mathbb C$. A sequence $(u_n)_{n\in\mathbb N}$ in $A$ satisfies a **second-order linear recurrence with constant coefficients** if there are fixed $c_1,c_2\in A$ such that
  $$
  u_{n+2}=c_1u_{n+1}+c_2u_n\qquad(n\geqslant 0).
  $$
  The **characteristic polynomial** of this recurrence is
  $$
  p(z)=z^2-c_1z-c_2.
  $$

- **Example 3.1**  
  Replacing $n$ by $n+1$ in Example 1.1 gives $F_{n+2}=F_{n+1}+F_n$ for $n\geqslant 0$. Thus $c_1=c_2=1$ and $p(z)=z^2-z-1$.

- **Lemma 3.2 (Existence and Uniqueness)**  
  Fix $c_1,c_2\in\mathbb C$. For every pair of initial values $u_0,u_1\in\mathbb C$, exactly one sequence satisfies the recurrence in Definition 3 with those initial values.

  - **Proof 3.2.1**  
    Starting with $u_0,u_1$, define $u_2=c_1u_1+c_2u_0$, then $u_3=c_1u_2+c_2u_1$, and continue recursively. This defines a term at every index and proves existence.

    For uniqueness, suppose $(v_n)$ satisfies the same recurrence and $v_0=u_0$, $v_1=u_1$. These two equalities give the base cases. If $v_n=u_n$ and $v_{n+1}=u_{n+1}$, then
    $$
    v_{n+2}=c_1v_{n+1}+c_2v_n
           =c_1u_{n+1}+c_2u_n=u_{n+2}.
    $$
    By induction the two sequences agree at every index.

---

- **Proposition 4 (Two Distinct Roots)**  
  Suppose $p(z)=z^2-c_1z-c_2$ has two distinct roots $\alpha,\beta\in\mathbb C$. Every complex solution of $u_{n+2}=c_1u_{n+1}+c_2u_n$ has the form
  $$
  u_n=a\alpha^n+b\beta^n\qquad(n\geqslant 0),
  $$
  where $u_0,u_1$ uniquely determine $a,b\in\mathbb C$. We use the convention $z^0=1$ for every $z\in\mathbb C$, including $z=0$.

  - **Proof 4.1**  
    **Step 1. Find two solutions.** For any $z\in\mathbb C$, substituting $u_n=z^n$ gives
    $$
    z^{n+2}-c_1z^{n+1}-c_2z^n=z^n p(z).
    $$
    A root makes the right-hand side zero for every $n$. Conversely, the equation at $n=0$ gives $p(z)=0$. Hence $x_n=\alpha^n$ and $y_n=\beta^n$ both solve the recurrence, with $x_0=y_0=1$.

    **Step 2. Form a linear combination.** For constants $a,b$, put $v_n=ax_n+by_n$. Then
    $$
    \begin{aligned}
    v_{n+2}
    &=a(c_1x_{n+1}+c_2x_n)+b(c_1y_{n+1}+c_2y_n)\\
    &=c_1(ax_{n+1}+by_{n+1})+c_2(ax_n+by_n)\\
    &=c_1v_{n+1}+c_2v_n.
    \end{aligned}
    $$

    **Step 3. Match the initial values.** To obtain $v_0=u_0$ and $v_1=u_1$ we need
    $$
    \begin{cases}
    a+b=u_0,\\
    a\alpha+b\beta=u_1.
    \end{cases}
    $$
    Subtracting $\beta$ times the first equation from the second gives $(\alpha-\beta)a=u_1-\beta u_0$. Eliminating $a$ in the same way gives $(\alpha-\beta)b=\alpha u_0-u_1$. Since $\alpha\ne\beta$, the unique choice is
    $$
    a=\frac{u_1-\beta u_0}{\alpha-\beta},
    \qquad b=\frac{\alpha u_0-u_1}{\alpha-\beta}.
    $$
    Lemma 3.2 now gives $u_n=v_n$ for every $n$.

- **Example 4.2 (Binet’s Formula)**  
  The roots of $z^2-z-1$ are
  $$
  \alpha=\frac{1+\sqrt5}{2},\qquad
  \beta=\frac{1-\sqrt5}{2}.
  $$
  Since $\alpha-\beta=\sqrt5$, the initial values $F_0=0$, $F_1=1$ give
  $$
  a=\frac{F_1-\beta F_0}{\alpha-\beta}=\frac1{\sqrt5},
  \qquad
  b=\frac{\alpha F_0-F_1}{\alpha-\beta}=-\frac1{\sqrt5}.
  $$
  Thus for every $n\geqslant 0$,
  $$
  F_n=\frac{\alpha^n-\beta^n}{\sqrt5}.
  $$

- **Remark 4.3**  
  If $\alpha=\beta$, the two geometric sequences coincide and the formulas for $a,b$ would divide by zero. For a nonzero repeated root, Workshop 10, Exercise 2 derives the form $(A+Bn)\alpha^n$.

---

- **Theorem 5 (Cassini’s Identity)**  
  For every integer $n\geqslant 1$, three consecutive Fibonacci numbers satisfy
  $$
  F_{n+1}F_{n-1}-F_n^2=(-1)^n.
  $$

  - **Proof 5.1 (Induction)**  
    For $n=1$ we have $F_2F_0-F_1^2=1\cdot 0-1=-1$. Suppose the identity holds for some $n\geqslant 1$. Using $F_{n+2}=F_{n+1}+F_n$ and $F_{n+1}-F_n=F_{n-1}$, we obtain
    $$
    \begin{aligned}
    F_{n+2}F_n-F_{n+1}^2
    &=(F_{n+1}+F_n)F_n-F_{n+1}^2\\
    &=-F_{n+1}(F_{n+1}-F_n)+F_n^2\\
    &=-\big(F_{n+1}F_{n-1}-F_n^2\big)\\
    &=-(-1)^n=(-1)^{n+1}.
    \end{aligned}
    $$
    This proves the induction step.

- **Proposition 5.2 (Partial Sums)**  
  For every $n\geqslant 0$,
  $$
  F_0+F_1+\cdots+F_n=F_{n+2}-1.
  $$

  - **Proof 5.2.1 (Induction)**  
    At $n=0$ both sides equal $0$, since $F_2=1$. Suppose $\sum_{i=0}^n F_i=F_{n+2}-1$. Adding the next term gives
    $$
    \begin{aligned}
    \sum_{i=0}^{n+1}F_i
    &=(F_{n+2}-1)+F_{n+1}\\
    &=F_{n+3}-1.
    \end{aligned}
    $$
    Hence the formula holds for every $n\geqslant 0$.

---

- **Definition 6 (Binary Digit Sum)**  
  Write a positive integer $n$ in base two as
  $$
  n=(\varepsilon_k\cdots\varepsilon_1\varepsilon_0)_2
   =\sum_{j=0}^k\varepsilon_j2^j,
  \qquad \varepsilon_j\in\{0,1\},\quad \varepsilon_k=1.
  $$
  The **binary digit sum** $s_2(n)$ counts the ones in this expansion. Thus
  $$
  s_2(n)=\sum_{j=0}^k\varepsilon_j,\qquad s_2(0):=0.
  $$

- **Example 6.1**  
  We have $5=(101)_2$ and $13=(1101)_2$. Hence $s_2(5)=2$ and $s_2(13)=3$.

- **Lemma 6.2 (Appending a Binary Digit)**  
  For every $n\geqslant 0$,
  $$
  s_2(2n)=s_2(n),\qquad s_2(2n+1)=s_2(n)+1.
  $$

  - **Proof 6.2.1**  
    Multiplication by two increases the exponent of each power of two by one. For $n>0$ this gives
    $$
    \begin{aligned}
    2n&=\sum_{j=0}^k\varepsilon_j2^{j+1}
        =(\varepsilon_k\cdots\varepsilon_0\,0)_2,\\
    2n+1&=1+\sum_{j=0}^k\varepsilon_j2^{j+1}
        =(\varepsilon_k\cdots\varepsilon_0\,1)_2.
    \end{aligned}
    $$
    Appending a zero preserves the number of ones. Appending a one increases it by one. The identities at $n=0$ follow from $s_2(0)=0$ and $s_2(1)=1$.

---

- **Definition 7 (The Thue–Morse Sequence)**  
  The **Thue–Morse sequence** is the function $t\colon\mathbb N\to\{0,1\}$ given recursively by
  $$
  t_0=0,\qquad t_{2n}=t_n,\qquad t_{2n+1}=1-t_n
  \qquad(n\geqslant 0).
  $$
  Each bit $t_n$ determines the pair $(t_{2n},t_{2n+1})$. A zero gives $(0,1)$ and a one gives $(1,0)$. The first sixteen terms are
  $$
  \begin{array}{c|cccccccc}
  n   &0&1&2&3&4&5&6&7\\
  t_n &0&1&1&0&1&0&0&1\\ \hline
  n   &8&9&10&11&12&13&14&15\\
  t_n &1&0&0&1&0&1&1&0
  \end{array}
  $$

- **Proposition 7.1 (Parity of the Binary Digit Sum)**  
  For every $n\geqslant 0$,
  $$
  t_n=
  \begin{cases}
  0,&\text{if }s_2(n)\text{ is even},\\
  1,&\text{if }s_2(n)\text{ is odd}.
  \end{cases}
  $$

  - **Proof 7.1.1**  
    Let $a_n$ be the remainder of $s_2(n)$ upon division by two. We show that $(a_n)$ satisfies the same recursion as $(t_n)$.

    Since $s_2(0)=0$, we have $a_0=0=t_0$. By Lemma 6.2, doubling $n$ preserves the digit sum, so $a_{2n}=a_n$. Passing from $2n$ to $2n+1$ adds one to the digit sum and reverses its parity, so $a_{2n+1}=1-a_n$.

    To conclude, use strong induction on $m$. The case $m=0$ is settled. For $m>0$ write $m=2n$ or $m=2n+1$. In either case $n<m$, so the induction hypothesis gives $a_n=t_n$. Consequently
    $$
    \begin{aligned}
    a_{2n}&=a_n=t_n=t_{2n},\\
    a_{2n+1}&=1-a_n=1-t_n=t_{2n+1}.
    \end{aligned}
    $$
    Thus $t_m=a_m$ for all $m\in\mathbb N$.

- **Example 7.2**  
  By Example 6.1, the two ones in $(101)_2$ give $t_5=0$, and the three ones in $(1101)_2$ give $t_{13}=1$. We can also compute $t_{13}$ by reading the digits of $1101$ from left to right. Start at $t_0=0$, keep the current bit when reading a zero, and flip it when reading a one.

  ![Reading the binary digits of 13 gives the successive indices 0, 1, 3, 6 and 13. The corresponding Thue–Morse bits are 0, 1, 0, 0 and 1.](./thue-morse.svg)

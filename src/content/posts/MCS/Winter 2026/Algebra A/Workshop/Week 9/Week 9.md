---
title: "Week 9"
published: 2026-12-14
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

- **Exercise 1**
  On $V=\mathbb R_3[x]$ take $f_1(p)=p(0)$, $f_2(p)=p'(0)$, $f_3(p)=p(1)$ and $f_4(p)=p'(1)$. Find the ordered basis dual to these data and express $p\mapsto p(2)$ in terms of the $f_i$.

  - **Solution 1.1**
    For the first two polynomials impose a double zero at $1$, and for the other two impose a double zero at $0$. Matching the remaining value and slope gives
    $$
    \begin{aligned}
    b_1&=(1+2x)(1-x)^2,& b_2&=x(1-x)^2,\\
    b_3&=x^2(3-2x),& b_4&=x^2(x-1).
    \end{aligned}
    $$
    Direct substitution and differentiation give $f_i(b_j)=\delta_{ij}$. This proves that the four polynomials form the required basis.

  - **Solution 1.2**
    Evaluating $p=\sum_i f_i(p)b_i$ at $2$ gives $p(2)=5p(0)+2p'(0)-4p(1)+4p'(1)$.

---

- **Exercise 2**
  Let $S=\{A_t:t\in\mathbb R\}$ with $A_t=\begin{pmatrix}1+t&t^2\\1-t&t+t^2\end{pmatrix}$. Find a basis of $S^0$ and a subset $F\subseteq S$ of least size satisfying $F^0=S^0$.

  - **Solution 2.1**
    Write a functional in entry order with coefficients $(a,b,c,d)$. On $A_t$ it gives
    $$
    (a+c)+(a-c+d)t+(b+d)t^2.
    $$
    Identical vanishing means $(a,b,c,d)=a(1,2,-1,-2)$. One basis vector is $X\mapsto X_{11}+2X_{12}-X_{21}-2X_{22}$.

  - **Solution 2.2**
    A polynomial of degree at most two vanishing at $-1,0,1$ is zero. Hence $F=\{A_{-1},A_0,A_1\}$ works. Each matrix imposes at most one independent condition on a four-dimensional dual, so reaching dimension one requires at least three matrices.

---

- **Exercise 3**
  Define $T\colon\mathbb R_3[x]\to\mathbb R^3$ by $T(p)=(p(-1),p(0),p(1))$. For which $t$ does $h_t(p)=p'(t)$ belong to $\operatorname{im}T^t$? Find every $g$ with $T^t(g)=h_t$.

  - **Solution 3.1**
    Every such functional vanishes on $\ker T=\langle x^3-x\rangle$. Thus $3t^2-1=0$, or $t=\pm1/\sqrt3$.

  - **Solution 3.2**
    Write $g(u,v,w)=au+bv+cw$. Testing $1,x,x^2$ gives
    $$
    a+b+c=0,\quad -a+c=1,\quad a+c=2t.
    $$
    The unique candidate is $g(u,v,w)=(t-\tfrac12)u-2tv+(t+\tfrac12)w$. Testing $x^3$ gives $1=3t^2$, so both listed values work.

---

- **Exercise 4**
  For a linear map $T\colon V\to W$ between finite-dimensional real spaces and a subspace $H\subseteq W$, prove
  $$
  T^t(H^0)=(T^{-1}(H))^0.
  $$

  - **Solution 4.1**
    If $g|_H=0$, then $g(Tv)=0$ whenever $Tv\in H$, giving one inclusion.

    Conversely take $f$ vanishing on $T^{-1}(H)$. On $\operatorname{im}T+H$ define $g(Tv+h)=f(v)$. If $Tv+h=Tv'+h'$, then $T(v-v')\in H$ and $f(v)=f(v')$. Thus $g$ is well-defined and linear. It vanishes on $H$ by taking $v=0$. Extend it to $W$ by completing a basis and assigning zero on the added vectors. Then $T^t(g)=f$.

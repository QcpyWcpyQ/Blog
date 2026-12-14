---
title: "Week 8"
published: 2026-12-14
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

- **Exercise 1**
  Let $T\colon\mathbb R_2[x]\to\mathbb R^2$ take $p$ to $(p(0),p(1))$ and use the standard basis $E$ in the target.

  1. Find $B=(b_1,b_2,b_3)$ with $\deg b_1,\deg b_2\le1$, $b_3$ monic and $[T]_B^E=\begin{pmatrix}1&0&0\\0&1&0\end{pmatrix}$.
  2. Describe all polynomials with $p(0)=r$ and $p(1)=s$. Which also satisfy $p(2)=0$?

  - **Solution 1.1**
    Choose $B=(1-x,x,x(x-1))$. Evaluation gives the three prescribed columns. Any vanishing combination has first two coefficients zero by evaluation, then its last coefficient is also zero. Hence $B$ is a basis.

  - **Solution 1.2**
    The two evaluations fix the first two coordinates. Thus
    $$
    p(x)=r(1-x)+sx+t x(x-1),\quad t\in\mathbb R.
    $$
    At $2$ this is $-r+2s+2t$, so the extra condition picks out $t=r/2-s$.

---

- **Exercise 2**
  On $\mathbb R_2[x]$ let $T(p)(x)=p(2-x)$ and $E=(1,x,x^2)$.

  1. Compute $[T]_E$ and find a monic linear $u$ with $T(u)=-u$.
  2. Show $B=(1,u,u^2)$ is a basis. Compute $[T]_B$, the matrix $P$ from $B$ to $E$, and verify $[T]_E P=P[T]_B$.

  - **Solution 2.1**
    Expanding $1,2-x,(2-x)^2$ gives
    $$
    [T]_E=\begin{pmatrix}1&2&4\\0&-1&-4\\0&0&1\end{pmatrix}.
    $$
    For $u=x+c$ we need $2+c=-c$, so $u=x-1$.

  - **Solution 2.2**
    In the shifted variable $u$, the map sends $u$ to $-u$ and fixes $u^2$. Thus
    $$
    [T]_B=\operatorname{diag}(1,-1,1),\qquad
    P=\begin{pmatrix}1&-1&1\\0&1&-2\\0&0&1\end{pmatrix}.
    $$
    Its determinant one proves that $B$ is a basis. Both products have columns $(1,0,0)^t,(1,-1,0)^t,(1,-2,1)^t$.

---

- **Exercise 3**
  Let $R(x,y)=(-y,x)$ be counterclockwise rotation by $90^\circ$. For each nonzero $v$ prove that $B_v=(v,Rv)$ is a basis and find $[R]_{B_v}$. Can a real basis make $R$ upper triangular?

  - **Solution 3.1**
    For $v=(a,b)$ the determinant of the two columns is $a^2+b^2>0$. Since $R^2v=-v$,
    $$
    [R]_{B_v}=\begin{pmatrix}0&-1\\1&0\end{pmatrix}.
    $$

  - **Solution 3.2**
    An upper triangular representation would satisfy $Rw=\lambda w$ for its first basis vector and some real $\lambda$. Applying $R$ again gives $\lambda^2=-1$, impossible over $\mathbb R$.

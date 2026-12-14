---
title: "Representation of Linear Maps by Matrices"
published: 2026-12-14
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

- **Exercise 1**
  Let $T\colon\mathbb R_2[x]\to\mathbb R^2$ send $p$ to $(p(0)+p'(1),p(1)-p'(0))$. Use the ordered bases
  $$
  B=(1,x,x(x-1)),\qquad B'=((1,1),(1,0)).
  $$

  1. Find $A$ such that $[T(p)]_{B'}=A[p]_B$.
  2. Apply it to $p=x^2+2x-1$ and check the result in standard coordinates.

  - **Solution 1.1**
    Since $(u,v)=v(1,1)+(u-v)(1,0)$, the output coordinates are $(v,u-v)$. The three basis vectors have images $(1,1),(1,0),(1,1)$, respectively. Hence
    $$
    A=\begin{pmatrix}1&0&1\\0&1&0\end{pmatrix}.
    $$

  - **Solution 1.2**
    We have $p=-1+3x+x(x-1)$. Thus $[p]_B=(-1,3,1)^t$ and $[T(p)]_{B'}=(0,3)^t$. This gives $T(p)=(3,0)$, agreeing with $(-1+4,2-2)$.

---

- **Exercise 2**
  Let $V$ be the space of upper triangular real $2\times2$ matrices. Write
  $$
  B=\left(I,\begin{pmatrix}1&1\\0&0\end{pmatrix},E_{22}\right),\qquad B'=((1,0),(1,1)).
  $$
  Suppose $S\in\mathcal L(V,\mathbb R^2)$ has matrix $\begin{pmatrix}1&0&2\\0&1&-1\end{pmatrix}$ in these bases.

  1. Find the images of the vectors in $B$ in standard coordinates.
  2. For $X=\begin{pmatrix}a&b\\0&c\end{pmatrix}$, compute $[X]_B$ and $S(X)$.
  3. Determine the kernel, image, injectivity and surjectivity. Check rank–nullity.
  4. Solve $S(X)=(1,2)$.
  5. Show that the restriction to the diagonal subspace $D$ is bijective and find its inverse.

  - **Solution 2.1**
    A coordinate pair $(s,t)$ in $B'$ represents $(s+t,t)$. Reading the three columns gives $(1,0),(1,1),(1,-1)$.

  - **Solution 2.2**
    Comparing entries yields
    $$
    [X]_B=(a-b,b,c-a+b)^t,\qquad [S(X)]_{B'}=(-a+b+2c,a-c)^t.
    $$
    In standard coordinates $S(X)=(b+c,a-c)$.

  - **Solution 2.3**
    The kernel equations give $a=c$ and $b=-c$. Hence
    $$
    \ker S=\left\langle\begin{pmatrix}1&-1\\0&1\end{pmatrix}\right\rangle.
    $$
    The first two images span $\mathbb R^2$. The map is surjective and fails to be injective, with $1+2=3=\dim V$.

  - **Solution 2.4**
    Taking $c=t$ gives all solutions $X=\begin{pmatrix}2+t&1-t\\0&t\end{pmatrix}$, $t\in\mathbb R$.

  - **Solution 2.5**
    For $b=0$ the equations $(c,a-c)=(u,v)$ determine both entries uniquely. Thus $(S|_D)^{-1}(u,v)=\operatorname{diag}(u+v,u)$.

---

- **Exercise 3**
  On $\mathbb R_3[x]$ define $T(p)(x)=p(x+1)-p(x)$. Let $E=(1,x,x^2,x^3)$.

  1. Prove linearity and find $[T]_E$.
  2. Find monic $b_2,b_3$ of degrees two and three vanishing at zero with $T(b_2)=2x$ and $T(b_3)=3b_2$. Show that $B=(1,x,b_2,b_3)$ is a basis.
  3. Compute $[T]_B$ and the change-of-basis matrix $P$ from $B$ to $E$. Check the similarity relation.
  4. Solve $q(x+1)-q(x)=x^2$. What if $q(0)=0$?
  5. Deduce a formula for the sum of the first $n$ squares.

  - **Solution 3.1**
    Substitution and subtraction are linear. Applying $T$ in order gives $0,1,2x+1,3x^2+3x+1$, so
    $$
    [T]_E=\begin{pmatrix}0&1&1&1\\0&0&2&3\\0&0&0&3\\0&0&0&0\end{pmatrix}.
    $$

  - **Solution 3.2**
    Take $b_2=x(x-1)$ and $b_3=x(x-1)(x-2)$. Factoring the common factors from each difference gives $2x$ and $3x(x-1)$. Distinct leading degrees give four independent polynomials in dimension four.

  - **Solution 3.3**
    The columns record the images in $B$ and the basis polynomials in $E$, respectively.
    $$
    [T]_B=\begin{pmatrix}0&1&0&0\\0&0&2&0\\0&0&0&3\\0&0&0&0\end{pmatrix},
    \qquad P=\begin{pmatrix}1&0&0&0\\0&1&-1&2\\0&0&1&-3\\0&0&0&1\end{pmatrix}.
    $$
    Both $[T]_E P$ and $P[T]_B$ have the $E$-coordinate columns of $0,1,2x,3b_2$. Since $P$ is invertible, $[T]_B=P^{-1}[T]_E P$.

  - **Solution 3.4**
    As $x^2=b_2+x$ and $\ker T=\langle1\rangle$,
    $$
    q=\tfrac13 b_3+\tfrac12 b_2+C=\frac{x(x-1)(2x-1)}6+C.
    $$
    Exactly one solution satisfies $q(0)=0$, namely $C=0$.

  - **Solution 3.5**
    Sum $q(k+1)-q(k)=k^2$ from $1$ to $n$. The middle terms cancel, giving $q(n+1)-q(1)=n(n+1)(2n+1)/6$.

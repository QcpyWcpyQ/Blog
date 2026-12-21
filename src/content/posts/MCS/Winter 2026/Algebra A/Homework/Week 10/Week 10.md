---
title: "Week 10"
published: 2026-12-21
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

- **Exercise 1 (Representatives in a complement)**
  In $V=\mathbb R^4$ let
  $$
  \begin{aligned}
  W&=\operatorname{span}\{(1,1,0,1),(0,1,1,1)\},\\
  U&=\{x\in V:x_1+x_2=x_3+x_4=0\}.
  \end{aligned}
  $$
  Prove $V=U\oplus W$ and show that each class modulo $W$ has exactly one representative in $U$. Prove that
  $$
  B=\big((1,-1,0,0)+W,\ (0,0,1,-1)+W\big)
  $$
  is an ordered basis of $V/W$. Find the coordinates of $(2,1,4,0)+W$.

  - **Solution 1.1**
    Write $w=(a,a+b,b,a+b)$. For $x-w$ to belong to $U$ we need
    $$
    \begin{pmatrix}2&1\\1&2\end{pmatrix}\binom ab
    =\binom{x_1+x_2}{x_3+x_4}.
    $$
    The determinant is $3$, so every $x$ admits a unique decomposition $x=(x-w)+w$. This proves the direct sum.

  - **Solution 1.2**
    With $x=u+w$, we have $x+W=u+W$. If another $u'\in U$ represents the same class, then $u-u'\in U\cap W=\{0\}$.

  - **Solution 1.3**
    The restriction $U\to V/W$, $u\mapsto u+W$, is therefore a linear bijection. It takes the basis $(1,-1,0,0),(0,0,1,-1)$ of $U$ to $B$.

  - **Solution 1.4**
    For $x=(2,1,4,0)$ the right side is $(3,4)^t$. Thus $a=2/3$ and $b=5/3$. Subtracting $w$ gives
    $$
    u=(4/3,-4/3,7/3,-7/3),\qquad [x+W]_B=\binom{4/3}{7/3}.
    $$

---

- **Exercise 2 (Second isomorphism theorem)**
  For subspaces $U,W$ of a finite-dimensional $\mathbb F$-space $V$, prove that the following rule is well-defined and gives a linear isomorphism.
  $$
  \begin{aligned}
  T\colon U/(U\cap W)&\longrightarrow (U+W)/W,\\
  u+(U\cap W)&\longmapsto u+W.
  \end{aligned}
  $$
  Deduce the dimension formula for $U+W$ and identify $V/W$ and $V/U$ when $V=U\oplus W$.

  - **Solution 2.1**
    Equal classes on the left have $u-u'\in U\cap W$. In particular $u-u'\in W$, so $u+W=u'+W$.

  - **Solution 2.2**
    Write $[u]=u+(U\cap W)$. For $\alpha,\beta\in\mathbb F$,
    $$
    T(\alpha[u]+\beta[v])=(\alpha u+\beta v)+W
    =\alpha T([u])+\beta T([v]).
    $$
    The kernel is zero since $u\in U$ and $u+W=W$ imply $u\in U\cap W$. Every class $(u+w)+W$ equals $T([u])$, proving surjectivity.

  - **Solution 2.3**
    Equality of dimensions gives
    $$
    \dim U-\dim(U\cap W)=\dim(U+W)-\dim W.
    $$
    Rearranging yields $\dim(U+W)=\dim U+\dim W-\dim(U\cap W)$.

  - **Solution 2.4**
    For a direct sum $U\cap W=\{0\}$ and $U+W=V$. The two isomorphisms and their inverses are
    $$
    \begin{aligned}
    U&\longrightarrow V/W,&u&\longmapsto u+W,&(u+w)+W&\longmapsto u,\\
    W&\longrightarrow V/U,&w&\longmapsto w+U,&(u+w)+U&\longmapsto w.
    \end{aligned}
    $$

---

- **Exercise 3 (Right multiplication on a quotient)**
  Let $V=M_3(\mathbb R)$ and let $W$ be the upper triangular matrices. For which $C$ is $T_C(A+W)=AC+W$ a well-defined linear operator? Find a basis of $V/W$. For
  $$
  C_\lambda=\begin{pmatrix}\lambda&1&0\\0&\lambda&1\\0&0&\lambda\end{pmatrix},
  \qquad \lambda\in\mathbb R,
  $$
  find bases of the kernel and image of $T_{C_\lambda}$ and determine when it is invertible.

  - **Solution 3.1**
    Changing $A$ by $H\in W$ changes the product by $HC$. Thus we need $WC\subseteq W$. Choosing $H=I$ forces $C\in W$. Conversely the product of two upper triangular matrices is upper triangular. Linearity follows from distributivity and compatibility with scalars.

  - **Solution 3.2**
    Subtracting the upper triangular part leaves exactly the entries below the diagonal. With $e_{ij}=E_{ij}+W$, the ordered basis is $B=(e_{21},e_{31},e_{32})$.

  - **Solution 3.3**
    The three surviving entries $(x,y,z)=(a_{21},a_{31},a_{32})$ go to $(\lambda x,\lambda y,y+\lambda z)$. Hence
    $$
    [T_{C_\lambda}]_B=\begin{pmatrix}\lambda&0&0\\0&\lambda&0\\0&1&\lambda\end{pmatrix}.
    $$
    If $\lambda=0$, a kernel basis is $(e_{21},e_{32})$ and an image basis is $(e_{32})$. If $\lambda\ne0$, the kernel has the empty basis and the image has basis $B$.

  - **Solution 3.4**
    The determinant is $\lambda^3$, so precisely the nonzero values of $\lambda$ give invertible operators.

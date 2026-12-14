---
title: "Direct Sums"
published: 2026-12-09
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

- **Definition 1 (Internal Direct Sum)**
  Let $W_1,\ldots,W_k$ be subspaces of a vector space $V$ over $\mathbb F$. Recall that their sum is the subspace
  $$
  W=W_1+\cdots+W_k
   =\{w_1+\cdots+w_k\mid w_i\in W_i\}
   =\operatorname{span}(W_1\cup\cdots\cup W_k).
  $$
  The sum is **direct** if each $w\in W$ has a unique expression $w=w_1+\cdots+w_k$ with $w_i\in W_i$. We call it an **internal direct sum** and write
  $$
  W=W_1\oplus\cdots\oplus W_k.
  $$

- **Observation 1.1**
  It suffices to check uniqueness for the zero vector. Indeed, if $w_1+\cdots+w_k=w'_1+\cdots+w'_k$, then
  $$
  (w_1-w'_1)+\cdots+(w_k-w'_k)=0.
  $$
  Each difference belongs to the corresponding $W_i$. If zero has only the trivial decomposition, then $w_i=w'_i$ for every $i$.

- **Proposition 1.2 (Intersection Criterion)**
  The sum $W_1+\cdots+W_k$ is direct if and only if
  $$
  W_i\cap\bigl(W_1+\cdots+\widehat{W_i}+\cdots+W_k\bigr)=\{0\}
  \qquad\text{for every }i.
  $$
  The hat means that $W_i$ is omitted from the sum.

  - **Proof 1.2.1**
    Suppose the sum is direct. If $u\in W_i$ and $u=\sum_{j\ne i}w_j$ with $w_j\in W_j$, then $u+\sum_{j\ne i}(-w_j)=0$. Uniqueness forces $u=0$.

    Conversely, assume the intersections are trivial and let $\sum_{i=1}^k w_i=0$. For each $i$,
    $$
    w_i=-\sum_{j\ne i}w_j\in W_i\cap\sum_{j\ne i}W_j=\{0\}.
    $$
    Thus all the $w_i$ vanish. Observation 1.1 proves that the sum is direct.

- **Definition 1.3 (Direct Complement)**
  For two subspaces, the criterion reduces to $U\cap W=\{0\}$. A subspace $U$ is a **direct complement** of $W$ in $V$ if $V=W\oplus U$. This requires both $W+U=V$ and $W\cap U=\{0\}$.

- **Example 1.4**
  Let $W=\operatorname{span}\{w\}$ be a line through the origin in $\mathbb R^2$. Every other line $U$ through the origin is a direct complement of $W$. Indeed, a nonzero vector on each line gives a basis of $\mathbb R^2$. Thus a subspace can have many different complements.

  ![Two different lines U and U′ each complement the fixed line W in the plane.](./direct-complements.svg)

  If we take three distinct lines $W,U,U'$ together, all pairwise intersections are trivial. Yet $U+U'=\mathbb R^2$, so $W\cap(U+U')=W$. This explains why Proposition 1.2 uses the sum of all the other subspaces.

---

- **Proposition 2 (Dimension of a Direct Sum)**
  Suppose $W_1,\ldots,W_k$ are finite-dimensional and their sum is direct. Then
  $$
  \dim(W_1\oplus\cdots\oplus W_k)=\dim W_1+\cdots+\dim W_k.
  $$

  - **Proof 2.1**
    For two subspaces, choose bases $(u_1,\ldots,u_m)$ of $W_1$ and $(v_1,\ldots,v_n)$ of $W_2$. We claim that their concatenation is a basis of $W_1\oplus W_2$.

    Every vector in the sum is $\beta+\gamma$ with $\beta\in W_1$ and $\gamma\in W_2$. Expanding the two vectors in their respective bases proves spanning. For independence, suppose
    $$
    \underbrace{\sum_{i=1}^m a_i u_i}_{\beta\in W_1}
    +\underbrace{\sum_{j=1}^n b_j v_j}_{\gamma\in W_2}=0.
    $$
    Directness gives $\beta=\gamma=0$. Independence within each basis now gives $a_i=b_j=0$ for all $i,j$. The resulting basis has $m+n$ vectors.

    For the inductive step, let $U=W_1\oplus\cdots\oplus W_k$. In a direct sum of $k+1$ subspaces, Proposition 1.2 gives $U\cap W_{k+1}=\{0\}$. Apply the two-subspace case to $U\oplus W_{k+1}$, then use the induction hypothesis for $\dim U$.

- **Challenge 2.2**
  What is $\dim(W_1+W_2)$ when the sum need not be direct?

  - **Solution 2.2.1**
    On the product of the two vector spaces, define $A(w_1,w_2)=w_1+w_2$. Its image is $W_1+W_2$, and
    $$
    \ker A=\{(u,-u)\mid u\in W_1\cap W_2\}.
    $$
    The map $u\mapsto(u,-u)$ is an isomorphism onto this kernel. A basis of the product consists of the vectors $(u_i,0)$ and $(0,v_j)$ from Proof 2.1. Rank–nullity therefore gives
    $$
    \dim(W_1+W_2)=\dim W_1+\dim W_2-\dim(W_1\cap W_2).
    $$

---

- **Definition 3 (External Direct Sum)**
  Given vector spaces $V_1,\ldots,V_k$ over the same field $\mathbb F$, form the Cartesian product
  $$
  V=V_1\times\cdots\times V_k=\{(v_1,\ldots,v_k)\mid v_i\in V_i\}.
  $$
  Define addition and scalar multiplication coordinatewise.
  $$
  \begin{aligned}
  (v_1,\ldots,v_k)+(w_1,\ldots,w_k)&=(v_1+w_1,\ldots,v_k+w_k),\\
  \lambda(v_1,\ldots,v_k)&=(\lambda v_1,\ldots,\lambda v_k).
  \end{aligned}
  $$
  This vector space is the **external direct sum** $V_1\oplus\cdots\oplus V_k$. The construction supplies a common space in which each $V_i$ appears as a coordinate subspace.

- **Observation 3.1 (Inclusions and Projections)**
  For each $i,j$ we have linear maps
  $$
  \begin{aligned}
  \iota_i\colon V_i&\to V,&v_i&\mapsto(0,\ldots,0,v_i,0,\ldots,0),\\
  \pi_j\colon V&\to V_j,&(v_1,\ldots,v_k)&\mapsto v_j.
  \end{aligned}
  $$
  The only potentially nonzero entry of $\iota_i(v_i)$ is in position $i$. Hence
  $$
  \pi_j\circ\iota_i=
  \begin{cases}
  \operatorname{id}_{V_i},&j=i,\\
  0,&j\ne i.
  \end{cases}
  $$
  In particular, $\iota_i$ is injective and gives an isomorphism $V_i\cong\widetilde V_i$, where $\widetilde V_i=\Im\iota_i\subseteq V$.

- **Proposition 3.2**
  The external direct sum $V$ is the internal direct sum $\widetilde V_1\oplus\cdots\oplus\widetilde V_k$ of its coordinate subspaces.

  - **Proof 3.2.1**
    Every tuple admits the decomposition
    $$
    \begin{aligned}
    (v_1,\ldots,v_k)
    &=(v_1,0,\ldots,0)+\cdots+(0,\ldots,0,v_k)\\
    &=\iota_1(v_1)+\cdots+\iota_k(v_k).
    \end{aligned}
    $$
    If the same tuple equals $\sum_{i=1}^k\iota_i(v_i')$, applying $\pi_j$ gives $v_j=v_j'$ for every $j$. This proves uniqueness.

- **Corollary 3.3**
  If the $V_i$ are finite-dimensional, Proposition 2 gives
  $$
  \dim(V_1\oplus\cdots\oplus V_k)
  =\sum_{i=1}^k\dim\widetilde V_i=\sum_{i=1}^k\dim V_i.
  $$

- **Example 3.4 (Linear Maps with a Common Codomain)**
  Given $T\in\mathcal L(V,Z)$ and $S\in\mathcal L(W,Z)$, define
  $$
  T\oplus S\colon V\oplus W\to Z,\qquad (v,w)\mapsto T(v)+S(w).
  $$
  To check linearity, put $u_i=(v_i,w_i)$ for $i=1,2$. Then
  $$
  \begin{aligned}
  (T\oplus S)(\lambda u_1+u_2)
  &=T(\lambda v_1+v_2)+S(\lambda w_1+w_2)\\
  &=\lambda\bigl(T(v_1)+S(w_1)\bigr)+T(v_2)+S(w_2)\\
  &=\lambda(T\oplus S)(u_1)+(T\oplus S)(u_2).
  \end{aligned}
  $$
  Its restrictions to the two coordinate copies recover $T$ and $S$. These restrictions determine the map uniquely since $(v,w)=(v,0)+(0,w)$.

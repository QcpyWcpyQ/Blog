---
title: "The Algebra of Linear Maps"
published: 2026-11-30
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

- **Exercise 1**
  Let $V=\mathbb R^2$ and $W=\mathbb R_2[x]$, the space of real polynomials of degree at most two. Use the ordered bases
  $$
  B=(v_1,v_2)=((1,1),(1,-1)),\qquad C=(w_1,w_2,w_3)=(1,x,x^2).
  $$
  For $1\le i\le3$ and $1\le j\le2$, let $E_{ij}\colon V\to W$ send $v_j$ to $w_i$ and the other basis vector to zero.

  1. Find explicit formulas for all six $E_{ij}(a,b)$.
  2. Prove that the six transformations are linearly independent.

  Let $T\colon V\to W$ be given by $T(a,b)=(a+b)+(a-b)x+2bx^2$.

  3. Express $T$ as a linear combination of the $E_{ij}$.
  4. Find a basis and the dimension of $U=\{S\in \mathcal L(V,W):S(v_1)=S(v_2)\}$.

  - **Solution 1.1**
    Write $s=(a+b)/2$ and $t=(a-b)/2$. Then $(a,b)=sv_1+tv_2$. The triples of outputs are $(E_{11},E_{21},E_{31})(a,b)=(s,sx,sx^2)$ and $(E_{12},E_{22},E_{32})(a,b)=(t,tx,tx^2)$. Evaluating a zero linear combination on $v_j$ gives a zero combination of the independent $w_i$ for each column $j$, so all six coefficients vanish.

  - **Solution 1.2**
    The images of $v_1,v_2$ are $2+2x^2$ and $2x-2x^2$. Thus $T=2E_{11}+2E_{31}+2E_{22}-2E_{32}$. An element of $U$ has two identical columns, freely determined by one vector of $W$. A basis is $(E_{11}+E_{12},E_{21}+E_{22},E_{31}+E_{32})$, and $\dim U=3$.

---

- **Exercise 2**
  Let $D\colon\mathbb R_2[x]\to\mathbb R_1[x]$ and $M\colon\mathbb R_1[x]\to\mathbb R_2[x]$ be given by $D(p)=p'$ and $M(q)=xq$.

  1. Give the domain, codomain, kernel, and image of $D\circ M$ and $M\circ D$.
  2. Determine which composition is invertible.

  - **Solution 2.1**
    $D\circ M$ is an endomorphism of $\mathbb R_1[x]$ sending $a+bx$ to $a+2bx$. Its kernel is zero and its image is all of $\mathbb R_1[x]$, so it is invertible. $M\circ D$ is an endomorphism of $\mathbb R_2[x]$ sending $a+bx+cx^2$ to $bx+2cx^2$. Its kernel is $\langle1\rangle$ and its image is $\langle x,x^2\rangle$, so it is not invertible.

---

- **Exercise 3**
  Let $T\colon\mathbb R_4[x]\to M_{2\times2}(\mathbb R)$ be the linear transformation
  $$
  T(p)=\begin{pmatrix}p(0)&p(1)-p(0)\\p(0)-p(-1)&p(1)-p(-1)\end{pmatrix}.
  $$

  1. Find bases of $\ker T$ and $\operatorname{im}T$.
  2. Verify the rank–nullity theorem and determine whether $T$ is injective, surjective, or bijective.
  3. Find a subspace $U\subseteq\mathbb R_4[x]$ of the largest possible dimension on which $T$ is injective. Observe that $T(U)=\operatorname{im}T$. For your choice of $U$, find the inverse of $T|_U\colon U\to\operatorname{im}T$.

  - **Solution 3.1**
    A polynomial lies in the kernel exactly when it vanishes at $0,1,-1$. Thus a kernel basis is $(x(x^2-1),x^2(x^2-1))$. Every output has the form $\begin{pmatrix}a&b\\c&b+c\end{pmatrix}$. For any $a,b,c$, the polynomial
    $$
    p(x)=a+\tfrac{b+c}{2}x+\tfrac{b-c}{2}x^2
    $$
    gives this output. Taking $(a,b,c)$ to be the three standard unit vectors gives the image basis $(\begin{pmatrix}1&0\\0&0\end{pmatrix},\begin{pmatrix}0&1\\0&1\end{pmatrix},\begin{pmatrix}0&0\\1&1\end{pmatrix})$. Rank plus nullity is $3+2=5$. The map is neither injective nor onto its four-dimensional codomain, hence not bijective. On $U=\mathbb R_2[x]$ the displayed polynomial is the unique preimage, giving the inverse formula. No injective restriction can have dimension greater than the rank $3$.

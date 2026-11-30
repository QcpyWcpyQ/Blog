---
title: "Part IV — Bases and Dimension"
published: 2026-11-30
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

- **Exercise 1**
  Let $V=\mathbb R_3[x]$ be the space of real polynomials of degree at most three. Determine which subsets are subspaces. Justify your answers.

  1. $W_1=\{p\in V:p(1)+p(-1)=2p(0)\}$.
  2. $W_2=\{p\in V:p(0)=p(1)^2\}$.
  3. $W_3=\{p\in V:p(x)+p(-x)=0\text{ for every }x\in\mathbb R\}$.
  4. $W_4=\{p\in V:p\text{ has at least one real root}\}$.

  - **Solution 1.1**
    $W_1$ is the kernel of the linear functional $p\mapsto p(1)+p(-1)-2p(0)$. $W_2$ contains $1$ but not $2$, so scalar closure fails. $W_3$ consists of odd polynomials and equals $\langle x,x^3\rangle$. Finally $x$ and $1-x$ have real roots but their sum $1$ has none. Thus precisely $W_1,W_3$ are subspaces.

---

- **Exercise 2**
  For each $\lambda\in\mathbb R$, let $W_\lambda$ be the set of $(x_1,x_2,x_3,x_4)\in\mathbb R^4$ satisfying
  $$
  x_1+x_2+x_3=0,\qquad x_1+\lambda x_2+\lambda^2x_3=0.
  $$

  1. Prove $W_\lambda$ is a subspace for every $\lambda$.
  2. Find a basis for each $\lambda$.
  3. Determine $\dim W_\lambda$ as a function of $\lambda$.

  - **Solution 2.1**
    A homogeneous system defines a kernel, hence a subspace. Subtracting the two equations gives $(\lambda-1)(x_2+(\lambda+1)x_3)=0$. If $\lambda\ne1$, the solutions are $(\lambda s,-(\lambda+1)s,s,t)$, giving basis $((\lambda,-(\lambda+1),1,0),e_4)$ and dimension two. At $\lambda=1$ only the first constraint remains, giving basis $((-1,1,0,0),(-1,0,1,0),e_4)$ and dimension three.

---

- **Exercise 3**
  Let $B=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ and $W=\{A\in M_{2\times2}(\mathbb R):AB=BA\}$.

  1. Prove that $W$ is a subspace.
  2. Describe all its matrices.
  3. Find a basis and its dimension.

  - **Solution 3.1**
    $W$ is the kernel of the linear map $A\mapsto AB-BA$. For $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$ the products are $\begin{pmatrix}0&a\\0&c\end{pmatrix}$ and $\begin{pmatrix}c&d\\0&0\end{pmatrix}$. They agree exactly when $c=0$ and $d=a$. Thus $A=aI+bB$ uniquely, giving basis $(I,B)$ and dimension two.

---

- **Exercise 4**
  In $\mathbb R^4$, let $U=\langle(1,0,1,0),(0,1,0,1)\rangle$ and $W=\langle(1,1,1,1),(1,0,0,1)\rangle$.

  1. Find a basis of $U+W$.
  2. Find a basis of $U\cap W$.
  3. Determine the dimensions of $U,W,U+W,U\cap W$.
  4. Determine whether $U+W=\mathbb R^4$.

  - **Solution 4.1**
    Write $u,v$ for the two generators of $U$ and $s=(1,0,0,1)$. The first generator of $W$ is $u+v$, while $s\notin U$ since its first and third coordinates differ. Thus $(u,v,s)$ is a sum basis, and a vector $a(u+v)+bs$ lies in $U$ exactly when $b=0$. An intersection basis is $(u+v)$. The dimensions are $2,2,3,1$, respectively, so the sum is proper in $\mathbb R^4$.

---

- **Exercise 5**
  For each $t\in\mathbb R$, let $v_1=(1,0,0)$, $v_2=(1,1,0)$, and $v_3=(0,t,t^2-t)$.

  1. Determine all $t$ for which $\{v_1,v_2,v_3\}$ is a basis of $\mathbb R^3$.
  2. For each remaining $t$, find a basis of $W_t=\langle v_1,v_2,v_3\rangle$.
  3. Determine $\dim W_t$ for every $t$.

  - **Solution 5.1**
    $v_1,v_2$ are a basis of the coordinate plane $z=0$. The third vector lies outside this plane exactly when $t(t-1)\ne0$. Thus for $t\notin\{0,1\}$ the three form a basis and $\dim W_t=3$. At $0$ or $1$, $(v_1,v_2)$ is a basis and $\dim W_t=2$.

---

- **Exercise 6**
  Let $V=\mathbb R_3[x]$ be the real polynomials of degree at most three and let $W=\{p\in V:p(0)=0,\ p(1)=p(-1)\}$.

  1. Prove that $W$ is a subspace.
  2. Find a basis of $W$.
  3. Determine $\dim W$.
  4. Extend the basis to a basis of $V$.

  - **Solution 6.1**
    The constraints are homogeneous linear evaluation conditions. Writing $p=a+bx+cx^2+dx^3$ gives $a=0$ and $b=-d$. Thus $(x^2,x^3-x)$ is a basis and $\dim W=2$. Appending $1,x$ yields a basis of $V$, since these four polynomials span $1,x,x^2,x^3$.

---

- **Exercise 7**
  Let $V=\mathbb R_2[x]$ and consider $p_1=1-x$, $p_2=x-x^2$, $p_3=1+x+x^2$.

  1. Prove that $\{p_1,p_2,p_3\}$ is a basis of $V$.
  2. Prove $W=\{p\in V:p(1)=0\}$ is a subspace.
  3. Find a basis of $W$ and its dimension.
  4. Find a different basis of $W$.

  - **Solution 7.1**
    $W$ is the kernel of evaluation at $1$. Every member is $(1-x)(a+bx)$, so the independent pair $(p_1,p_2)$ is a basis of $W$ and $\dim W=2$. Since $p_3(1)=3$, adjoining $p_3$ gives a basis of $V$. A different basis of $W$ is $(p_1,p_1+p_2)=(1-x,1-x^2)$.

---

- **Exercise 8**
  Let $v_1=(1,1,0,0)$, $v_2=(0,1,1,0)$ and $W=\langle v_1,v_2\rangle\subseteq\mathbb R^4$.

  1. Prove that $\{v_1,v_2\}$ is linearly independent.
  2. Find $v_3,v_4$ completing it to a basis of $\mathbb R^4$.
  3. Find a different basis of $W$.
  4. Determine $\dim W$.

  - **Solution 8.1**
    The first and third coordinates of $av_1+bv_2$ recover $a,b$. Thus the pair is independent and $\dim W=2$. Take $v_3=e_3$, $v_4=e_4$: successive comparison of the four coordinates shows that the four columns are independent. Another basis of $W$ is $(v_1+v_2,v_2)$, since subtraction recovers $v_1$.

---

- **Exercise 9**
  Let $V$ be a vector space over $F$, and suppose $v_1,\ldots,v_n\in V$, $n\ge2$, with $v_n\in\langle v_1,\ldots,v_{n-1}\rangle$.

  1. Prove $\langle v_1,\ldots,v_n\rangle=\langle v_1,\ldots,v_{n-1}\rangle$.
  2. If $\{v_1,\ldots,v_n\}$ spans $V$, prove the first $n-1$ vectors also span $V$.
  3. Explain how to obtain a basis from a finite spanning set by removing redundant vectors.

  - **Solution 9.1**
    Substituting a combination of the first $n-1$ vectors for $v_n$ proves inclusion in the shorter span. The reverse inclusion follows by containment of generators. This proves part 2 as well. While the set is dependent, solve a nontrivial relation for a vector with nonzero coefficient and remove it. Each removal preserves the span and reduces the finite size. The remaining set is independent and spans $V$.

---

- **Exercise 10**
  Determine whether each statement is true or false. Give a proof or counterexample.

  1. Every nonempty subset of a vector space containing zero is a subspace.
  2. Every set of vectors containing zero is linearly dependent.
  3. Removing any vector from a basis of $V$ leaves a set that does not span $V$.
  4. If $S\subseteq T\subseteq V$ and $S$ spans $V$, then $T$ also spans $V$.
  5. If $v,w$ are linearly independent, then $\dim\langle v,w\rangle=2$.

  - **Solution 10.1**
    1. False. $\{0,1\}\subset\mathbb R$ is not closed under addition.
    2. True. Coefficient $1$ on the zero vector gives a nontrivial zero combination.
    3. True. Otherwise the removed vector would be a combination of the rest, contradicting independence.
    4. True. $V=\langle S\rangle\subseteq\langle T\rangle\subseteq V$.
    5. True. $(v,w)$ is a two-element basis of its span.

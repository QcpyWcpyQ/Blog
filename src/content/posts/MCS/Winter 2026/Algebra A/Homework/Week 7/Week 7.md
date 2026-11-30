---
title: "Week 7"
published: 2026-11-30
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

- **Exercise 1**
  Let $T\colon\mathbb R^2\to\mathbb R^3$ and $S\colon\mathbb R^3\to\mathbb R^2$ be the linear transformations
  $$
  T(x,y)=(x,y,x+y),\qquad S(u,v,w)=(u+w,v).
  $$

  1. Determine whether $T$ and $S$ are injective and whether they are surjective. Justify your answers.
  2. Find an explicit formula for $S\circ T$. Show that it is bijective and find its inverse.
  3. Is $T\circ S$ invertible?

  - **Solution 1.1**
    The first two coordinates of $T(x,y)$ recover the input, so $T$ is injective. Its image is the plane $w=u+v$. The map $S$ is surjective since $S(a,b,0)=(a,b)$, and its kernel is $\langle(1,0,-1)\rangle$, so it is not injective.

  - **Solution 1.2**
    $(S\circ T)(x,y)=(2x+y,y)$. Solving for $x,y$ gives the unique preimage $((a-b)/2,b)$ of every $(a,b)$, which is the inverse formula.

  - **Solution 1.3**
    $T\circ S$ kills the nonzero vector $(1,0,-1)$ and hence is not invertible.

---

- **Exercise 2**
  Let $P_k(\mathbb R)$ be the space of real polynomials of degree at most $k$, including the zero polynomial. Consider
  $$
  D\colon P_3(\mathbb R)\to P_2(\mathbb R),\quad D(p)=p',\qquad M\colon P_2(\mathbb R)\to P_3(\mathbb R),\quad M(q)=xq.
  $$

  1. Compute $(D\circ M)(a+bx+cx^2)$. Show that $D\circ M$ is invertible and give a formula for its inverse.
  2. Find the kernel and image of $M\circ D$. Determine whether it is injective, surjective, or bijective.
  3. Find the largest subspace $U\subseteq P_3(\mathbb R)$ for which $M\circ D$ restricts to a bijection $U\to U$.

  - **Solution 2.1**
    Differentiating $ax+bx^2+cx^3$ gives $a+2bx+3cx^2$. Each coefficient can be recovered, so $(D\circ M)^{-1}(a+bx+cx^2)=a+(b/2)x+(c/3)x^2$.

  - **Solution 2.2**
    $(M\circ D)(a+bx+cx^2+dx^3)=bx+2cx^2+3dx^3$. Its kernel is $\langle1\rangle$ and its image is $\langle x,x^2,x^3\rangle$. It is neither injective nor surjective, hence not bijective.

  - **Solution 2.3**
    On $U=\langle x,x^2,x^3\rangle$ the map scales the basis by $1,2,3$, so the restriction is bijective. Any subspace $U'$ on which the restriction is onto itself satisfies $U'=(M\circ D)(U')\subseteq U$. Thus $U$ is the largest such subspace.

---

- **Exercise 3**
  Let $T\colon U\to V$ and $S\colon V\to W$ be linear transformations between finite-dimensional vector spaces. Assume $S\circ T\colon U\to W$ is bijective.

  1. Prove that $T$ is injective and $S$ is surjective.
  2. Prove that $V=\operatorname{im}T\oplus\ker S$. **Hint.** Given $v\in V$, choose $u\in U$ such that $(S\circ T)(u)=S(v)$. What can you say about $v-T(u)$?
  3. Suppose also that $\dim U=\dim V$. Prove that both $T$ and $S$ are invertible. Express $(S\circ T)^{-1}$ in terms of $T^{-1}$ and $S^{-1}$, and verify the formula by composition.

  - **Solution 3.1**
    $\ker T\subseteq\ker(S\circ T)=\{0\}$, and $\operatorname{im}S\supseteq\operatorname{im}(S\circ T)=W$.

  - **Solution 3.2**
    Choose $u$ as in the hint. Then $S(v-Tu)=0$, so $v=Tu+(v-Tu)$ belongs to the sum. If $Tu\in\ker S$, then $STu=0$, so $u=0$. The intersection is trivial, proving the sum is direct.

  - **Solution 3.3**
    Injectivity and equal dimensions make $T$ bijective. Since $S=(S\circ T)\circ T^{-1}$, $S$ is bijective as well. The inverse is $T^{-1}\circ S^{-1}$, since $STT^{-1}S^{-1}=I_W$ and $T^{-1}S^{-1}ST=I_U$.

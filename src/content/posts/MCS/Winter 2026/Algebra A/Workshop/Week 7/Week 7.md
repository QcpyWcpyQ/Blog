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
  Let $T\colon\mathbb R^2\to\mathbb R^3$ and $S\colon\mathbb R^3\to\mathbb R^2$ be given by $T(x,y)=(x,y,x+y)$ and $S(a,b,c)=(a,c-a)$. Find explicit formulas for $S\circ T$ and $T\circ S$. Determine whether each composition is injective, surjective, or bijective. Justify your answers.

  - **Solution 1.1**
    $(S\circ T)(x,y)=(x,y)$ is the identity and hence bijective. $(T\circ S)(a,b,c)=(a,c-a,c)$ has kernel $\langle(0,1,0)\rangle$ and image the plane $z=x+y$. It is neither injective nor surjective, hence not bijective.

---

- **Exercise 2**
  Let $P_2(\mathbb R)$ be the space of real polynomials of degree at most two. For $t\in\mathbb R$, define
  $$
  J\colon\mathbb R^2\to P_2(\mathbb R),\quad J(a,b)=a+bx^2,\qquad E_t\colon P_2(\mathbb R)\to\mathbb R^2,\quad E_t(p)=(p(1),p(t)).
  $$
  Determine all $t$ for which $E_t\circ J$ is bijective. For every remaining $t$, find the kernel and image.

  - **Solution 2.1**
    $(E_t\circ J)(a,b)=(a+b,a+t^2b)$ has determinant $t^2-1$, so it is bijective exactly when $t\ne\pm1$. At either exceptional value the output is $(a+b,a+b)$, giving kernel $\langle(1,-1)\rangle$ and image $\langle(1,1)\rangle$.

---

- **Exercise 3**
  Define $T\colon P_2(\mathbb R)\to M_{2\times2}(\mathbb R)$ and $R\colon M_{2\times2}(\mathbb R)\to\mathbb R^3$ by
  $$
  T(p)=\begin{pmatrix}p(0)&p(1)-p(0)\\p(0)-p(-1)&p(1)-p(-1)\end{pmatrix},\qquad R\bigl(\begin{pmatrix}a&b\\c&d\end{pmatrix}\bigr)=(a,b,c).
  $$
  Prove that $R\circ T$ is bijective and find $(R\circ T)^{-1}(u,v,w)$ explicitly.

  - **Solution 3.1**
    For $p=a+bx+cx^2$, the output is $(a,b+c,b-c)$. Solving gives a unique polynomial for every triple:
    $$
    (R\circ T)^{-1}(u,v,w)=u+\tfrac{v+w}{2}x+\tfrac{v-w}{2}x^2.
    $$

---

- **Exercise 4**
  Let $T\colon U\to V$ and $S\colon V\to W$ be linear transformations between finite-dimensional real vector spaces. Assume $T$ is injective and $S$ is surjective. Prove that $S\circ T$ is bijective if and only if every $v\in V$ has a unique expression $v=y+z$ with $y\in\operatorname{im}T$ and $z\in\ker S$.

  - **Solution 4.1**
    Suppose $ST$ is bijective. Choose $u=(ST)^{-1}(Sv)$ and write $v=Tu+(v-Tu)$, where the second term is killed by $S$. If $Tu\in\ker S$, then $STu=0$, so $u=0$. The intersection is trivial, which makes the decomposition unique.

    Conversely, the unique decomposition makes $\operatorname{im}T\cap\ker S=\{0\}$. If $STu=0$, then $Tu$ lies in that intersection, and injectivity of $T$ gives $u=0$. Given $w\in W$, choose $v$ with $Sv=w$ and decompose it as $Tu+z$ with $Sz=0$. Then $STu=w$, proving surjectivity.

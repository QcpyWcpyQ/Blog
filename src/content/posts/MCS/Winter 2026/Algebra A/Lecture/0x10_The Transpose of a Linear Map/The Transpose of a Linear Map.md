---
title: "The Transpose of a Linear Map"
published: 2026-12-07
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

- **Definition 1 (Transpose of a Linear Map)**
  Let $V$ and $W$ be vector spaces over $\mathbb F$ and let $T\in\mathcal L(V,W)$. A functional $g\in W^*$ assigns a scalar to each vector in $W$. Applying $g$ to $T(v)$ gives a functional on $V$. The **transpose** of $T$ is the map
  $$
  T^t\colon W^*\to V^*,\qquad T^t(g)=g\circ T.
  $$
  Thus for every $g\in W^*$ and $v\in V$,
  $$
  \bigl(T^t(g)\bigr)(v)=g\bigl(T(v)\bigr).
  $$
  Since $T$ and $g$ are linear, their composite belongs to $V^*=\mathcal L(V,\mathbb F)$.

  ![The path from V through T and then g gives the functional Tᵗ(g) on V.](./transpose.svg)

- **Proposition 1.1**
  The transpose $T^t$ is linear, so $T^t\in\mathcal L(W^*,V^*)$.

  - **Proof 1.1.1**
    Let $g,h\in W^*$ and $\lambda\in\mathbb F$. For every $v\in V$,
    $$
    \begin{aligned}
    \bigl(T^t(\lambda g+h)\bigr)(v)
    &=(\lambda g+h)(T(v))\\
    &=\lambda g(T(v))+h(T(v))\\
    &=\bigl(\lambda T^t(g)+T^t(h)\bigr)(v).
    \end{aligned}
    $$
    The two functionals agree on every vector of $V$, so they are equal.

---

- **Theorem 2 (Kernel and Image of the Transpose)**
  Let $V,W$ be finite-dimensional and $T\colon V\to W$ be linear. Then
  $$
  \begin{aligned}
  \text{(i)}\quad &\ker T^t=(\Im T)^\circ,\\
  \text{(ii)}\quad &\dim\Im T^t=\dim\Im T,\\
  \text{(iii)}\quad &\Im T^t=(\ker T)^\circ.
  \end{aligned}
  $$
  The annihilator in (i) lies in $W^*$, and the one in (iii) lies in $V^*$.

  - **Proof 2.1**
    For (i), take $g\in W^*$. By definition,
    $$
    \begin{aligned}
    g\in\ker T^t
    &\iff T^t(g)=0\\
    &\iff g(T(v))=0\quad\text{for every }v\in V\\
    &\iff g\in(\Im T)^\circ.
    \end{aligned}
    $$
    This argument works in any dimension.

    For (ii), the domain of $T^t$ is $W^*$. Apply rank–nullity to $T^t$ and the dimension formula for the annihilator to $\Im T\subseteq W$.
    $$
    \begin{aligned}
    \dim\Im T^t
    &=\dim W^*-\dim\ker T^t\\
    &=\dim W-\dim(\Im T)^\circ\\
    &=\dim\Im T.
    \end{aligned}
    $$

  - **Exercise 2.2**
    Prove (iii).

    **Solution.** If $f\in\Im T^t$, then $f=T^t(g)$ for some $g\in W^*$. For every $v\in\ker T$, we have $f(v)=g(T(v))=g(0)=0$. Thus $\Im T^t\subseteq(\ker T)^\circ$. By (ii) and rank–nullity for $T$,
    $$
    \dim\Im T^t=\dim\Im T=\dim V-\dim\ker T
    =\dim(\ker T)^\circ.
    $$
    The inclusion is therefore an equality.

---

- **Theorem 3 (Matrix of the Transpose)**
  Let $\mathcal B=(v_1,\ldots,v_n)$ and $\mathcal B'=(w_1,\ldots,w_m)$ be ordered bases of $V$ and $W$. Write $\mathcal B^*=(f_1,\ldots,f_n)$ and $(\mathcal B')^*=(g_1,\ldots,g_m)$ for their dual bases. Then
  $$
  [T^t]_{(\mathcal B')^*\,\mathcal B^*}
  =\bigl([T]_{\mathcal B\,\mathcal B'}\bigr)^{\mathsf T}.
  $$

  - **Proof 3.1**
    Put $A=[T]_{\mathcal B\,\mathcal B'}$ and $C=[T^t]_{(\mathcal B')^*\,\mathcal B^*}$. To find the $i$th entry of column $j$ of $C$, expand $T^t(g_j)$ in the dual basis and evaluate at $v_i$.
    $$
    T^t(g_j)=\sum_{k=1}^n C_{kj}f_k
    \quad\Longrightarrow\quad
    C_{ij}=\bigl(T^t(g_j)\bigr)(v_i)=g_j(T(v_i)).
    $$
    Now expand $T(v_i)$ in $\mathcal B'$ and apply $g_j$.
    $$
    T(v_i)=\sum_{k=1}^m A_{ki}w_k
    \quad\Longrightarrow\quad
    g_j(T(v_i))=\sum_{k=1}^m A_{ki}\delta_{jk}=A_{ji}.
    $$
    Hence $C_{ij}=A_{ji}$ for all $i,j$, which gives $C=A^{\mathsf T}$.

- **Example 3.2**
  Consider $T\colon\mathbb R^3\to\mathbb R^2$ given by
  $$
  T(x,y,z)=(2x+y-z,3x+z).
  $$
  Let $(\varepsilon_1,\varepsilon_2)$ and $(e^1,e^2,e^3)$ be the coordinate functionals on $\mathbb R^2$ and $\mathbb R^3$, respectively. Evaluating the two output coordinates gives
  $$
  \begin{aligned}
  \bigl(T^t(\varepsilon_1)\bigr)(x,y,z)&=2x+y-z,
  & T^t(\varepsilon_1)&=2e^1+e^2-e^3,\\
  \bigl(T^t(\varepsilon_2)\bigr)(x,y,z)&=3x+z,
  & T^t(\varepsilon_2)&=3e^1+e^3.
  \end{aligned}
  $$
  These two coordinate columns are precisely the rows of the original matrix written vertically.
  $$
  [T]=\begin{pmatrix}2&1&-1\\3&0&1\end{pmatrix},
  \qquad
  [T^t]=\begin{pmatrix}2&3\\1&0\\-1&1\end{pmatrix}.
  $$

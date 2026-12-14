---
title: "Dual Bases and Transposes"
published: 2026-12-14
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

- **Exercise 1**
  On $V=\mathbb R_2[x]$, write $\varepsilon_t(p)=p(t)$. Find the ordered basis with dual basis $(\varepsilon_{-1},\varepsilon_0,\varepsilon_1)$. Express the functional $p\mapsto p'(0)$ in that dual basis.

  - **Solution 1.1**
    Each basis polynomial must equal one at its own node and zero at the other two. Factoring at the two zeros and normalizing gives
    $$
    B=\left(\frac{x(x-1)}2,1-x^2,\frac{x(x+1)}2\right).
    $$
    The evaluation matrix is the identity, proving independence and duality.

  - **Solution 1.2**
    Differentiate the three basis polynomials at zero. The coefficients are $-1/2,0,1/2$, so the functional is $(\varepsilon_1-\varepsilon_{-1})/2$. In particular $p'(0)=(p(1)-p(-1))/2$.

---

- **Exercise 2**
  In $V=M_2(\mathbb R)$ let $S=\left\{\begin{pmatrix}1&t\\t&1\end{pmatrix}:t\in\mathbb R\right\}$. Find a basis of its annihilator $S^0=\{f\in V^*:f|_S=0\}$.

  - **Solution 2.1**
    Write $e_{ij}(X)=X_{ij}$. A functional $\sum c_{ij}e_{ij}$ on a member of $S$ takes the value
    $$
    (c_{11}+c_{22})+t(c_{12}+c_{21}).
    $$
    Both coefficients must vanish. The two free coefficients give the independent functionals $e_{11}-e_{22}$ and $e_{12}-e_{21}$.

---

- **Exercise 3**
  Let $T\colon\mathbb R_2[x]\to\mathbb R^2$ be $T(p)=(p(1)-p(0),p'(0))$. Use $B=(1,x,x^2)$, the standard basis $C$ of $\mathbb R^2$ and their dual bases.

  1. Compute the matrices of $T$ and $T^t$ and compare them.
  2. Find bases of $\operatorname{im}T^t$ and $(\ker T)^0$ and verify equality.

  - **Solution 3.1**
    For $p=a+bx+cx^2$ the output is $(b+c,b)$. Composing each coordinate functional on the target with $T$ gives $b+c$ and $b$. Hence
    $$
    [T]_{B}^{C}=\begin{pmatrix}0&1&1\\0&1&0\end{pmatrix},
    \qquad [T^t]_{C^*}^{B^*}=\begin{pmatrix}0&0\\1&1\\1&0\end{pmatrix}=([T]_{B}^{C})^t.
    $$

  - **Solution 3.2**
    Write $B^*=(\beta_0,\beta_1,\beta_2)$. The image has basis $(\beta_1+\beta_2,\beta_1)$. The kernel consists of constants, so its annihilator has basis $(\beta_1,\beta_2)$. Subtracting the image generators recovers $\beta_2$, proving equality.

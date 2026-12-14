---
title: "Week 9"
published: 2026-12-14
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

- **Exercise 1**
  Let $V=\mathbb R_2[x]$ and define $f(p)=p(-1)$, $g(p)=p(1)$ and $h_t(p)=p'(t)$.

  1. For which $t$ is $(f,g,h_t)$ a basis of $V^*=\mathcal L(V,\mathbb R)$? Give a dependence in every exceptional case.
  2. Find the ordered basis of $V$ whose dual basis is $(f,g,h_1)$.

  - **Solution 1.1**
    Evaluating the functionals on $1,x,x^2$ gives
    $$
    \det\begin{pmatrix}1&-1&1\\1&1&1\\0&1&2t\end{pmatrix}=4t.
    $$
    Thus exactly $t\ne0$ works. At zero $2h_0=g-f$.

  - **Solution 1.2**
    For $p=a+bx+cx^2$ write $(u,v,w)=(p(-1),p(1),p'(1))$. Then $b=(v-u)/2$, $c=(w-b)/2$ and $a=(u+v)/2-c$. Reading off the multipliers of $u,v,w$ gives
    $$
    B=\left(\frac{(x-1)^2}{4},\frac{3+2x-x^2}{4},\frac{x^2-1}{2}\right).
    $$

---

- **Exercise 2**
  Let $S=\{vv^t:v\in\mathbb R^2\}\subseteq M_2(\mathbb R)$ with $v$ a column. Find a basis of $S^0$ in entry notation. For which $A$ is $(S\cup\{A\})^0=\{0\}$?

  - **Solution 2.1**
    For $v=(s,t)^t$ a functional with coefficients $(a,b,c,d)$ on the four entries takes the value $as^2+(b+c)st+dt^2$. Testing $(1,0),(0,1),(1,1)$ forces $a=d=0$ and $b+c=0$. Conversely these conditions suffice. A basis consists of $X\mapsto X_{12}-X_{21}$.

  - **Solution 2.2**
    The added condition eliminates every nonzero multiple of this functional precisely when $A_{12}\ne A_{21}$. These are all nonsymmetric $A$.

---

- **Exercise 3**
  Let $T(x,y,z)=(x-y,y-z,z-x)$ on $\mathbb R^3$ and $f_{a,b,c}(x,y,z)=ax+by+cz$.

  1. Determine all triples for which $T^t(g)=f_{a,b,c}$ is solvable and find every solution.
  2. Compute $\ker T$ and its annihilator directly. Compare with $\operatorname{im}T^t$.

  - **Solution 3.1**
    For $g=f_{u,v,w}$ composition gives $(a,b,c)=(u-w,v-u,w-v)$. Hence $a+b+c=0$ is necessary. If it holds, setting $w=s$ gives every solution
    $$
    g=f_{s+a,s+a+b,s},\qquad s\in\mathbb R.
    $$

  - **Solution 3.2**
    The kernel consists of multiples of $(1,1,1)$. Its annihilator therefore consists of all $f_{a,b,c}$ with $a+b+c=0$, exactly the image found above.

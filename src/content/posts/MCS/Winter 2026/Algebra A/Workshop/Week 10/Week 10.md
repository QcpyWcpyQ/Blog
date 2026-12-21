---
title: "Week 10"
published: 2026-12-21
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

- **Exercise 1 (Three subspaces)**
  Let $e_1,\ldots,e_6$ be the standard basis of $\mathbb R^6$. Define
  $$
  \begin{aligned}
  U&=\operatorname{span}\{e_1,e_2\},\qquad W=\operatorname{span}\{e_3,e_4\},\\
  Z_t&=\operatorname{span}\{e_1+e_3+te_5,\ e_2+e_4+(t-1)e_6\}.
  \end{aligned}
  $$
  Show that the pairwise intersections are trivial. For which real $t$ is $\mathbb R^6=U\oplus W\oplus Z_t$? Compute the dimension of the sum for all $t$ and decompose $(1,2,3,4,5,6)$ at $t=2$.

  - **Solution 1.1**
    Clearly $U\cap W=\{0\}$. A typical vector of $Z_t$ is
    $$
    z=(a,b,a,b,ta,(t-1)b).
    $$
    Membership in $U$ forces the third and fourth entries to vanish. Membership in $W$ forces the first two to vanish. Either condition gives $a=b=0$.

  - **Solution 1.2**
    For a direct sum of all three we also need $Z_t\cap(U+W)=\{0\}$. The first four coordinates are free in $U+W$, so the test is $ta=(t-1)b=0$. This forces both coefficients to vanish exactly when $t\notin\{0,1\}$. Then the six basis vectors together span $\mathbb R^6$.

  - **Solution 1.3**
    At $t=0$ the intersection with $U+W$ is spanned by $e_1+e_3$. At $t=1$ it is spanned by $e_2+e_4$. Thus
    $$
    \dim(U+W+Z_t)=
    \begin{cases}5&t=0\text{ or }1,\\6&\text{otherwise}.\end{cases}
    $$

  - **Solution 1.4**
    Matching the last two coordinates gives $a=5/2$ and $b=6$. In the order $U,W,Z_2$ the sum is
    $$
    \begin{aligned}
    (1,2,3,4,5,6)={}&(-3/2,-4,0,0,0,0)\\
    &+(0,0,1/2,-2,0,0)\\
    &+(5/2,6,5/2,6,5,6).
    \end{aligned}
    $$

---

- **Exercise 2 (Polynomial remainders)**
  Put $V=\mathbb R_4[x]$, $W=(x^2+1)\mathbb R_2[x]$ and $[p]=p+W$. Find a basis of $W$ and $\dim(V/W)$. Test $B=([x^3],[x^2+x])$ as an ordered basis and compute the coordinates of $[x^4+2x^3-3x^2+x+5]$. For which $\lambda$ are $[x^4+\lambda x^3+x^2+x]$ and $[x]$ dependent?

  - **Solution 2.1**
    Multiplication by $x^2+1$ is injective on $\mathbb R_2[x]$. It sends $1,x,x^2$ to a basis $x^2+1,x^3+x,x^4+x^2$ of $W$. Hence $\dim(V/W)=5-3=2$.

  - **Solution 2.2**
    Division by $x^2+1$ identifies each class with its unique remainder of degree at most one. The two remainders for $B$ are $-x$ and $x-1$. Their constant and linear coefficients show they are independent, so $B$ is a basis.

  - **Solution 2.3**
    Replacing $x^2,x^3,x^4$ by $-1,-x,1$ gives $9-x$. Comparing coefficients in $-ax+b(x-1)=9-x$ gives $b=-9$ and $a=-8$. The coordinate column is $(-8,-9)^t$.

  - **Solution 2.4**
    The first class reduces to $(1-\lambda)[x]$. The pair is dependent for every $\lambda\in\mathbb R$, including $\lambda=1$ when the first class vanishes.

---

- **Exercise 3 (A map between two quotients)**
  Let
  $$
  \begin{aligned}
  T(x_1,x_2,x_3,x_4)&=(x_1+x_2,x_2+x_3,x_3+x_4),\\
  W&=\operatorname{span}\{(1,-1,1,0),(0,1,-1,1)\}.
  \end{aligned}
  $$
  Find all planes $U\le\mathbb R^3$ such that $\widetilde T(v+W)=T(v)+U$ defines a linear map $\mathbb R^4/W\to\mathbb R^3/U$. Find bases for both quotients, the kernel and image, and give the matrix.

  - **Solution 3.1**
    The rule is independent of representatives exactly when $T(W)\subseteq U$. The generators map to $(0,0,1)$ and $(1,0,0)$. They already span a plane, so the only choice is $U=\{(r,0,s):r,s\in\mathbb R\}$. Linearity follows from that of $T$.

  - **Solution 3.2**
    Write $e_i$ and $d_j$ for the standard basis vectors in the domain and codomain. Every element of $W$ has the form $(a,-a+b,a-b,b)$. If its last two entries vanish, then $a=b=0$. Thus $B=(e_1+W,e_2+W)$ is independent and has the required size two. Take $D=(d_2+U)$ in the one-dimensional target.

  - **Solution 3.3**
    Only the middle coordinate $x_2+x_3$ survives in the target. In particular $\widetilde T(e_1+W)=0$ and $\widetilde T(e_2+W)=d_2+U$. A kernel basis is $(e_1+W)$ and an image basis is $D$.

  - **Solution 3.4**
    Reading off the two columns gives $[\widetilde T]_{D\leftarrow B}=\begin{pmatrix}0&1\end{pmatrix}$.

---

- **Exercise 4 (Trace functionals)**
  Let $V=M_3(\mathbb R)$, let $W$ consist of skew-symmetric matrices, and put $[A]=A+W$. When does $f_C([A])=\operatorname{tr}(CA)$ belong to $(V/W)^*=\mathcal L(V/W,\mathbb R)$? Give an ordered basis $B$ and its dual $B^*$ in this form. Find the coordinates of $f_C$ and a basis of its kernel for
  $$
  C=\begin{pmatrix}1&2&0\\2&0&1\\0&1&-1\end{pmatrix}.
  $$

  - **Solution 4.1**
    The functional must vanish on every change of representative from $W$. Since $E_{ij}-E_{ji}$ for $i<j$ form a basis of $W$, the conditions are
    $$
    \operatorname{tr}\big(C(E_{ij}-E_{ji})\big)=c_{ji}-c_{ij}=0.
    $$
    Thus exactly the symmetric $C$ work.

  - **Solution 4.2**
    Let $B=(b_1,\ldots,b_6)=([E_{11}],[E_{22}],[E_{33}],[E_{12}],[E_{13}],[E_{23}])$. Since $[E_{ij}]=[E_{ji}]$, these six classes span. The dimension is $9-3=6$, so they form a basis.

  - **Solution 4.3**
    Put $S_{ij}=E_{ij}+E_{ji}$. As $f_C([E_{ij}])=c_{ji}$, the ordered dual basis is
    $$
    B^*=(f_{E_{11}},f_{E_{22}},f_{E_{33}},f_{S_{12}},f_{S_{13}},f_{S_{23}}).
    $$

  - **Solution 4.4**
    Evaluation on $B$ gives $[f_C]_{B^*}=(1,0,-1,2,0,1)^t$. The kernel equation is $x_1-x_3+2x_4+x_6=0$. Taking $x_2,\ldots,x_6$ in turn as the free coordinate gives the basis
    $$
    (b_2,\ b_3+b_1,\ b_4-2b_1,\ b_5,\ b_6-b_1).
    $$

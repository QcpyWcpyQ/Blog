---
title: "Linear Functionals"
published: 2026-12-07
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

- **Definition 1 (Linear Functionals and the Dual Space)**
  A **linear functional** on a vector space $V$ over a field $\mathbb F$ is a linear map $f\colon V\to\mathbb F$. The **dual space** of $V$ is the vector space of all such maps,
  $$
  V^*=\mathcal L(V,\mathbb F)
     =\{f\colon V\to\mathbb F\mid f\text{ is linear}\}.
  $$
  Addition and scalar multiplication are defined pointwise. For $f,g\in V^*$ and $a,b\in\mathbb F$, we have $(af+bg)(v)=af(v)+bg(v)$ for every $v\in V$.

- **Remark 1.1**
  If $V$ is finite-dimensional, then $\dim V^*=\dim V$. Indeed, the dimension formula for a space of linear maps gives $\dim \mathcal L(V,\mathbb F)=(\dim V)\cdot 1=\dim V$.

- **Example 1.2**
  1. **Sum of matrix entries.** For $A=(a_{ij})\in M_{m\times n}(\mathbb F)$, the map
     $$
     f(A)=\sum_{i=1}^{m}\sum_{j=1}^{n}a_{ij}
     $$
     is a linear functional because matrix addition and scalar multiplication act entry by entry.
  2. **Trace.** For a square matrix $A=(a_{ij})\in M_{n\times n}(\mathbb F)$, summing the diagonal entries gives the linear functional
     $$
     \operatorname{tr}(A)=\sum_{i=1}^{n}a_{ii}.
     $$
  3. **Evaluation.** Fix $\alpha\in\mathbb F$. The map $\operatorname{ev}_\alpha\colon\mathbb F[x]\to\mathbb F$ sends $p$ to $p(\alpha)$. It is linear since $(ap+bq)(\alpha)=ap(\alpha)+bq(\alpha)$ for all $p,q\in\mathbb F[x]$ and $a,b\in\mathbb F$.

- **Example 1.3 (Coordinate Functionals)**
  Let $\mathcal B=(v_1,\ldots,v_n)$ be an ordered basis of $V$. If $v=\sum_{j=1}^n c_jv_j$, its coordinate column is $[v]_{\mathcal B}=(c_1,\ldots,c_n)^{\mathsf T}$. Let $\pi_i\colon\mathbb F^n\to\mathbb F$ select the $i$-th entry. For $1\leqslant i\leqslant n$, the composite
  $$
  f_i=\pi_i\circ[\,\cdot\,]_{\mathcal B},\qquad
  f_i(v)=\bigl([v]_{\mathcal B}\bigr)_i=c_i
  $$
  belongs to $V^*$ because both the coordinate map and the projection are linear.

  ![The coordinate map sends v to its coordinate column, and the projection selects its ith entry. Their composite sends v directly to the scalar cᵢ.](./coordinate-functional.svg)

  Since $[v_j]_{\mathcal B}$ is the $j$-th standard coordinate vector, its $i$-th entry is the Kronecker delta $\delta_{ij}$.
  $$
  f_i(v_j)=\delta_{ij}=
  \begin{cases}
  1,&i=j,\\
  0,&i\ne j.
  \end{cases}
  $$
  These values uniquely determine each $f_i$ because a linear map is determined by its values on a basis.

---

- **Theorem 2 (Dual Basis Theorem)**
  Let $\mathcal B=(v_1,\ldots,v_n)$ be an ordered basis of $V$. The coordinate functionals $f_1,\ldots,f_n$ characterised by $f_i(v_j)=\delta_{ij}$ form a basis of $V^*$. The ordered basis $\mathcal B^*=(f_1,\ldots,f_n)$ is called the **dual basis** of $\mathcal B$.

  - **Proof 2.1**
    Suppose $\sum_{i=1}^n\lambda_i f_i=0$ in $V^*$. For each $j$, evaluate this equality at $v_j$ to isolate the coefficient $\lambda_j$.
    $$
    0=\left(\sum_{i=1}^n\lambda_i f_i\right)(v_j)
     =\sum_{i=1}^n\lambda_i\delta_{ij}
     =\lambda_j.
    $$
    Thus all coefficients vanish and the functionals are linearly independent. By Remark 1.1, $\dim V^*=n$, so these $n$ functionals form a basis.

- **Observation 2.2 (Coordinates in a Basis and Its Dual)**
  If $f=\sum_{i=1}^n\mu_i f_i$, evaluating at $v_j$ gives $f(v_j)=\sum_{i=1}^n\mu_i\delta_{ij}=\mu_j$. Similarly, if $v=\sum_{i=1}^n\lambda_i v_i$, applying $f_j$ gives $f_j(v)=\sum_{i=1}^n\lambda_i\delta_{ji}=\lambda_j$. Thus each expansion can be read off by evaluation.
  $$
  \begin{aligned}
  v&=\sum_{i=1}^n f_i(v)\,v_i,
  & [v]_{\mathcal B}&=\bigl(f_1(v),\ldots,f_n(v)\bigr)^{\mathsf T},\\[4pt]
  f&=\sum_{i=1}^n f(v_i)\,f_i,
  & [f]_{\mathcal B^*}&=\bigl(f(v_1),\ldots,f(v_n)\bigr)^{\mathsf T}.
  \end{aligned}
  $$

- **Example 2.3 (Evaluation at Three Points)**
  Let $V=\mathbb R_2[x]$, the space of real polynomials of degree at most two, and let $f_t\in V^*$ be evaluation at $t$, so $f_t(p)=p(t)$. Consider the ordered triple $(f_{-1},f_0,f_1)$.

  - **Question 2.3.1**  
    Are these three functionals linearly independent?

    **Answer.** Suppose $a f_{-1}+b f_0+c f_1=0$. Evaluating this functional on $1$, $x$, and $x^2$, respectively, gives
    $$
    \begin{aligned}
    a+b+c&=0,\\
    -a+c&=0,\\
    a+c&=0.
    \end{aligned}
    $$
    The last two equations give $a=c=0$, and the first then gives $b=0$. The functionals are linearly independent and hence form a basis of the three-dimensional space $V^*$.

  - **Question 2.3.2**  
    Is $(f_{-1},f_0,f_1)$ the dual basis of $(1,x,x^2)$?

    **Answer.** The values on the monomials give the following table.
    $$
    \begin{array}{c|rrr}
       & 1 & x & x^2\\ \hline
    f_{-1} & 1 & -1 & 1\\
    f_0    & 1 &  0 & 0\\
    f_1    & 1 &  1 & 1
    \end{array}
    $$
    A dual basis would give the identity matrix. Here, for instance, the first functional gives $f_{-1}(x)=-1$, whereas the first dual functional must vanish on the second basis vector. Thus the answer is no.

  - **Question 2.3.3**  
    Which ordered basis $\mathcal B=(p_1,p_2,p_3)$ of $V$ has $\mathcal B^*=(f_{-1},f_0,f_1)$?

    **Answer.** Each $p_i$ must equal $1$ at its own evaluation point and $0$ at the other two. For $p_1$, the zeros at $0$ and $1$ give the product $x(x-1)$. Its value at $-1$ is $2$, so we divide by $2$. Applying the same construction at $0$ and $1$ gives
    $$
    p_1(x)=\frac{x(x-1)}2,\qquad
    p_2(x)=\frac{(x+1)(x-1)}{-1}=1-x^2,\qquad
    p_3(x)=\frac{(x+1)x}2.
    $$
    Their values at the three points are
    $$
    \begin{array}{c|ccc}
      & p_1 & p_2 & p_3\\ \hline
    -1 & 1 & 0 & 0\\
     0 & 0 & 1 & 0\\
     1 & 0 & 0 & 1
    \end{array}
    $$
    To check independence, suppose $q=a p_1+b p_2+c p_3$ is the zero polynomial. The table gives $a=f_{-1}(q)=0$, $b=f_0(q)=0$, and $c=f_1(q)=0$. Thus the three polynomials form a basis of $V$, and the same table verifies that $(f_{-1},f_0,f_1)$ is its dual basis.

    In this basis, the coordinates of any $p\in V$ are its three values. Observation 2.2 gives the interpolation formula
    $$
    p=p(-1)p_1+p(0)p_2+p(1)p_3.
    $$

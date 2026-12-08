---
title: "Representation of Linear Maps by Matrices"
published: 2026-11-25
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

- **Definition 1**
  Let $V$ and $W$ be finite-dimensional vector spaces over $\mathbb F$, with ordered bases $\mathcal B=(v_1,\ldots,v_n)$ and $\mathcal B'=(w_1,\ldots,w_m)$, respectively. Given a linear map $T\colon V\to W$, write
  $$
  T(v_j)=\sum_{i=1}^{m}a_{ij}w_i,\qquad 1\le j\le n.
  $$
  Since $\mathcal B'$ is a basis of $W$, the coefficients $a_{ij}\in\mathbb F$ are uniquely determined. The matrix $A\in M_{m\times n}(\mathbb F)$ with entries $A_{ij}=a_{ij}$, where $1\le i\le m$ and $1\le j\le n$, is the matrix of $T$ with respect to $\mathcal B$ and $\mathcal B'$.

  Let $v=\sum_{j=1}^{n}\lambda_jv_j$, so that $[v]_{\mathcal B}=(\lambda_1,\ldots,\lambda_n)^{\mathsf T}$. By linearity,
  $$
  \begin{aligned}
  T(v)
  &=T\left(\sum_{j=1}^{n}\lambda_jv_j\right)\\
  &=\sum_{j=1}^{n}\lambda_jT(v_j)\\
  &=\sum_{j=1}^{n}\lambda_j\sum_{i=1}^{m}a_{ij}w_i\\
  &=\sum_{i=1}^{m}\left(\sum_{j=1}^{n}a_{ij}\lambda_j\right)w_i.
  \end{aligned}
  $$
  The coefficient of $w_i$ is the $i$th entry of $A[v]_{\mathcal B}$. Thus
  $$
  [T(v)]_{\mathcal B'}=A[v]_{\mathcal B}\qquad\text{for every }v\in V.
  $$

- **Theorem 1.1 (Theorem 4.16)**
  Let $V$ and $W$ be finite-dimensional $\mathbb F$-vector spaces of dimensions $n$ and $m$, with ordered bases $\mathcal B$ and $\mathcal B'$, respectively. Given a linear map $T\colon V\to W$, there exists a matrix $A\in M_{m\times n}(\mathbb F)$ such that
  $$
  [T(v)]_{\mathcal B'}=A[v]_{\mathcal B}\qquad\text{for every }v\in V.
  $$
  Moreover, the assignment $T\mapsto A$ is a bijection from $\mathcal L(V,W)$ to $M_{m\times n}(\mathbb F)$.

  - **Exercise 1.1.1**
    Prove that the assignment $T\mapsto A$ is a bijection.

    **Hint.** If $A$ represents $T$, its $j$th column is the coordinate vector $[T(v_j)]_{\mathcal B'}$. Thus
    $$
    A=\begin{pmatrix}
    \vert&&\vert\\
    [T(v_1)]_{\mathcal B'}&\cdots&[T(v_n)]_{\mathcal B'}\\
    \vert&&\vert
    \end{pmatrix}.
    $$
    Conversely, given $A=(a_{ij})$, define $T_A\colon V\to W$ on the basis $\mathcal B$ by
    $$
    T_A(v_j)=\sum_{i=1}^{m}a_{ij}w_i
    $$
    and extend linearly. Consider the maps
    $$
    \begin{aligned}
    \Psi&\colon \mathcal L(V,W)\to M_{m\times n}(\mathbb F), & T&\mapsto A,\\
    \varphi&\colon M_{m\times n}(\mathbb F)\to \mathcal L(V,W), & A&\mapsto T_A.
    \end{aligned}
    $$
    Show that $\varphi\circ\Psi=\operatorname{id}_{\mathcal L(V,W)}$ and $\Psi\circ\varphi=\operatorname{id}_{M_{m\times n}(\mathbb F)}$.

    **Proof.** Fix $T\in \mathcal L(V,W)$ and let $A=\Psi(T)$. For each $j$, the entries of column $j$ of $A$ are the coordinates of $T(v_j)$, so
    $$
    (\varphi\circ\Psi)(T)(v_j)=T_A(v_j)=\sum_{i=1}^{m}a_{ij}w_i=T(v_j).
    $$
    The two linear maps agree on the basis $\mathcal B$, so they agree on all of $V$. Thus $(\varphi\circ\Psi)(T)=T$.

    Now fix $A\in M_{m\times n}(\mathbb F)$. By the definition of $T_A$, the coordinates of $T_A(v_j)$ are $a_{1j},\ldots,a_{mj}$. Thus column $j$ of $\Psi(T_A)$ is column $j$ of $A$ for every $j$, giving $(\Psi\circ\varphi)(A)=A$. The two maps are inverses, so $\Psi$ is a bijection.

- **Question 1.2**
  Under the bijection in Theorem 1.1, which linear map corresponds to the zero matrix?

  - **Answer 1.2.1**
    The zero matrix corresponds to the zero map $T\colon V\to W$, given by $T(v)=0_W$ for every $v\in V$. Indeed, each column of the zero matrix gives $[T(v_j)]_{\mathcal B'}=0$, so $T$ vanishes on every basis vector and hence on all of $V$.

- **Theorem 1.3 (Theorem 4.17)**
  The bijection $\Psi\colon \mathcal L(V,W)\to M_{m\times n}(\mathbb F)$ in Theorem 1.1 is an isomorphism of vector spaces.

  - **Proof 1.3.1**
    Since $\Psi$ is a bijection, it suffices to prove that it is linear. Let $T,S\in \mathcal L(V,W)$, and let $A=\Psi(T)$ and $B=\Psi(S)$ be their matrices with respect to $\mathcal B$ and $\mathcal B'$. For each $\lambda\in\mathbb F$, we show that $\lambda A+B$ represents $\lambda T+S$.

    The $j$th column of the matrix representing $\lambda T+S$ is $[(\lambda T+S)(v_j)]_{\mathcal B'}$. Taking coordinates in $\mathcal B'$ is linear, so
    $$
    \begin{aligned}
    [(\lambda T+S)(v_j)]_{\mathcal B'}
    &=[\lambda T(v_j)+S(v_j)]_{\mathcal B'}\\
    &=\lambda[T(v_j)]_{\mathcal B'}+[S(v_j)]_{\mathcal B'}\\
    &=\lambda\operatorname{col}_j(A)+\operatorname{col}_j(B)\\
    &=\operatorname{col}_j(\lambda A+B).
    \end{aligned}
    $$
    The matrices agree in every column. Thus $\Psi(\lambda T+S)=\lambda A+B=\lambda\Psi(T)+\Psi(S)$, which proves that $\Psi$ is linear and hence an isomorphism.

- **Example 1.4**
  Let $\mathbb F$ be $\mathbb Q$, $\mathbb R$, or $\mathbb C$, and let $\mathbb F_k[x]$ denote the space of polynomials of degree at most $k$ over $\mathbb F$, including the zero polynomial. Consider the differentiation operator
  $$
  D\colon\mathbb F_3[x]\to\mathbb F_2[x],\qquad p\mapsto p'.
  $$
  With respect to the canonical bases $\mathcal B=(1,x,x^2,x^3)$ and $\mathcal B'=(1,x,x^2)$, the columns of the matrix of $D$ are the coordinates of
  $$
  D(1)=0,\qquad D(x)=1,\qquad D(x^2)=2x,\qquad D(x^3)=3x^2.
  $$
  Thus the representing matrix is
  $$
  A=\begin{pmatrix}
  0&1&0&0\\
  0&0&2&0\\
  0&0&0&3
  \end{pmatrix}.
  $$

  - **Question 1.4.1**
    Is $D$ surjective? Answer using $A$.

    **Answer.** Yes. The last three columns of $A$ form a diagonal matrix with nonzero diagonal entries $1,2,3$, so they span $\mathbb F^3$.

    In polynomial terms, surjectivity means that every $f\in\mathbb F_2[x]$ has an antiderivative $p\in\mathbb F_3[x]$. Write $f=a+bx+cx^2$. Since $[Dp]_{\mathcal B'}=A[p]_{\mathcal B}$, finding such a $p$ is equivalent to solving $AX=[f]_{\mathcal B'}$ for $X=[p]_{\mathcal B}$. Indeed,
    $$
    \begin{pmatrix}
    0&1&0&0\\
    0&0&2&0\\
    0&0&0&3
    \end{pmatrix}
    \begin{pmatrix}t\\a\\b/2\\c/3\end{pmatrix}
    =\begin{pmatrix}a\\b\\c\end{pmatrix}.
    $$
    The full solution set is
    $$
    \left\{\left(t,a,\frac b2,\frac c3\right)^{\mathsf T}:t\in\mathbb F\right\}.
    $$

  - **Question 1.4.2**
    What is an antiderivative of $f=-1+2x+x^2$?

    **Answer.** Here $[f]_{\mathcal B'}=(-1,2,1)^{\mathsf T}$, so $[p_t]_{\mathcal B}=(t,-1,1,1/3)^{\mathsf T}$. The antiderivatives are
    $$
    p_t=t-x+x^2+\frac{x^3}{3},\qquad t\in\mathbb F.
    $$
    Differentiating gives $D(p_t)=-1+2x+x^2=f$.

- **Remark 1.5**
  We have just proved that if $\dim V=n$ and $\dim W=m$, then
  $$
  \mathcal L(V,W)\cong M_{m\times n}(\mathbb F).
  $$
  The dimension formulas also imply that the two spaces are isomorphic, since
  $$
  \dim \mathcal L(V,W)=nm,\qquad \dim M_{m\times n}(\mathbb F)=nm.
  $$

- **Example 1.6**
  Consider the linear map
  $$
  T\colon\mathbb R_2[x]\to\mathbb R_2[x],\qquad p(x)\mapsto p(2-x).
  $$
  To represent $T$ in the canonical basis $\mathcal B=(1,x,x^2)$, compute the images of its basis vectors.
  $$
  T(1)=1,\qquad T(x)=2-x,\qquad T(x^2)=(2-x)^2=4-4x+x^2.
  $$
  Their coordinate vectors are the columns of the matrix
  $$
  A=\begin{pmatrix}
  1&2&4\\
  0&-1&-4\\
  0&0&1
  \end{pmatrix}.
  $$

  Is there a basis in which $T$ has a simpler matrix? Since $T(x-1)=(2-x)-1=1-x=-(x-1)$, take $\mathcal B'=(1,x-1,(x-1)^2)$ as the basis for both the domain and the codomain. The map fixes $1$ and sends $(x-1)^2$ to $(1-x)^2=(x-1)^2$. Its matrix in this basis is therefore
  $$
  A'=\begin{pmatrix}
  1&0&0\\
  0&-1&0\\
  0&0&1
  \end{pmatrix}.
  $$

- **Example 1.7**
  Let $T\colon\mathbb R^2\to\mathbb R^2$ be the orthogonal projection onto the line $L=\{(a,b)\in\mathbb R^2:a=b\}$. To find $T(x,y)$, draw the line through $(x,y)$ perpendicular to $L$. Its direction is $(1,-1)$, so it has the parametrization
  $$
  R_{x,y}(t)=(x+t,y-t),\qquad t\in\mathbb R.
  $$

  ![Points projected perpendicularly onto the line L, where x equals y.](./orthogonal-projection.svg)

  The projection is the unique point on this line whose two coordinates are equal. Solving $x+t=y-t$ gives $2t=y-x$, so
  $$
  T(x,y)=R_{x,y}\!\left(\frac{y-x}{2}\right)
  =\left(\frac{x+y}{2},\frac{x+y}{2}\right).
  $$

  In the standard basis $\mathcal B=(e_1,e_2)$, both $T(e_1)$ and $T(e_2)$ equal $(1/2,1/2)$. These give the two columns of the matrix
  $$
  A=\begin{pmatrix}
  \tfrac12&\tfrac12\\
  \tfrac12&\tfrac12
  \end{pmatrix}.
  $$

  Now take $\mathcal B'=(e_1+e_2,-e_1+e_2)$. The first basis vector lies on $L$, so the projection fixes it. The second is perpendicular to $L$, so it projects to the origin. The formula gives the same result.
  $$
  T(1,1)=(1,1),\qquad T(-1,1)=(0,0).
  $$
  Thus the matrix in $\mathcal B'$ is
  $$
  A'=\begin{pmatrix}1&0\\0&0\end{pmatrix}.
  $$

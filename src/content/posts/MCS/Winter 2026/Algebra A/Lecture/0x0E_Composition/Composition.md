---
title: "Composition"
published: 2026-12-02
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

- **Notation 1**
  Let $T\colon V\to W$ be a linear map between finite-dimensional vector spaces over $\mathbb F$. Let $\mathcal B$ and $\mathcal B'$ be ordered bases of $V$ and $W$, respectively. Write $[T]_{\mathcal B\mathcal B'}$ for the matrix of $T$ with respect to these bases, so that
  $$
  [T(v)]_{\mathcal B'}=[T]_{\mathcal B\mathcal B'}[v]_{\mathcal B}
  \qquad\text{for every }v\in V.
  $$
  For an endomorphism $T\colon V\to V$, write $[T]_{\mathcal B}$ for $[T]_{\mathcal B\mathcal B}$ when the same basis is used in the domain and codomain.

- **Theorem 1.1**
  Let $T\colon V\to W$ and $S\colon W\to Z$ be linear maps, and let $\mathcal B$, $\mathcal B'$, and $\mathcal B''$ be ordered bases of $V$, $W$, and $Z$, respectively. Then the matrix of the composition $ST=S\circ T$ satisfies
  $$
  [ST]_{\mathcal B\mathcal B''}
  =[S]_{\mathcal B'\mathcal B''}[T]_{\mathcal B\mathcal B'}.
  $$

  - **Proof 1.1.1**
    For every $v\in V$, compute the coordinates of $S(T(v))$ in $\mathcal B''$ in two ways.
    $$
    \begin{aligned}
    [ST]_{\mathcal B\mathcal B''}[v]_{\mathcal B}
    &=[S(T(v))]_{\mathcal B''}\\
    &=[S]_{\mathcal B'\mathcal B''}[T(v)]_{\mathcal B'}\\
    &=[S]_{\mathcal B'\mathcal B''}[T]_{\mathcal B\mathcal B'}[v]_{\mathcal B}.
    \end{aligned}
    $$
    Taking $v$ to be each successive vector of $\mathcal B$ makes $[v]_{\mathcal B}$ the corresponding standard coordinate vector. The two matrices therefore agree in every column.

- **Corollary 1.2**
  Let $T\in\operatorname{End}(V)$. For any ordered basis $\mathcal B$ of $V$, the map $T$ is invertible if and only if $[T]_{\mathcal B}$ is invertible. In that case,
  $$
  [T^{-1}]_{\mathcal B}=([T]_{\mathcal B})^{-1}.
  $$

  - **Proof 1.2.1**
    Let $n=\dim V$. If $T$ is invertible, then $TT^{-1}=T^{-1}T=I_V$. The identity map fixes every basis vector, so $[I_V]_{\mathcal B}=I_n$. Applying Theorem 1.1 to both compositions gives
    $$
    [T]_{\mathcal B}[T^{-1}]_{\mathcal B}
    =I_n
    =[T^{-1}]_{\mathcal B}[T]_{\mathcal B}.
    $$
    Thus $[T^{-1}]_{\mathcal B}$ is the inverse of $[T]_{\mathcal B}$.

    Conversely, suppose $A=[T]_{\mathcal B}$ is invertible and set $B=A^{-1}$. Write $\mathcal B=(v_1,\ldots,v_n)$, and define $S\colon V\to V$ on the basis by
    $$
    S(v_j)=\sum_{i=1}^n B_{ij}v_i,\qquad 1\leqslant j\leqslant n.
    $$
    Extending linearly gives $[S]_{\mathcal B}=B$. By Theorem 1.1,
    $$
    [TS]_{\mathcal B}=AB=I_n,\qquad [ST]_{\mathcal B}=BA=I_n.
    $$
    Since a linear map is determined by the images of its basis vectors, $TS=ST=I_V$. Thus $T$ is invertible with inverse $S$.

- **Question 1.3**
  For a single ordered basis, $[I_V]_{\mathcal B}=I_n$ and $[0]_{\mathcal B}=0$. If $\mathcal B$ and $\mathcal B'$ are two possibly different ordered bases of $V$, must $[I_V]_{\mathcal B\mathcal B'}=I_n$? Must $[0]_{\mathcal B\mathcal B'}=0$?

  - **Answer 1.3.1**
    Write $\mathcal B=(v_1,\ldots,v_n)$ and $\mathcal B'=(v'_1,\ldots,v'_n)$. Column $j$ of $[I_V]_{\mathcal B\mathcal B'}$ is $[v_j]_{\mathcal B'}$. This column equals $e_j$ exactly when $v_j=v'_j$. Thus the identity matrix occurs precisely when the two ordered bases agree. For the zero map, every column is $[0_V]_{\mathcal B'}=0$, so its matrix is zero for every choice of bases.

- **Corollary 1.4**
  Let $T\in\operatorname{End}(V)$ and let $\mathcal B$ be an ordered basis of $V$. For every integer $k\geqslant0$,
  $$
  [T^k]_{\mathcal B}=([T]_{\mathcal B})^k.
  $$

  - **Proof 1.4.1**
    For $k=0$, both sides are $I_n$. Suppose the formula holds for $k$. Applying Theorem 1.1 to $T^{k+1}=T\circ T^k$ gives
    $$
    [T^{k+1}]_{\mathcal B}
    =[T]_{\mathcal B}[T^k]_{\mathcal B}
    =[T]_{\mathcal B}([T]_{\mathcal B})^k
    =([T]_{\mathcal B})^{k+1}.
    $$
    The result follows by induction.

- **Example 1.5**
  Consider the differentiation operator $D\colon\mathbb F_n[x]\to\mathbb F_n[x]$ in the canonical basis $\mathcal B=(1,x,\ldots,x^n)$. Its columns are the coordinates of $D(1)=0$ and $D(x^j)=jx^{j-1}$ for $1\leqslant j\leqslant n$. Thus
  $$
  A=[D]_{\mathcal B}=
  \begin{pmatrix}
  0&1&0&\cdots&0\\
  0&0&2&\ddots&\vdots\\
  \vdots&\ddots&\ddots&\ddots&0\\
  \vdots&&\ddots&0&n\\
  0&\cdots&\cdots&0&0
  \end{pmatrix}.
  $$

  - **Question 1.5.1**
    What are $A^n$ and $A^{n+1}$?

    **Answer.** For $n=1$,
    $$
    A=\begin{pmatrix}0&1\\0&0\end{pmatrix},\qquad A^2=0.
    $$
    For $n=2$,
    $$
    A=\begin{pmatrix}0&1&0\\0&0&2\\0&0&0\end{pmatrix},\qquad
    A^2=\begin{pmatrix}0&0&2\\0&0&0\\0&0&0\end{pmatrix},\qquad A^3=0.
    $$
    For $n=3$,
    $$
    \begin{aligned}
    A&=\begin{pmatrix}0&1&0&0\\0&0&2&0\\0&0&0&3\\0&0&0&0\end{pmatrix},&
    A^2&=\begin{pmatrix}0&0&2&0\\0&0&0&6\\0&0&0&0\\0&0&0&0\end{pmatrix},\\
    A^3&=\begin{pmatrix}0&0&0&6\\0&0&0&0\\0&0&0&0\\0&0&0&0\end{pmatrix},&
    A^4&=0.
    \end{aligned}
    $$

    In general, $D^n$ sends $1,x,\ldots,x^{n-1}$ to zero and sends $x^n$ to the constant $n!$. By Corollary 1.4, $A^n=[D^n]_{\mathcal B}$ has $n!$ in row $1$, column $n+1$, and zeros elsewhere. One more derivative kills the constant, so $D^{n+1}=0$ and
    $$
    A^{n+1}=[D^{n+1}]_{\mathcal B}=[0]_{\mathcal B}=0.
    $$

- **Example 1.6**
  Consider $T\colon\mathbb F_2[x]\to\mathbb F_2[x]$ given by $T(p)(x)=p(2-x)$, where $\mathbb F_2[x]$ denotes the polynomials of degree at most two over $\mathbb F$. In the canonical basis $\mathcal B=(1,x,x^2)$, the images of the basis vectors are $1$, $2-x$, and $(2-x)^2=4-4x+x^2$. Hence
  $$
  [T]_{\mathcal B}=\begin{pmatrix}1&2&4\\0&-1&-4\\0&0&1\end{pmatrix}.
  $$
  In the basis $\mathcal B'=(1,1-x,(1-x)^2)$, the map fixes the first and third basis vectors and sends $1-x$ to $x-1=-(1-x)$. Therefore
  $$
  [T]_{\mathcal B'}=\begin{pmatrix}1&0&0\\0&-1&0\\0&0&1\end{pmatrix}.
  $$

  - **Question 1.6.1**
    Is there a nonzero polynomial $p$ such that $T^{2026}(p)=-p$? What about $T^{2027}(p)=-p$?

    **Answer.** In the canonical basis, Corollary 1.4 gives $[T^k(p)]_{\mathcal B}=([T]_{\mathcal B})^k[p]_{\mathcal B}$. Use $\mathcal B'$ to compute the powers. If $[p]_{\mathcal B'}=(a,b,c)^{\mathsf T}$, then
    $$
    [T^k(p)]_{\mathcal B'}
    =\begin{pmatrix}1&0&0\\0&(-1)^k&0\\0&0&1\end{pmatrix}
    \begin{pmatrix}a\\b\\c\end{pmatrix}.
    $$
    Suppose $\operatorname{char}\mathbb F\ne2$. For $k=2026$, the matrix is the identity, so $T^{2026}(p)=-p$ forces $p=-p$ and hence $p=0$. For $k=2027$, the equation becomes $(a,-b,c)=(-a,-b,-c)$, which forces $a=c=0$ and leaves $b$ arbitrary. The nonzero solutions are exactly
    $$
    p(x)=\lambda(1-x),\qquad \lambda\in\mathbb F\setminus\{0\}.
    $$
    If $\operatorname{char}\mathbb F=2$, then $2-x=x$ and $-p=p$, so every nonzero $p$ satisfies both equations.

- **Example 1.7**
  How many routes of exactly $30$ steps start and end at $A$ in the following directed graph?

  ![Directed graph with arrows from A to B and C, from B and C to D, and from D back to A.](./routes.svg)

  - **Answer 1.7.1**
    Take $(A,B,C,D)$ as the ordered basis of a real vector space. The linear map $T$ sends each vertex to the sum of the vertices reachable in one step.
    $$
    T(A)=B+C,\qquad T(B)=D,\qquad T(C)=D,\qquad T(D)=A.
    $$
    Write $T$ also for its matrix in this basis. The column gives the starting vertex and the row gives the ending vertex. Thus
    $$
    T=\begin{pmatrix}0&0&0&1\\1&0&0&0\\1&0&0&0\\0&1&1&0\end{pmatrix},
    \qquad
    T^2=\begin{pmatrix}0&1&1&0\\0&0&0&1\\0&0&0&1\\2&0&0&0\end{pmatrix}.
    $$
    The entry $(T^k)_{ij}$ counts the $k$-step routes from vertex $j$ to vertex $i$. For $k=0$, the identity matrix counts the single empty route from each vertex to itself. For the induction step,
    $$
    (T^{k+1})_{ij}=\sum_{\ell=1}^{4}T_{i\ell}(T^k)_{\ell j}.
    $$
    Each summand counts routes whose last step goes from $\ell$ to $i$. Every route has exactly one such last step.

    Computing the third power gives
    $$
    T^3=\begin{pmatrix}2&0&0&0\\0&1&1&0\\0&1&1&0\\0&0&0&2\end{pmatrix}.
    $$
    The middle block $J=\begin{pmatrix}1&1\\1&1\end{pmatrix}$ satisfies $J^2=2J$, so $J^k=2^{k-1}J$ for $k\geqslant1$. Hence
    $$
    T^{3k}=(T^3)^k=
    \begin{pmatrix}
    2^k&0&0&0\\
    0&2^{k-1}&2^{k-1}&0\\
    0&2^{k-1}&2^{k-1}&0\\
    0&0&0&2^k
    \end{pmatrix}.
    $$
    Taking $k=10$, the $(A,A)$ entry of $T^{30}$ is $2^{10}=1024$.

  - **Observation 1.7.2**
    For any integer $m\geqslant0$, write $m=3k+r$ with $r\in\{0,1,2\}$. Then $T^m=(T^3)^kT^r$. Reading the appropriate entry gives the number of $m$-step routes between any two of the four vertices.

---

- **Question 2**
  Let $T\in\operatorname{End}(V)$, and let $\mathcal B=(v_1,\ldots,v_n)$ and $\mathcal B'=(v'_1,\ldots,v'_n)$ be ordered bases of $V$. How are $[T]_{\mathcal B}$ and $[T]_{\mathcal B'}$ related?

  - **Answer 2.1**
    Let $P=P_{\mathcal B\leftarrow\mathcal B'}$ be the unique change-of-basis matrix satisfying $[v]_{\mathcal B}=P[v]_{\mathcal B'}$ for every $v\in V$. Column $j$ of $P$ is $[v'_j]_{\mathcal B}$, since $[v'_j]_{\mathcal B'}=e_j$. These columns form a basis of $\mathbb F^n$, so $P$ is invertible. Equivalently, if $S(v_j)=v'_j$ for $1\leqslant j\leqslant n$, then
    $$
    P=[S]_{\mathcal B}
    =\begin{pmatrix}[v'_1]_{\mathcal B}&\cdots &[v'_n]_{\mathcal B}\end{pmatrix}.
    $$
    Computing $[T(v)]_{\mathcal B}$ in the two bases gives
    $$
    \begin{aligned}
    [T(v)]_{\mathcal B}
    &=[T]_{\mathcal B}[v]_{\mathcal B}
     =[T]_{\mathcal B}P[v]_{\mathcal B'},\\
    [T(v)]_{\mathcal B}
    &=P[T(v)]_{\mathcal B'}
     =P[T]_{\mathcal B'}[v]_{\mathcal B'}.
    \end{aligned}
    $$
    As $v$ ranges over $V$, its coordinate column $[v]_{\mathcal B'}$ ranges over $\mathbb F^n$. It follows that $[T]_{\mathcal B}P=P[T]_{\mathcal B'}$, and hence
    $$
    [T]_{\mathcal B'}=P^{-1}[T]_{\mathcal B}P.
    $$

- **Example 2.2**
  Return to $T(p)(x)=p(2-x)$ on $\mathbb F_2[x]$ from Example 1.6. For $\mathcal B=(1,x,x^2)$ and $\mathcal B'=(1,1-x,(1-x)^2)$, the columns of $P$ are the coefficients of $1$, $1-x$, and $1-2x+x^2$. Thus
  $$
  P=\begin{pmatrix}1&1&1\\0&-1&-2\\0&0&1\end{pmatrix}=P^{-1}.
  $$
  Changing basis gives
  $$
  \begin{aligned}
  [T]_{\mathcal B'}
  &=P^{-1}[T]_{\mathcal B}P\\
  &=\begin{pmatrix}1&1&1\\0&-1&-2\\0&0&1\end{pmatrix}
    \begin{pmatrix}1&2&4\\0&-1&-4\\0&0&1\end{pmatrix}
    \begin{pmatrix}1&1&1\\0&-1&-2\\0&0&1\end{pmatrix}\\
  &=\begin{pmatrix}1&0&0\\0&-1&0\\0&0&1\end{pmatrix}.
  \end{aligned}
  $$

- **Example 2.3**
  Let $T$ be the orthogonal projection of $\mathbb R^2$ onto the line $L$ given by $y=x$. In the canonical basis $\mathcal B$,
  $$
  T(x,y)=\left(\frac{x+y}{2},\frac{x+y}{2}\right),\qquad
  [T]_{\mathcal B}=\frac12\begin{pmatrix}1&1\\1&1\end{pmatrix}.
  $$

  ![The basis vector (1,1) lies on L and the basis vector (−1,1) is perpendicular to L.](./projection-basis.svg)

  Take $\mathcal B'=((1,1),(-1,1))$. Then
  $$
  P=\begin{pmatrix}1&-1\\1&1\end{pmatrix},\qquad
  P^{-1}=\frac12\begin{pmatrix}1&1\\-1&1\end{pmatrix}.
  $$
  The projection fixes $(1,1)$ and sends $(-1,1)$ to zero. Its matrix in $\mathcal B'$ is therefore
  $$
  [T]_{\mathcal B'}=P^{-1}[T]_{\mathcal B}P=\begin{pmatrix}1&0\\0&0\end{pmatrix}.
  $$

---

- **Definition 3**
  Two matrices $A,B\in M_{n\times n}(\mathbb F)$ are **similar over $\mathbb F$**, written $A\sim B$, if there is an invertible matrix $P\in M_{n\times n}(\mathbb F)$ such that
  $$
  B=P^{-1}AP.
  $$

- **Observation 3.1**
  Two matrices representing the same endomorphism in different ordered bases are similar. Conversely, let $A$ and $B$ be similar matrices, and fix an $n$-dimensional space $V$ over $\mathbb F$ with an ordered basis $\mathcal B$. Then $A$ and $B$ represent the same endomorphism of $V$ in $\mathcal B$ and in a second ordered basis $\mathcal B'$, respectively.

  - **Proof 3.1.1**
    The first assertion follows from the change-of-basis formula in Answer 2.1. For the converse, choose $P$ with $B=P^{-1}AP$. Define $T$ by $[T(v)]_{\mathcal B}=A[v]_{\mathcal B}$, and let $v'_j$ be the vector whose $\mathcal B$-coordinate column is column $j$ of $P$. Since $P$ is invertible, $\mathcal B'=(v'_1,\ldots,v'_n)$ is a basis. Its change-of-basis matrix is $P$, so $[T]_{\mathcal B'}=P^{-1}AP=B$.

- **Remark 3.2**
  Similarity is an equivalence relation on $M_{n\times n}(\mathbb F)$.

  - **Proof 3.2.1**
    **Reflexivity.** Taking $P=I_n$ gives $A=I_n^{-1}AI_n$, so $A\sim A$.

    **Symmetry.** If $B=P^{-1}AP$, then $A=(P^{-1})^{-1}B P^{-1}$. Hence $B\sim A$.

    **Transitivity.** If $B=P^{-1}AP$ and $C=Q^{-1}BQ$, then $PQ$ is invertible and $C=(PQ)^{-1}A(PQ)$. Hence $A\sim C$.

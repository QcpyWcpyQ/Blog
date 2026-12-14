---
title: "Week 8"
published: 2026-12-14
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

- **Exercise 1**
  Let $T(p)=(p(1),p'(1)-p(0))$ on $\mathbb R_2[x]$. Use $B=(1,x-1,(x-1)^2)$ and $C=((1,1),(1,-1))$.

  1. Find the matrix taking $[p]_B$ to $[T(p)]_C$.
  2. Compute these two coordinate columns for $p=x^2+2x-1$.
  3. Recover $T(p)$ and check it directly.

  - **Solution 1.1**
    If $[p]_B=(a,b,c)^t$, then $T(p)=(a,2b-a-c)$. The coordinates of $(u,v)$ in $C$ are half the sum and half the difference. Therefore
    $$
    A=\begin{pmatrix}0&1&-1/2\\1&-1&1/2\end{pmatrix}.
    $$

  - **Solution 1.2**
    Expanding about $1$ gives $p=2+4(x-1)+(x-1)^2$. Thus $[p]_B=(2,4,1)^t$ and $[T(p)]_C=(7/2,-3/2)^t$.

  - **Solution 1.3**
    We obtain $\tfrac72(1,1)-\tfrac32(1,-1)=(2,5)$. Indeed $p(1)=2$ and $p'(1)-p(0)=4-(-1)=5$.

---

- **Exercise 2**
  For $T\colon\mathbb R^2\to\mathbb R_2[x]$ take $B=((1,1),(1,-1))$, $C=(1,1+x,x^2)$ and
  $$
  [T]_{B}^{C}=\begin{pmatrix}1&0\\-1&2\\2&1\end{pmatrix}.
  $$
  Find the images of the two basis vectors, a general formula for $T(a,b)$ and whether $1+x^2$ belongs to the image.

  - **Solution 2.1**
    Reading the columns gives $T(1,1)=-x+2x^2$ and $T(1,-1)=2+2x+x^2$.

  - **Solution 2.2**
    Multiply these by $(a+b)/2$ and $(a-b)/2$ respectively and add. This gives
    $$
    T(a,b)=a-b+\frac{a-3b}{2}x+\frac{3a+b}{2}x^2.
    $$

  - **Solution 2.3**
    The target coordinates are $(1,0,1)^t$. The first two rows force input coordinates $(1,1/2)^t$, whose last output coordinate is $5/2$. There is no such vector.

---

- **Exercise 3**
  Let $T(X)=X^t$ on $M_2(\mathbb R)$ and use the ordered bases
  $$
  E=(E_{11},E_{12},E_{21},E_{22}),\quad
  B=(E_{11},E_{22},E_{12}+E_{21},E_{12}-E_{21}).
  $$
  Find both matrices, check the change of basis from $B$ to $E$, and give bases for the spaces $T(X)=X$ and $T(X)=-X$.

  - **Solution 3.1**
    Transposition exchanges the middle two vectors of $E$. In $B$ it only changes the sign of the last vector.
    $$
    [T]_E=\begin{pmatrix}1&0&0&0\\0&0&1&0\\0&1&0&0\\0&0&0&1\end{pmatrix},
    \qquad [T]_B=\operatorname{diag}(1,1,1,-1).
    $$

  - **Solution 3.2**
    Putting the $B$ vectors into columns gives
    $$
    P=\begin{pmatrix}1&0&0&0\\0&0&1&1\\0&0&1&-1\\0&1&0&0\end{pmatrix}.
    $$
    Interchanging rows two and three changes only the sign of column four. Thus $[T]_E P=P[T]_B$.

  - **Solution 3.3**
    The symmetric matrices have basis $(E_{11},E_{22},E_{12}+E_{21})$. The skew-symmetric matrices have basis $(E_{12}-E_{21})$.

---

- **Exercise 4**
  An operator on $\mathbb R^3$ has standard matrix $A$. Can reordering the standard basis give $M$? Can any basis give $N$?
  $$
  A=\begin{pmatrix}1&1&0\\0&1&1\\0&0&1\end{pmatrix},\quad
  M=\begin{pmatrix}1&0&0\\1&1&0\\0&1&1\end{pmatrix},\quad
  N=\begin{pmatrix}1&1&0\\0&1&0\\0&0&1\end{pmatrix}.
  $$

  - **Solution 4.1**
    Take $(e_3,e_2,e_1)$. Their images are $e_3+e_2,e_2+e_1,e_1$, giving precisely the columns of $M$.

  - **Solution 4.2**
    The fixed space has dimension $\dim\ker(A-I)=1$. But $\ker(N-I)$ is the plane $x_2=0$. A change of coordinates preserves dimension, so $N$ is impossible.

---

- **Exercise 5**
  On $\mathbb R_2[x]$ set $S(p)=p'$, $T(p)(x)=p(x+1)-p(x)$ and let $U$ take the basis $E=(1,x,x^2)$ to $(1,x,x(x-1))$. Show $U$ is invertible, verify $TU=US$ and deduce the matrix similarity relation.

  - **Solution 5.1**
    The new polynomials have distinct degrees and leading coefficient one, so they form a basis. Explicitly,
    $$
    [U]_E=\begin{pmatrix}1&0&0\\0&1&-1\\0&0&1\end{pmatrix}
    $$
    has determinant one.

  - **Solution 5.2**
    Both compositions send $1,x,x^2$ to $0,1,2x$, respectively. For the last entry, $(x+1)x-x(x-1)=2x=U(2x)$. Agreement on a basis determines a linear map.

  - **Solution 5.3**
    Multiplication by $U^{-1}$ gives $T=USU^{-1}$, hence $[T]_E=[U]_E[S]_E[U]_E^{-1}$.

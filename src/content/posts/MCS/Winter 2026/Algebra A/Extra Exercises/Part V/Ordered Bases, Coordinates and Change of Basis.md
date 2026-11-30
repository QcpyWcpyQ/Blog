---
title: "Part V — Ordered Bases, Coordinates and Change of Basis"
published: 2026-11-30
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

- **Exercise 1**
  Let $B=(u,v,w)$ be an ordered basis of $V$. Suppose $[p]_B=(2,-1,3)^{\mathsf T}$ and $[q]_B=(1,2,-1)^{\mathsf T}$.

  1. Find $[2p-3q]_B$.
  2. Find all $r\in\langle p,q\rangle$ whose first two $B$-coordinates are $0$ and $5$, respectively. Express each $r$ in terms of $u,v,w$.

  - **Solution 1.1**
    Coordinate arithmetic gives $[2p-3q]_B=(1,-8,9)^{\mathsf T}$. Write $r=ap+bq$. Then $2a+b=0$ and $-a+2b=5$, giving $a=-1$, $b=2$. The third coordinate is $3a-b=-5$, so the only vector is $r=5v-5w$.

---

- **Exercise 2**
  The vectors $p=(3,1)$ and $q=(1,2)$ have coordinates $(1,1)^{\mathsf T}$ and $(1,-1)^{\mathsf T}$, respectively, in an unknown ordered basis $B=(u,v)$ of $\mathbb R^2$.

  1. Recover $u,v$ and verify that they form a basis.
  2. Find the vector with coordinates $(2,-3)^{\mathsf T}$ relative to $B$.

  - **Solution 2.1**
    From $p=u+v$ and $q=u-v$ we obtain $u=(2,3/2)$, $v=(1,-1/2)$. Their determinant is $-5/2\ne0$. The requested vector is $2u-3v=(1,9/2)$.

---

- **Exercise 3**
  In $\mathbb R_2[x]$, let $B=(1,x,x^2)$ and $C=(1,x-2,(x-2)^2)$.

  1. Prove $C$ is a basis and find $C_{BC}$ using $[p]_C=C_{BC}[p]_B$.
  2. Characterize all polynomials whose second $C$-coordinate is zero.
  3. Find all $p$ with $[p]_B=[p]_C$.

  - **Solution 3.1**
    Writing $x=(x-2)+2$ gives $[a+bx+cx^2]_C=(a+2b+4c,b+4c,c)^{\mathsf T}$. Thus $C_{BC}=\begin{pmatrix}1&2&4\\0&1&4\\0&0&1\end{pmatrix}$ is invertible, proving $C$ is a basis. The second coordinate vanishes exactly on polynomials $s+t(x-2)^2$, equivalently $b+4c=0$. Equality of the two coordinate vectors requires $4c=0$ and $2b+4c=0$, so precisely the constants qualify.

---

- **Exercise 4**
  Let $V$ be the space of real-valued functions on $\{-1,0,1\}$. For each $a$ in the set define $d_a(t)=1$ if $t=a$ and $0$ otherwise.

  1. Prove that $B=(d_{-1},d_0,d_1)$ is a basis. What is $[f]_B$?
  2. Show that $1,t,t^2$ form another ordered basis $C$.
  3. A function takes the values $4,1,2$ at $-1,0,1$, respectively. Find its coordinates relative to $C$.

  - **Solution 4.1**
    Evaluation gives the unique expansion $f=\sum_a f(a)d_a$ and $[f]_B=(f(-1),f(0),f(1))^{\mathsf T}$. A polynomial of degree at most two vanishing at all three points is zero. Thus the three polynomials are independent in a three-dimensional space. For $f=A+Bt+Ct^2$, the values give $A=1$, $B=-1$, $C=2$, so the coordinate vector is $(1,-1,2)^{\mathsf T}$.

---

- **Exercise 5**
  Let $B=(u,v,w)$ be an ordered basis. A student proposes $C=(u+v,v+w,w+u)$ as a new ordered basis.

  1. Over $\mathbb R$, express $u,v,w$ in terms of the proposed vectors and decide whether $C$ is a basis.
  2. Repeat over $\mathbb Z_2$. If $C$ is dependent, determine the dimension of its span.

  - **Solution 5.1**
    Write $(a,b,c)=C$. Over $\mathbb R$, $u=(a-b+c)/2$, $v=(a+b-c)/2$, and $w=(-a+b+c)/2$. Thus $C$ spans and is a basis. Over $\mathbb Z_2$, $a+b+c=0$ and $a,b$ are independent by their $u,w$ coefficients, so the span has dimension two. Its vectors have $B$-coordinates summing to zero, excluding each of $u,v,w$.

---

- **Exercise 6**
  Let $B=(b_1,b_2,b_3)$ be an ordered basis of $V$. Which matrices can be $C_{BC}$ for some ordered basis $C$, where $[v]_C=C_{BC}[v]_B$? Justify each answer and recover $C$ in terms of $B$ whenever possible.
  $$
  P=\begin{pmatrix}1&1&0\\0&1&1\\0&0&1\end{pmatrix},\qquad Q=\begin{pmatrix}1&0&1\\0&1&1\\1&1&2\end{pmatrix}.
  $$

  - **Solution 6.1**
    A change-of-basis matrix must be invertible. $P^{-1}=\begin{pmatrix}1&-1&1\\0&1&-1\\0&0&1\end{pmatrix}$; reading its columns in $B$ gives $C=(b_1,-b_1+b_2,b_1-b_2+b_3)$. The third row of $Q$ is the sum of its first two, so $Q$ is impossible.

---

- **Exercise 7**
  Let $W$ be the space of real $2\times2$ matrices whose two row sums are equal.

  1. Construct an ordered basis $B$ so that the coordinates of each matrix are its common row sum, its upper-right entry, and its lower-left entry, in that order.
  2. Describe the matrices whose first $B$-coordinate is zero and find a basis of that subspace.

  - **Solution 7.1**
    Given coordinates $(s,b,c)$, the unique matrix is $\begin{pmatrix}s-b&b\\c&s-c\end{pmatrix}$. Using the three unit coordinate triples gives
    $$
    B=\bigl(\begin{pmatrix}1&0\\0&1\end{pmatrix},\begin{pmatrix}-1&1\\0&0\end{pmatrix},\begin{pmatrix}0&0\\1&-1\end{pmatrix}\bigr).
    $$
    The matrices with zero row sums are $\begin{pmatrix}-b&b\\c&-c\end{pmatrix}$ and have the last two members of $B$ as a basis.

---

- **Exercise 8**
  Let $B,C,D$ be ordered bases of the same space satisfying
  $$
  [v]_C=\begin{pmatrix}1&2\\0&1\end{pmatrix}[v]_B,\qquad [v]_D=\begin{pmatrix}0&1\\1&0\end{pmatrix}[v]_C.
  $$

  1. Find a single matrix converting $B$-coordinates directly to $D$-coordinates.
  2. For $[v]_D=(3,-1)^{\mathsf T}$, recover $[v]_B$.
  3. Use one vector to show what can go wrong if the factors are reversed.

  - **Solution 8.1**
    Writing the given matrices as $P,Q$ in order gives $QP=\begin{pmatrix}0&1\\1&2\end{pmatrix}$. Thus $y=3$ and $x+2y=-1$, so $[v]_B=(-7,3)^{\mathsf T}$. On $(1,0)^{\mathsf T}$, $QP$ gives $(0,1)^{\mathsf T}$ while $PQ$ gives $(2,1)^{\mathsf T}$.

---

- **Exercise 9**
  Let $B=(b_1,\ldots,b_n)$ be an ordered basis with $[u]_B=(a_1,\ldots,a_n)^{\mathsf T}$. Fix $k$.

  1. Prove that replacing $b_k$ by $u$ gives a basis if and only if $a_k\ne0$.
  2. In a four-dimensional real space, list all the basis vectors that $u=2b_1-b_3$ can replace.

  - **Solution 9.1**
    If $a_k\ne0$, solve $u=\sum_i a_ib_i$ for $b_k$; the new $n$ vectors still span and thus form a basis. If $a_k=0$, they all lie in the span of the other $n-1$ basis vectors, a proper subspace. In the example only $b_1$ and $b_3$ can be replaced.

---

- **Exercise 10**
  In $\mathbb R^4$, let $W=\{(a,b,c,d):a+b=c+d\}$.

  1. Construct an ordered basis of $W$ in which $(a,b,c,d)$ has coordinates $(a,b,c)^{\mathsf T}$.
  2. Could any ordered basis give every vector the coordinates $(a+b,c+d,d)^{\mathsf T}$? Prove your answer.

  - **Solution 10.1**
    Since $d=a+b-c$, each vector is uniquely $a(1,0,0,1)+b(0,1,0,1)+c(0,0,1,-1)$. These vectors in order give the required basis. In part 2 the first two proposed coordinates always coincide, so the triples cannot cover $\mathbb R^3$. No such basis exists.

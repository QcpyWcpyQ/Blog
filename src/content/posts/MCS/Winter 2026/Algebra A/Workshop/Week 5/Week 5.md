---
title: "Week 5"
published: 2026-11-30
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

- **Exercise 1**
  For each $t\in\mathbb R$, consider $v_1=(1,1,0)$, $v_2=(0,1,1)$, and $v_3=(1,t,1)$.

  1. Determine all $t$ for which the vectors are linearly independent.
  2. For every remaining $t$, find a nontrivial linear relation and a basis of their span.
  3. For which $t$ do the three vectors form a basis of $\mathbb R^3$? Justify your answer.

  - **Solution 1.1**
    The first and third coordinates force $v_3=v_1+v_2$ if $v_3$ belongs to the span of the first two vectors. The middle coordinate then gives $t=2$. Thus the vectors are independent and form a basis of $\mathbb R^3$ exactly when $t\ne2$. When $t=2$, $v_1+v_2-v_3=0$ and $(v_1,v_2)$ is a basis of the span.

---

- **Exercise 2**
  Let $u,v,w$ be linearly independent vectors in a real vector space $V$, and let $W=\operatorname{span}\{u,v,w\}$.

  1. Prove that $B=(u+v,v+w,u+w)$ is an ordered basis of $W$.
  2. Find the coordinate vector of $z=3u+2v+w$ relative to $B$.
  3. Find $x\in W$ with $[x]_B=(1,-2,3)^{\mathsf T}$. Express it as a linear combination of $u,v,w$.

  - **Solution 2.1**
    A combination with $B$-coordinates $(a,b,c)^{\mathsf T}$ has coefficients $(a+c,a+b,b+c)$ in $(u,v,w)$. The coefficient matrix has determinant $2$, giving a basis. Solving for $(3,2,1)$ gives $[z]_B=(2,0,1)^{\mathsf T}$. Substituting $(1,-2,3)$ gives $x=4u-v+w$.

---

- **Exercise 3**
  Consider $W=\{(x_1,x_2,x_3,x_4)\in\mathbb R^4:x_1+x_2-x_3=0,\ x_2+x_4=0\}$.

  1. Find an ordered basis $B$ of $W$ and determine $\dim W$.
  2. Determine which of $a=(1,2,3,-2)$, $b=(2,-1,1,1)$, and $c=(1,1,1,-1)$ belong to $W$.
  3. For each vector in part 2 that belongs to $W$, find its coordinate vector relative to $B$.
  4. Extend $B$ to a basis of $\mathbb R^4$.

  - **Solution 3.1**
    Every vector of $W$ is uniquely $(s,t,s+t,-t)$. Thus $B=((1,0,1,0),(0,1,1,-1))$ and $\dim W=2$. We obtain $[a]_B=(1,2)^{\mathsf T}$ and $[b]_B=(2,-1)^{\mathsf T}$. The first equation fails for $c$. Appending $e_3,e_4$ gives a basis of $\mathbb R^4$, since the first two coordinates determine the first two coefficients and the last two then determine the others.

---

- **Exercise 4**
  Let $P_2(\mathbb R)$ be the space of real polynomials of degree at most two, and consider $B=(1+x,x+x^2,1+x^2)$.

  1. Prove that $B$ is an ordered basis of $P_2(\mathbb R)$.
  2. Find $[p]_B$ for $p(x)=2+3x-x^2$.
  3. Find the polynomial $q$ such that $[q]_B=(-1,2,1)^{\mathsf T}$.
  4. Find $[r]_B$ for a general polynomial $r(x)=a+bx+cx^2$.

  - **Solution 4.1**
    If the $B$-coordinates are $(s,t,u)^{\mathsf T}$, comparison of coefficients gives $(s+u,s+t,t+u)=(a,b,c)$. The unique solution is
    $$
    [r]_B=\tfrac12(a+b-c,\ b+c-a,\ a+c-b)^{\mathsf T}.
    $$
    This proves that $B$ is a basis and gives $[p]_B=(3,0,-1)^{\mathsf T}$. Expanding $-(1+x)+2(x+x^2)+(1+x^2)$ gives $q=x+3x^2$.

---

- **Exercise 5**
  In $M_{2\times2}(\mathbb R)$, let
  $$
  A_1=\begin{pmatrix}1&0\\0&0\end{pmatrix},\quad A_2=\begin{pmatrix}0&1\\1&0\end{pmatrix},\quad A_3=\begin{pmatrix}0&0\\0&1\end{pmatrix},\quad A_4=\begin{pmatrix}1&1\\1&1\end{pmatrix}
  $$
  and define $W=\operatorname{span}\{A_1,A_2,A_3,A_4\}$.

  1. Prove that $B_1=(A_1,A_2,A_3)$ and $B_2=(A_1+A_2,A_2+A_3,A_4)$ are ordered bases of $W$.
  2. Describe all matrices in $W$ and determine its dimension.
  3. Find the coordinate vectors of $X=\begin{pmatrix}2&-1\\-1&3\end{pmatrix}$ relative to $B_1$ and $B_2$.
  4. Compute $C_{B_1B_2}$ using $[Z]_{B_2}=C_{B_1B_2}[Z]_{B_1}$ for every $Z\in W$. Verify the identity for $Z=X$.

  - **Solution 5.1**
    $A_4=A_1+A_2+A_3$. Every matrix in $W$ is uniquely $\begin{pmatrix}a&b\\b&c\end{pmatrix}=aA_1+bA_2+cA_3$, so $B_1$ is a basis and $\dim W=3$. The matrix whose columns are the $B_1$-coordinates of $B_2$ and its inverse are
    $$
    P=\begin{pmatrix}1&0&1\\1&1&1\\0&1&1\end{pmatrix},\qquad C_{B_1B_2}=P^{-1}=\begin{pmatrix}0&1&-1\\-1&1&0\\1&-1&1\end{pmatrix}.
    $$
    Their product is the identity, proving that $B_2$ is also a basis. Multiplying gives $C_{B_1B_2}(2,-1,3)^{\mathsf T}=(-4,-3,6)^{\mathsf T}$, the required $B_2$-coordinates.

---

- **Exercise 6**
  Consider the ordered bases of $\mathbb R^3$
  $$
  B_1=((1,0,0),(1,1,0),(1,1,1)),\qquad B_2=((1,0,1),(0,1,0),(0,1,1)).
  $$

  1. Compute $C_{B_1B_2}$ and $C_{B_2B_1}$, where $[v]_{B_2}=C_{B_1B_2}[v]_{B_1}$ and $[v]_{B_1}=C_{B_2B_1}[v]_{B_2}$.
  2. Verify that the two change-of-basis matrices are inverses.
  3. A vector $v$ satisfies $[v]_{B_1}=(2,-1,3)^{\mathsf T}$. Use $C_{B_1B_2}$ to find $[v]_{B_2}$.
  4. Recover $v$ in standard coordinates using each basis and its corresponding coordinate vector. Check that the results agree.

  - **Solution 6.1**
    Let $P_i$ have the vectors of $B_i$ as its columns. Since $v=P_i[v]_{B_i}$,
    $$
    C_{B_1B_2}=P_2^{-1}P_1=\begin{pmatrix}1&1&1\\1&2&1\\-1&-1&0\end{pmatrix},\qquad C_{B_2B_1}=P_1^{-1}P_2=\begin{pmatrix}1&-1&-1\\-1&1&0\\1&0&1\end{pmatrix}.
    $$
    In both orders the middle factors cancel and the product is $I_3$. Multiplication gives $[v]_{B_2}=(4,3,-1)^{\mathsf T}$. In standard coordinates, $2(1,0,0)-(1,1,0)+3(1,1,1)=(4,2,3)$ and $4(1,0,1)+3(0,1,0)-(0,1,1)=(4,2,3)$.

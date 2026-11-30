---
title: "Coordinates"
published: 2026-11-30
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

- **Exercise 1**
  For each $t\in\mathbb R$, consider the following vectors in $\mathbb R^3$:
  $$
  v_1=(1,0,1),\qquad v_2=(0,1,1),\qquad v_3=(1,t,t^2-1).
  $$

  1. Determine all $t$ for which $\{v_1,v_2,v_3\}$ is linearly independent.
  2. For which $t$ do these vectors form a basis of $\mathbb R^3$?
  3. Determine $\dim\langle v_1,v_2,v_3\rangle$ for every $t\in\mathbb R$.

  - **Solution 1.1**
    The first two vectors are independent. The first two coordinates force $v_3=v_1+tv_2$ whenever $v_3$ is in their span. The last coordinate then requires $t^2-1=1+t$, or $(t-2)(t+1)=0$. The three vectors are independent, and hence form a basis, exactly when $t\notin\{-1,2\}$. The dimension is $3$ for those values and $2$ at $t=-1,2$.

---

- **Exercise 2**
  Consider the following polynomials in $\mathbb R_2[x]$:
  $$
  p_1=1+x^2,\qquad p_2=x+x^2,\qquad p_3=1+x+2x^2.
  $$

  1. Determine whether $\{p_1,p_2,p_3\}$ is linearly independent.
  2. Find a basis of $W=\langle p_1,p_2,p_3\rangle$ and determine its dimension.
  3. Find a polynomial $p_4$ such that $\{p_1,p_2,p_4\}$ is a basis of $\mathbb R_2[x]$.

  - **Solution 2.1**
    Since $p_3=p_1+p_2$, the set is dependent. Comparing constant and linear coefficients shows that $p_1,p_2$ are independent, so they form a basis of $W$ and $\dim W=2$. Take $p_4=x^2$. In a relation among $p_1,p_2,x^2$, the constant and linear coefficients force the first two scalars to vanish, and then the third also vanishes. Three independent polynomials form a basis of this three-dimensional space.

---

- **Exercise 3**
  Let $W=\{A\in M_{2\times2}(\mathbb R):A^{\mathsf T}=A,\ \operatorname{tr}(A)=0\}$.

  1. Describe all matrices belonging to $W$.
  2. Prove that $A=\begin{pmatrix}1&0\\0&-1\end{pmatrix}$ and $B=\begin{pmatrix}0&1\\1&0\end{pmatrix}$ form a basis of $W$.
  3. Determine $\dim W$.
  4. Find another basis of $W$, different from $\{A,B\}$.

  - **Solution 3.1**
    Every matrix in $W$ has the form $\begin{pmatrix}a&b\\b&-a\end{pmatrix}=aA+bB$. The top row determines $a,b$ uniquely, so $(A,B)$ is a basis and $\dim W=2$. Another basis is $(A+B,B)$, since $A=(A+B)-B$ and these two vectors span the same two-dimensional space.

---

- **Exercise 5**
  Consider $v_1=(1,0,1)$, $v_2=(0,1,1)$, and $v_3=(1,1,1)$ in $\mathbb R^3$.

  1. Prove that $B=(v_1,v_2,v_3)$ is a basis of $\mathbb R^3$.
  2. Express $u=(2,-1,3)$ as a linear combination of $v_1,v_2,v_3$.
  3. The coefficients in part 2 are the coordinates of $u$ relative to $B$. Write them as an ordered triple in the displayed basis order.
  4. Explain why the coefficients are unique.

  - **Solution 5.1**
    The matrix with columns $v_1,v_2,v_3$ has determinant $-1$, so its columns form a basis. Writing $u=av_1+bv_2+cv_3$ gives $a+c=2$, $b+c=-1$, and $a+b+c=3$. Thus $u=4v_1+v_2-2v_3$ and its coordinates are $(4,1,-2)$. Subtracting two representations would give a zero linear combination of independent vectors, forcing all corresponding coefficients to agree.

---

- **Exercise 6**
  Let $V=M_{2\times3}(\mathbb R)$ and define $W=\operatorname{span}\{A_1,A_2,A_3,A_4,A_5\}$, where
  $$
  A_1=\begin{pmatrix}1&1&0\\1&0&1\end{pmatrix},\quad A_2=\begin{pmatrix}0&1&1\\0&1&1\end{pmatrix},\quad A_3=\begin{pmatrix}1&2&1\\1&1&2\end{pmatrix},
  $$
  $$
  A_4=\begin{pmatrix}1&0&1\\1&1&0\end{pmatrix},\qquad A_5=\begin{pmatrix}3&1&2\\3&2&1\end{pmatrix}.
  $$

  1. Find two different ordered bases $B_1,B_2$ of $W$.
  2. Determine whether each of $X=\begin{pmatrix}3&1&0\\3&0&1\end{pmatrix}$ and $Y=\begin{pmatrix}1&0&2\\1&3&0\end{pmatrix}$ belongs to $W$. Justify your answers.
  3. For the matrix in part 2 that belongs to $W$, find its coordinate vectors relative to $B_1$ and $B_2$.
  4. Compute the change-of-basis matrix $C_{B_1B_2}$. Verify $[X]_{B_2}=C_{B_1B_2}[X]_{B_1}$ for the coordinate vectors in part 3.

  - **Solution 6.1**
    We have $A_3=A_1+A_2$ and $A_5=A_1+2A_4$. The top row of $aA_1+bA_2+cA_4$ is $(a+c,a+b,b+c)$, which vanishes only when $a=b=c=0$. Hence $B_1=(A_1,A_2,A_4)$ and its reordering $B_2=(A_4,A_1,A_2)$ are bases. Every matrix in $W$ has its bottom middle entry equal to its top right entry. This excludes $Y$. Directly, $X=2A_1-A_2+A_4$, so
    $$
    [X]_{B_1}=\begin{pmatrix}2\\-1\\1\end{pmatrix},\qquad C_{B_1B_2}[X]_{B_1}=\begin{pmatrix}0&0&1\\1&0&0\\0&1&0\end{pmatrix}\begin{pmatrix}2\\-1\\1\end{pmatrix}=\begin{pmatrix}1\\2\\-1\end{pmatrix}=[X]_{B_2}.
    $$

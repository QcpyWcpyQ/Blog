---
title: "Part II — Elementary Row Operations and Invertible Matrices"
published: 2026-11-30
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

- **Exercise 1**
  Use elementary row operations to find the reduced row echelon form of $A=\begin{pmatrix}1&0&-2&3\\2&1&-3&8\\-1&2&0&7\end{pmatrix}$. Record the operations. Identify the leading ones and the leading and free variables of the homogeneous system $AX=0$.

  - **Solution 1.1**
    Apply $R_2\leftarrow R_2-2R_1$ and $R_3\leftarrow R_3+R_1$, giving the lower rows $(0,1,1,2)$ and $(0,2,-2,10)$. Apply $R_3\leftarrow R_3-2R_2$, $R_3\leftarrow-R_3/4$, $R_2\leftarrow R_2-R_3$, and $R_1\leftarrow R_1+2R_3$. The result is $\begin{pmatrix}1&0&0&0\\0&1&0&7/2\\0&0&1&-3/2\end{pmatrix}$. The leading ones are at $(1,1),(2,2),(3,3)$. The leading variables are $x_1,x_2,x_3$ and $x_4$ is free.

---

- **Exercise 2**
  For each matrix, state whether it is in row echelon form, whether it is row-reduced, and whether it is in reduced row echelon form. Give a brief reason for each answer.

  1. $\begin{pmatrix}1&0&2&0\\0&1&-3&0\\0&0&0&1\end{pmatrix}$.
  2. $\begin{pmatrix}0&1&0&3\\1&0&0&-2\\0&0&1&4\end{pmatrix}$.
  3. $\begin{pmatrix}1&2&0\\0&1&3\\0&0&0\end{pmatrix}$.

  - **Solution 2.1**
    1. Yes to all three: the isolated leading ones move rightward through columns $1,2,4$.
    2. Row-reduced only: each leading one is isolated, but the leading columns occur in the order $2,1,3$.
    3. Row echelon only: the zero row is last and pivots move right, but the entry above the second pivot is $2$.

---

- **Exercise 3**
  Consider the system
  $$
  x+y+z=2,\qquad 2x+3y+z=5,\qquad 3x+4y+2z=8.
  $$

  1. Write its augmented matrix and reduce it using elementary row operations.
  2. Determine whether the system has a solution.
  3. Find all solutions of the associated homogeneous system.

  - **Solution 3.1**
    Start with $\begin{pmatrix}1&1&1&2\\2&3&1&5\\3&4&2&8\end{pmatrix}$. Subtract twice $R_1$ from $R_2$ and three times $R_1$ from $R_3$. Subtract the new $R_2$ from $R_3$, obtaining $(0,0,0,1)$. Subtract $R_3$ from $R_2$, twice $R_3$ from $R_1$, and finally $R_2$ from $R_1$. The result is $\begin{pmatrix}1&0&2&0\\0&1&-1&0\\0&0&0&1\end{pmatrix}$. Its last row is inconsistent. For the homogeneous system $x=-2z$, $y=z$, so all solutions are $t(-2,1,1)$.

---

- **Exercise 4**
  Let $A=\begin{pmatrix}1&2&-1\\0&3&1\\2&1&0\end{pmatrix}$ and $E=\begin{pmatrix}1&0&0\\0&-2&0\\0&0&1\end{pmatrix}$.

  1. Identify the elementary row operation represented by $E$.
  2. Compute $EA$.
  3. Find $E^{-1}$ and verify $E^{-1}(EA)=A$.

  - **Solution 4.1**
    $E$ multiplies row two by $-2$, giving $EA=\begin{pmatrix}1&2&-1\\0&-6&-2\\2&1&0\end{pmatrix}$. Its inverse is $\operatorname{diag}(1,-1/2,1)$, which restores the second row to $(0,3,1)$ and leaves the others fixed.

---

- **Exercise 5**
  Let $A=\begin{pmatrix}1&0&2\\2&1&-1\\0&3&1\end{pmatrix}$. First interchange rows one and three. Then replace row two by its difference with twice the new row one. Perform the operations in the stated order.

  1. Find the corresponding elementary matrices $E_1,E_2$.
  2. Compute $E_2E_1A$.
  3. Express $A$ in terms of $E_1^{-1},E_2^{-1}$ and the resulting matrix.

  - **Solution 5.1**
    Applying each operation to $I_3$ gives $E_1=\begin{pmatrix}0&0&1\\0&1&0\\1&0&0\end{pmatrix}$ and $E_2=\begin{pmatrix}1&0&0\\-2&1&0\\0&0&1\end{pmatrix}$. The result is $H=E_2E_1A=\begin{pmatrix}0&3&1\\2&-5&-3\\1&0&2\end{pmatrix}$, so $A=E_1^{-1}E_2^{-1}H$.

---

- **Exercise 6**
  Let $A=\begin{pmatrix}1&1&0\\2&3&1\\0&1&2\end{pmatrix}$.

  1. Use elementary row operations on $[A\mid I_3]$ to determine whether $A$ is invertible. If so, find $A^{-1}$ and check by multiplication.
  2. Compute the elementary matrices $E_1,\ldots,E_k$ for these operations so that $E_k\cdots E_1A=I_3$. Compare their product with $A^{-1}$.

  - **Solution 6.1**
    Apply $R_2\leftarrow R_2-2R_1$, $R_3\leftarrow R_3-R_2$, $R_2\leftarrow R_2-R_3$, and $R_1\leftarrow R_1-R_2$. The augmented matrix becomes $[I_3\mid H]$ with
    $$
    H=\begin{pmatrix}5&-2&1\\-4&2&-1\\2&-1&1\end{pmatrix},\qquad AH=\begin{pmatrix}5-4&-2+2&1-1\\10-12+2&-4+6-1&2-3+1\\-4+4&2-2&-1+2\end{pmatrix}=I_3.
    $$
    Thus $A$ is invertible. With $e_{ij}$ the matrix with a single $1$ in position $(i,j)$, the elementary matrices are $I-2e_{21},I-e_{32},I-e_{23},I-e_{12}$ in order. Their reverse-ordered product is $H=A^{-1}$ because it is the result of the same operations on $I_3$.

---

- **Exercise 7**
  Let $B=\begin{pmatrix}1&2&0\\0&1&4\\2&0&1\end{pmatrix}\in M_3(\mathbb Z_{11})$. Use elementary row operations to determine whether $B$ is invertible. If so, compute $B^{-1}$.

  - **Solution 7.1**
    On $[B\mid I]$ apply $R_3\leftarrow R_3-2R_1$, then $R_3\leftarrow R_3+4R_2$. The third pivot is $17=6$ in $\mathbb Z_{11}$. Multiply $R_3$ by $2=6^{-1}$, subtract $4R_3$ from $R_2$, and subtract $2R_2$ from $R_1$. The left side is $I$ and the right side gives $B^{-1}=\begin{pmatrix}2&7&5\\5&2&3\\7&8&2\end{pmatrix}$.

---

- **Exercise 8**
  Let $C=\begin{pmatrix}1&3&0\\2&6&1\\3&9&1\end{pmatrix}$.

  1. Reduce $C$ using elementary row operations and determine whether it is invertible.
  2. Find a nonzero $X\in\mathbb R^3$ satisfying $CX=0$.

  - **Solution 8.1**
    Apply $R_2\leftarrow R_2-2R_1$, $R_3\leftarrow R_3-3R_1$, and $R_3\leftarrow R_3-R_2$. The reduced matrix is $\begin{pmatrix}1&3&0\\0&0&1\\0&0&0\end{pmatrix}$ of rank two, so $C$ is singular. Take $X=(-3,1,0)^{\mathsf T}$.

---

- **Exercise 9**
  Consider $E_1=\begin{pmatrix}1&2&0\\0&1&0\\0&0&1\end{pmatrix}$, $E_2=\begin{pmatrix}0&1&0\\1&0&0\\0&0&1\end{pmatrix}$, and $E_3=\begin{pmatrix}2&0&0\\0&3&0\\0&0&1\end{pmatrix}$.

  1. Determine which are elementary matrices and identify their row operations.
  2. Express any matrix that is not elementary as a product of elementary matrices.
  3. Find $E_1^{-1},E_2^{-1},E_3^{-1}$.

  - **Solution 9.1**
    $E_1$ adds twice row two to row one. $E_2$ swaps rows one and two. $E_3$ changes two rows, and factors as $\operatorname{diag}(2,1,1)\operatorname{diag}(1,3,1)$. The inverses are $\begin{pmatrix}1&-2&0\\0&1&0\\0&0&1\end{pmatrix}$, $E_2$, and $\operatorname{diag}(1/2,1/3,1)$, respectively.

---

- **Exercise 10**
  For $t\in\mathbb R$, consider $A(t)=\begin{pmatrix}1&1&0\\2&t&1\\0&1&1\end{pmatrix}$.

  1. Use elementary row operations to determine for which $t$ the matrix is invertible.
  2. Find $A(4)^{-1}$ by row reduction.

  - **Solution 10.1**
    Apply $R_2\leftarrow R_2-2R_1$, interchange $R_2,R_3$, then apply $R_3\leftarrow R_3-(t-2)R_2$. The diagonal pivots are $1,1,3-t$, so the matrix is invertible exactly when $t\ne3$. At $t=4$, perform these operations on $[A(4)\mid I]$, negate $R_3$, subtract $R_3$ from $R_2$, then $R_2$ from $R_1$. The right block gives $A(4)^{-1}=\begin{pmatrix}3&-1&1\\-2&1&-1\\2&-1&2\end{pmatrix}$.

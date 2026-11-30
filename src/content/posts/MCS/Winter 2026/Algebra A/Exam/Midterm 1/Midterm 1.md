---
title: "Midterm 1"
published: 2026-11-30
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

**Algebra A – 104066 · Midterm Exam – November 13, 2026**

Student ID number: __________  
First name and surname: __________

- Duration: 120 minutes.
- Calculators, personal dictionaries, electronic devices, reference materials, personal notes, and any other external material are not permitted.
- Write your answers below the corresponding statement and use extra sheets if needed.
- Give complete, rigorous, and correct arguments for every item.
- Presentation and handwriting will also be evaluated. Write neatly, without corrections or scratch-outs.

---

- **Problem 1 (10 points). Fields**
  1. Define $a\oplus b=a+b+4$ and $a\otimes b=2ab$ on $\mathbb R$. Determine whether $(\mathbb R,\oplus,\otimes)$ is a field.
  2. Let $F$ be a finite field. Prove that every nonzero $x\in F$ satisfies $x^n=1$ for some positive integer $n$.

  - **Solution 1.1**
    Distributivity fails: $0\otimes(0\oplus0)=0$, but $(0\otimes0)\oplus(0\otimes0)=4$. Thus these operations do not give a field. In a finite field the powers of $x\ne0$ lie in the finite set $F^\times$. Two powers coincide, say $x^i=x^j$ for $i<j$. Multiplication by $x^{-i}$ gives $x^{j-i}=1$.

---

- **Problem 2 (20 points). Systems of linear equations**
  Consider the homogeneous system over $\mathbb C$:
  $$
  \begin{aligned}x_1+ix_2+2x_3&=0,\\x_2-ix_3+x_4&=0,\\x_1+(2+i)x_2+(2-2i)x_3+2x_4&=0.\end{aligned}
  $$

  1. Compute the reduced row echelon form of the coefficient matrix, explaining the process.
  2. How many pivots and free variables are there?
  3. Write the solution subspace explicitly and exhibit a finite set of generators.
  4. Does $Ax=b$ have a solution for every $b\in\mathbb C^3$?

  - **Solution 2.1**
    Apply $R_3\leftarrow R_3-R_1$, $R_3\leftarrow R_3-2R_2$, and $R_1\leftarrow R_1-iR_2$. The result is $\begin{pmatrix}1&0&1&-i\\0&1&-i&1\\0&0&0&0\end{pmatrix}$, with two pivots and two free variables. Taking $x_3=s$, $x_4=t$ gives all solutions $s(-1,i,1,0)+t(i,-1,0,1)$ for $s,t\in\mathbb C$. The displayed vectors generate the subspace. The original third row is the first plus twice the second, so $Ax=b$ requires $b_3=b_1+2b_2$ and is not solvable for every $b$.

---

- **Problem 3 (10 points). Invertible matrices**
  Let $C=\begin{pmatrix}1&2&0\\0&1&1\\0&0&1\end{pmatrix}$ and $Y=(2,3,1)^{\mathsf T}$.

  1. Find $C^{-1}$ by applying elementary row operations to $[C\mid I_3]$.
  2. Use $C^{-1}$ to solve $CX=Y$.

  - **Solution 3.1**
    On the augmented matrix apply $R_2\leftarrow R_2-R_3$ followed by $R_1\leftarrow R_1-2R_2$. The left block becomes $I_3$ and the right block is $C^{-1}=\begin{pmatrix}1&-2&2\\0&1&-1\\0&0&1\end{pmatrix}$. Thus $X=C^{-1}Y=(-2,2,1)^{\mathsf T}$.

---

- **Problem 4 (20 points). Subspaces**
  Let $U=\{(x,y,z,w)\in\mathbb R^4:x+y=0,\ z-y=0\}$ and $W=\langle(1,1,1,1),(0,0,1,0)\rangle$. Find finite spanning sets for $U+W$ and $U\cap W$.

  - **Solution 4.1**
    An element of $U$ is $(-s,s,s,t)$, so the sum is spanned by $(-1,1,1,0),(0,0,0,1),(1,1,1,1),(0,0,1,0)$. An element of $W$ is $(a,a,a+b,a)$. To lie in $U$ it must satisfy $2a=0$ and $b=0$, giving $U\cap W=\{0\}$, spanned by the empty set.

---

- **Problem 5 (15 points). True or false**
  1. Let $A,B\in M_{n\times n}(\mathbb F_7)$, $n\ge2$. If $A+B$ is invertible, then $A$ or $B$ is invertible.
  2. There is a nonempty subset $S\subseteq M_{2\times2}(\mathbb R)$ of antisymmetric matrices that is closed under addition but is not a subspace.
  3. Let $A\in M_{m\times n}(\mathbb R)$. If $Ax_1=b_1$ and $Ax_2=b_2$, then $Ax=b$ has a solution for every $b=\lambda_1b_1+\lambda_2b_2$, where $\lambda_1,\lambda_2\in\mathbb R$.

  - **Solution 5.1**
    1. False. Take $A=\operatorname{diag}(1,0,\ldots,0)$ and $B=I-A$. Both are singular and their sum is $I$.
    2. True. With $J=\begin{pmatrix}0&1\\-1&0\end{pmatrix}$, take $S=\{kJ:k\in\mathbb Z\}$. This set is closed under addition and consists of antisymmetric matrices, but $\frac12J\notin S$.
    3. True. Take $x=\lambda_1x_1+\lambda_2x_2$ and use linearity.

---

- **Problem 6 (25 points). Theory**
  Let $S$ be a subset of a vector space $V$.

  1. Define the subspace spanned by $S$.
  2. Define a linear combination of elements of $S$.
  3. Prove that $\langle S\rangle$ equals the set of linear combinations of elements of $S$.
  4. For $S_1,S_2\subseteq V$, prove $\langle S_1\cup S_2\rangle=\langle S_1\rangle+\langle S_2\rangle$.

  - **Solution 6.1**
    $\langle S\rangle$ is the intersection of all subspaces of $V$ containing $S$. A linear combination is a finite sum $\sum_{j=1}^n a_js_j$ with scalars $a_j$ and $s_j\in S$, including the empty sum $0$. Such sums form a subspace: addition concatenates the sums and scalar multiplication scales the coefficients. This subspace contains $S$, and every subspace containing $S$ contains all of these sums, proving the equality. A sum of elements from $S_1\cup S_2$ can be grouped into a sum from $S_1$ and one from $S_2$, assigning a term in both to either group. Conversely, concatenating these two combinations gives one from the union.

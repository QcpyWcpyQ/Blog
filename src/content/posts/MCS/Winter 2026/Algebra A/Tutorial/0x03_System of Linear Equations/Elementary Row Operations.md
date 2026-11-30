---
title: "Elementary Row Operations"
published: 2026-11-30
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

- **Exercise 1**
  Consider the homogeneous systems
  $$
  S:\begin{cases}x+y-z=0,\\2x-y+3z=0,\end{cases}\qquad T:\begin{cases}3x+2z=0,\\-3y+5z=0.\end{cases}
  $$

  1. Express each equation of either system as a linear combination of the equations of the other and decide whether the systems are equivalent.
  2. Find all solutions.

  - **Solution 1.1**
    Writing $s_i,t_i$ for the respective left-hand sides gives $t_1=s_1+s_2$, $t_2=s_2-2s_1$, $s_1=(t_1-t_2)/3$, and $s_2=(2t_1+t_2)/3$. Thus the systems are equivalent. Setting $z=3r$ in $T$ gives $(x,y,z)=r(-2,5,3)$ for $r\in\mathbb R$.

---

- **Exercise 2**
  Let $A=\begin{pmatrix}0&2&4&2\\1&1&1&2\\2&2&2&4\end{pmatrix}$.

  1. Use elementary row operations to find a row-reduced matrix row-equivalent to $A$. Indicate every operation.
  2. Express $x_1,x_2$ in terms of $x_3,x_4$.
  3. Find all solutions of $AX=0$ and exhibit two nonzero solutions.

  - **Solution 2.1**
    Apply $R_1\leftrightarrow R_2$, $R_3\leftarrow R_3-2R_1$, $R_2\leftarrow R_2/2$, and $R_1\leftarrow R_1-R_2$, in that order. The result is $\begin{pmatrix}1&0&-1&1\\0&1&2&1\\0&0&0&0\end{pmatrix}$. Thus $x_1=x_3-x_4$, $x_2=-2x_3-x_4$. All solutions are $s(1,-2,1,0)+t(-1,-1,0,1)$ with $s,t\in\mathbb R$. The two displayed generators are nonzero solutions.

---

- **Exercise 3**
  In the terminology of Hoffman–Kunze, decide whether each matrix is row-reduced and whether it is in row-reduced echelon form. Indicate which defining conditions hold or fail. If two matrices are row-equivalent, give an elementary row operation demonstrating this.
  $$
  P=\begin{pmatrix}1&0&2\\0&0&0\\0&1&-1\end{pmatrix},\qquad Q=\begin{pmatrix}1&0&2\\0&1&-1\\0&0&0\end{pmatrix},\qquad S=\begin{pmatrix}1&1&0\\0&1&2\\0&0&0\end{pmatrix}.
  $$

  - **Solution 3.1**
    $P$ has isolated leading ones, but its zero row precedes a nonzero row. It is row-reduced only. Swapping its second and third rows gives $Q$, which also has increasing pivot positions and the zero row last, so it satisfies both definitions. In $S$ the leading entries are ones in increasing columns and the zero row is last, but the entry above the second pivot is $1$. It satisfies neither reduced condition. Clearing that entry gives a first row $(1,0,-2)$ and second row $(0,1,2)$, so $S$ has a different reduced echelon form from $P,Q$.

---

- **Exercise 4**
  Let $A_c=\begin{pmatrix}1&2&0\\0&1&1\\1&3&c\end{pmatrix}$, where $c\in\mathbb R$. For which $c$ is $A_c$ row-equivalent to $I_3$? For the remaining value, find all solutions of $A_cX=0$.

  - **Solution 4.1**
    Subtract the first and then the second row from the third. The last row becomes $(0,0,c-1)$, so there are three pivots exactly when $c\ne1$. For $c=1$, $y=-z$ and $x=2z$, giving $X=t(2,-1,1)^{\mathsf T}$ for every $t\in\mathbb R$.

---

- **Exercise 5**
  For $\lambda\in\mathbb R$, consider $T_\lambda$:
  $$
  x+y+z=1,\qquad 2x+y+3z=4,\qquad 3x+2y+4z=\lambda.
  $$

  1. Write the augmented matrix and use elementary row operations to determine for which $\lambda$ the system is consistent.
  2. For each consistent system, find its solution set $S_\lambda$.

  - **Solution 5.1**
    The augmented matrix is $\begin{pmatrix}1&1&1&1\\2&1&3&4\\3&2&4&\lambda\end{pmatrix}$. Subtract $R_1$ and then $R_2$ from $R_3$, obtaining $(0,0,0,\lambda-5)$. Replace $R_2$ by $R_2-2R_1$ to get $(0,-1,1,2)$. Consistency requires and suffices that $\lambda=5$. Then $S_5=\{(3-2t,t-2,t):t\in\mathbb R\}$.

---

- **Exercise 6**
  For $a,b\in\mathbb R$, consider $T_{a,b}$:
  $$
  \begin{aligned}x+y+z+w&=4,\\x+2y+z+2w&=5,\\x+y+2z+w&=6,\\3x+4y+4z+aw&=b.\end{aligned}
  $$

  1. Write and reduce the augmented matrix. Indicate the row operations at each step.
  2. Determine when there is exactly one solution, infinitely many solutions, or no solution. Identify the rows and columns that justify your answer.
  3. Give the solution set $S_{a,b}$ in every case.

  - **Solution 6.1**
    Start with $\begin{pmatrix}1&1&1&1&4\\1&2&1&2&5\\1&1&2&1&6\\3&4&4&a&b\end{pmatrix}$. Subtract $R_1$ from $R_2$ and $R_3$, then subtract $3R_1$, the new $R_2$, and the new $R_3$ successively from $R_4$. Subtract $R_2$ and $R_3$ from $R_1$. The result is
    $$
    \begin{pmatrix}1&0&0&0&1\\0&1&0&1&1\\0&0&1&0&2\\0&0&0&a-4&b-15\end{pmatrix}.
    $$
    The first three columns have pivots. If $a\ne4$, column four also has a pivot and the unique solution is $(1,1-t,2,t)$ with $t=(b-15)/(a-4)$. If $a=4$ and $b=15$, the last row is zero and the same formula gives all solutions for arbitrary $t\in\mathbb R$. If $a=4$ and $b\ne15$, the last row has a pivot in the augmented column and $S_{a,b}=\varnothing$.

---
title: "Week 6"
published: 2026-11-30
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

- **Exercise 1**
  Determine whether each of the following maps is a linear transformation. Justify each answer.

  1. $T\colon\mathbb R^3\to P_2(\mathbb R)$, $T(x,y,z)=(x-z)+(2x+y)t+zt^2$.
  2. $R\colon M_{2\times2}(\mathbb R)\to M_{2\times2}(\mathbb R)$, $R(A)=A^2$.
  3. $F\colon P_2(\mathbb R)\to P_2(\mathbb R)$, $F(p)(t)=p(t)+p(0)t^2$.

  - **Solution 1.1**
    Each coefficient of $T$ is linear in the input, so $T$ preserves linear combinations. $R(2I)=4I\ne2R(I)$, so $R$ is nonlinear. Evaluation at $0$ is linear, giving $F(\alpha p+\beta q)=\alpha F(p)+\beta F(q)$.

---

- **Exercise 2**
  Determine whether a linear transformation $T\colon\mathbb R^3\to P_2(\mathbb R)$ can satisfy
  $$
  T(1,1,0)=1+t,\quad T(0,1,1)=t+t^2,\quad T(1,0,1)=1+t^2,\quad T(1,2,1)=1+2t+t^2.
  $$

  1. If such a transformation exists, determine whether it is unique and find an explicit formula for $T(x,y,z)$.
  2. Would it still exist if the last condition were replaced by $T(1,2,1)=1+2t+2t^2$? Justify your answer.

  - **Solution 2.1**
    The first three inputs form a basis: their column matrix has determinant $2$. The linear map $T(x,y,z)=x+yt+zt^2$ has the prescribed images and is therefore unique. The fourth input is the sum of the first two, so its image must be $1+2t+t^2$. The modified condition is impossible.

---

- **Exercise 3**
  Let $B=(1+t,t+t^2,t^2)$ be a basis of $P_2(\mathbb R)$. Consider the unique linear transformation $T\colon P_2(\mathbb R)\to M_{2\times2}(\mathbb R)$ satisfying
  $$
  T(1+t)=\begin{pmatrix}1&0\\0&1\end{pmatrix},\quad T(t+t^2)=\begin{pmatrix}0&1\\1&0\end{pmatrix},\quad T(t^2)=\begin{pmatrix}1&1\\1&1\end{pmatrix}.
  $$

  1. Find an explicit formula for $T(a+bt+ct^2)$.
  2. Find bases of $\ker T$ and $\operatorname{im}T$.
  3. Verify the rank–nullity theorem.

  - **Solution 3.1**
    Write $I,K$ for the first two displayed matrices. The third is $I+K$. The $B$-coordinates of the input are $(a,b-a,c-b+a)$, giving
    $$
    T(a+bt+ct^2)=(2a-b+c)I+cK.
    $$
    Thus $(I,K)$ is an image basis. The kernel satisfies $c=0$, $b=2a$, so $(1+2t)$ is a one-element kernel basis. Rank plus nullity is $2+1=3$.

---

- **Exercise 4**
  Consider the linear transformation $S\colon P_3(\mathbb R)\to P_2(\mathbb R)$ given by $S(p)(t)=p(t+1)-p(t)$.

  1. Find an explicit formula for $S(a+bt+ct^2+dt^3)$.
  2. Find bases of $\ker S$ and $\operatorname{im}S$.
  3. Verify the rank–nullity theorem.
  4. Find all $p\in P_3(\mathbb R)$ such that $S(p)=1+t^2$.

  - **Solution 4.1**
    Expansion gives $S(p)=(b+c+d)+(2c+3d)t+3dt^2$. Successive comparison from the highest coefficient shows that the kernel consists of constants and every quadratic has a preimage. Bases are $\{1\}$ and $(1,t,t^2)$, respectively, with $1+3=4$. For the target $1+t^2$, comparison gives $d=1/3$, $c=-1/2$, $b=7/6$. Thus $p=a+\tfrac76t-\tfrac12t^2+\tfrac13t^3$, with arbitrary $a\in\mathbb R$.

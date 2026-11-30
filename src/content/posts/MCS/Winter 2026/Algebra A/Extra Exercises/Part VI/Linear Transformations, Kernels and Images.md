---
title: "Part VI — Linear Transformations, Kernels and Images"
published: 2026-11-30
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

- **Exercise 1**
  For $s,t\in\mathbb R$, define $T_{s,t}\colon\mathbb R^2\to\mathbb R^2$ by $T_{s,t}(a,b)=(a+sb+t,b+sab)$. Determine all pairs for which it is linear. Identify a failed linearity condition for each excluded case.

  - **Solution 1.1**
    For $t\ne0$, $T_{s,t}(0,0)=(t,0)$ violates preservation of zero. When $t=0$, the second coordinate on $e_1+e_2$ is $1+s$, while the sum of the second coordinates on $e_1,e_2$ is $1$. Additivity forces $s=0$. At $(s,t)=(0,0)$ the map is the identity.

---

- **Exercise 2**
  Define $T\colon\mathbb R^4\to\mathbb R^3$ by $T(a,b,c,d)=(b-a,c-b,d-c)$.

  1. Describe $\ker T$ in words and give a basis.
  2. For $(r,s,t)\in\mathbb R^3$, find all its preimages.
  3. Use these answers to determine the rank and nullity.

  - **Solution 2.1**
    The kernel consists of quadruples whose entries are all equal, with basis $\{(1,1,1,1)\}$. The successive differences give all preimages as $(h,h+r,h+r+s,h+r+s+t)$ for $h\in\mathbb R$. Every triple occurs, so the rank is three and nullity one.

---

- **Exercise 3**
  For a real $2\times2$ matrix $A$, define $T(A)$ to consist of its two row sums followed by its two column sums.

  1. Prove that $T$ is linear and find an equation satisfied by every output.
  2. Prove that every vector satisfying the equation is an output.
  3. Find a basis of $\ker T$ and verify the rank–nullity theorem.

  - **Solution 3.1**
    All four entries are linear in the matrix entries. For output $(r,s,u,v)$, summing all matrix entries gives $r+s=u+v$. Conversely $\begin{pmatrix}0&r\\u&s-u\end{pmatrix}$ has exactly those sums. The image has dimension three. Zero sums force the matrix to be $a\begin{pmatrix}1&-1\\-1&1\end{pmatrix}$, so the displayed matrix is a kernel basis and $1+3=4$.

---

- **Exercise 4**
  Let $V=\mathbb R_3[x]$. A linear $T\colon V\to V$ satisfies $T(1)=1$, $T(x)=x+1$, $T(x^2)=(x+1)^2$, and $T(x^3)=(x+1)^3$.

  1. Give a formula for $T(p)(x)$ that does not use the coefficients of $p$.
  2. Determine all $p$ with $T(p)=p$ and justify completeness.

  - **Solution 4.1**
    Substitution $T(p)(x)=p(x+1)$ is linear and agrees on a basis. Constants are fixed. For a polynomial of degree $n>0$ and leading coefficient $a$, $p(x+1)-p(x)$ has leading term $na x^{n-1}$, which is nonzero over $\mathbb R$. Thus only constants are fixed.

---

- **Exercise 5**
  Let $u,v,w$ be a basis of $\mathbb R^3$. Construct two linear maps $\mathbb R^3\to\mathbb R^3$ that kill $u,v$ and have different images. Can two such maps have different two-dimensional images? Justify your answer.

  - **Solution 5.1**
    Define $T(au+bv+cw)=cu$ and $S(au+bv+cw)=cv$. Their images are the distinct lines $\langle u\rangle,\langle v\rangle$. Any map killing $u,v$ has image spanned by the image of $w$, so a two-dimensional image is impossible.

---

- **Exercise 6**
  Let $T\colon V\to W$ be linear and suppose $T(v_1),\ldots,T(v_k)$ are linearly independent.

  1. Prove that $v_1,\ldots,v_k$ are independent.
  2. Prove $\langle v_1,\ldots,v_k\rangle\cap\ker T=\{0\}$.
  3. Give an example in which $v_1,v_2$ are independent and their images are nonzero but dependent.

  - **Solution 6.1**
    If $\sum_i a_iv_i$ is in $\ker T$, then $\sum_i a_iT(v_i)=0$, so all $a_i=0$. This proves the intersection assertion and applies in particular to any zero relation, proving independence. For an example use $T(x,y)=x+y$ and the two standard basis vectors of $\mathbb R^2$; both images equal $1$.

---

- **Exercise 7**
  For $t\in\mathbb R$, define $T_t\colon\mathbb R^3\to\mathbb R^3$ by $T_t(a,b,c)=(a+b,t(a+b),(t-1)c)$.

  1. Describe $\operatorname{im}T_t$ by equations for each $t$.
  2. Determine when two different $t$ give the same kernel. Do they also give the same image?

  - **Solution 7.1**
    For $t\ne1$, the image is the plane $y=tx$ with $z$ arbitrary, and the kernel is $\{(a,-a,0):a\in\mathbb R\}$. At $t=1$ the image satisfies $y=x$, $z=0$, and the kernel is the plane $a+b=0$. Two distinct parameters have the same kernel exactly when neither equals one. Their image planes differ, since $(1,t,0)$ determines the slope.

---

- **Exercise 8**
  Let $V=\mathbb R_2[x]$. A machine returns the average of $p(x)$ and $p(-x)$ as a polynomial in $x$.

  1. Write a formula for the transformation and prove it is linear.
  2. Characterize the polynomials it sends to zero and those it fixes.
  3. Prove that every polynomial in $V$ is uniquely a sum of one polynomial of each kind.

  - **Solution 8.1**
    $E(p)(x)=(p(x)+p(-x))/2$ is linear by distributivity of substitution and addition. It sends $a+bx+cx^2$ to $a+cx^2$. It kills precisely the odd polynomials $bx$ and fixes precisely $a+cx^2$. The decomposition $bx+(a+cx^2)$ is unique by coefficient comparison.

---

- **Exercise 9**
  A linear $T\colon\mathbb R^4\to\mathbb R^3$ has kernel $\langle(1,-1,0,0),(0,0,1,-1)\rangle$ and $T(2,0,1,0)=(1,2,3)$.

  1. Find all vectors that must have image $(1,2,3)$.
  2. Can $T(0,2,0,1)$ differ from $(1,2,3)$? Can $T(0,2,0,2)$ equal $(1,2,3)$? Justify your answers.

  - **Solution 9.1**
    The entire fiber is $(2,0,1,0)+\ker T=\{(2+s,-s,1+t,-t):s,t\in\mathbb R\}$. Its coordinate-pair sums are $2$ and $1$. The first vector has both required sums, so its image cannot differ. The second has last-pair sum $2$, so its image cannot equal $(1,2,3)$.

---

- **Exercise 10**
  Let $U\subseteq\mathbb R^4$ and $W\subseteq\mathbb R^3$ have ordered bases $((1,1,0,0),(0,0,1,1))$ and $((1,0,1),(0,1,1))$, respectively. Construct a formula for a linear $T\colon\mathbb R^4\to\mathbb R^3$ with $\ker T=U$ and $\operatorname{im}T=W$. Prove both equalities.

  - **Solution 10.1**
    Set $T(a,b,c,d)=(a-b)(1,0,1)+(c-d)(0,1,1)$. This formula is linear. The two displayed image vectors are independent, so the output is zero exactly when $a=b$ and $c=d$, giving precisely $U$. The two differences vary independently over $\mathbb R$, giving every vector of $W$.

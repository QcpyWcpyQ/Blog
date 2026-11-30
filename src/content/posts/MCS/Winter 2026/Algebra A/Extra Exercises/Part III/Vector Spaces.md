---
title: "Part III — Vector Spaces"
published: 2026-11-30
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

- **Exercise 1**
  Let $V=(0,\infty)$. For $x,y\in V$ and $\lambda\in\mathbb R$, define $x\oplus y=xy$ and $\lambda\odot x=x^\lambda$.

  1. Prove that these operations make $V$ a real vector space.
  2. Identify the zero vector and the additive inverse of any $x\in V$ with respect to $\oplus$.
  3. Show that every element of $V$ is a linear combination of $2$ and $3$ using $\oplus,\odot$.

  - **Solution 1.1**
    The bijection $\log\colon V\to\mathbb R$ sends $xy$ to $\log x+\log y$ and $x^\lambda$ to $\lambda\log x$. Thus all vector-space identities follow from those of $\mathbb R$. The zero vector is $1$ and the additive inverse of $x$ is $1/x$. For any $x>0$, $x=(\log_2 x\odot2)\oplus(0\odot3)$.

---

- **Exercise 2**
  Consider $\mathbb R^2$ with usual addition and scalar multiplication $\lambda\cdot(x,y)=(\lambda x,\lambda^2y)$. Determine whether this is a real vector space. Justify your answer.

  - **Solution 2.1**
    For $v=(0,1)$, $(1+1)\cdot v=(0,4)$ but $1\cdot v+1\cdot v=(0,2)$. Distributivity over scalar addition fails.

---

- **Exercise 3**
  Let $V$ be a vector space over a field $F$. Fix $u,v\in V$ and $\alpha,\beta\in F$. Consider the equation $\alpha(x-u)=\beta(x-v)$ in the unknown $x\in V$.

  1. Prove that if $\alpha\ne\beta$, there is exactly one solution and express it in terms of $u,v,\alpha,\beta$.
  2. If $\alpha=\beta\ne0$, determine when the equation has a solution and describe all solutions.
  3. What happens when $\alpha=\beta=0$?

  - **Solution 3.1**
    Rearranging gives $(\alpha-\beta)x=\alpha u-\beta v$. If the coefficient is nonzero, the unique solution is $(\alpha-\beta)^{-1}(\alpha u-\beta v)$. For equal nonzero scalars, the condition reduces to $u=v$: every $x$ works if this holds, and none work otherwise. When both scalars vanish, every $x\in V$ works.

---

- **Exercise 4**
  Consider $\mathbb R^2$ with $(x,y)\oplus(z,w)=(x+z-1,y+w)$ and $\lambda\odot(x,y)=(\lambda x+1-\lambda,\lambda y)$.

  1. Do these operations define a real vector space?
  2. If so, identify the zero vector and the additive inverse of any vector.

  - **Solution 4.1**
    The bijection $\phi(x,y)=(x-1,y)$ satisfies $\phi(u\oplus v)=\phi(u)+\phi(v)$ and $\phi(\lambda\odot u)=\lambda\phi(u)$, so all axioms hold. The zero vector is $(1,0)$ and the additive inverse of $(x,y)$ is $(2-x,-y)$.

---

- **Exercise 5**
  Let $v_1=(1,0,2,-1)$, $v_2=(0,1,-1,2)$, and $v_3=(1,1,0,1)$. Determine whether $u=(2,1,3,0)$ and $w=(2,1,3,1)$ are linear combinations of $v_1,v_2,v_3$. Find the coefficients whenever possible.

  - **Solution 5.1**
    For either target the first three coordinates require $a+c=2$, $b+c=1$, and $2a-b=3$, yielding $(a,b,c)=(2,1,0)$. The fourth coordinate is then $-2+2=0$. Hence $u=2v_1+v_2$ and $w$ is outside the span.

---

- **Exercise 6**
  In $\mathbb R[x]$, consider $p_1=1+x$, $p_2=x+x^2$, and $p_3=1+x^2$.

  1. Determine whether $q=2+3x+x^2$ is a linear combination of these polynomials.
  2. Determine whether $r=1+x^3$ is such a combination.
  3. Express $x^2$ as a linear combination of $p_1,p_2,p_3$.

  - **Solution 6.1**
    $q=2p_1+p_2$. Every combination has degree at most two or is zero, so none gives $r$. Direct expansion gives $x^2=(-p_1+p_2+p_3)/2$.

---

- **Exercise 7**
  Let $A=\begin{pmatrix}1&0\\1&1\end{pmatrix}$, $B=\begin{pmatrix}0&1\\1&0\end{pmatrix}$, and $C=\begin{pmatrix}1&1\\0&-1\end{pmatrix}$ in $M_{2\times2}(\mathbb R)$.

  1. Determine all $t$ for which $M_t=\begin{pmatrix}2&3\\t&0\end{pmatrix}$ is a linear combination of $A,B,C$.
  2. For those $t$, express $M_t$ as a linear combination.
  3. Is $N=\begin{pmatrix}0&1\\-1&0\end{pmatrix}$ a linear combination? Justify your answer.

  - **Solution 7.1**
    A combination has the form $aA+bB+cC=\begin{pmatrix}a+c&b+c\\a+b&a-c\end{pmatrix}$. For $M_t$, the diagonal gives $a=c=1$, and the upper-right entry gives $b=2$. Hence $t=3$ and $M_3=A+2B+C$. For $N$ the diagonal gives $a=c=0$, and the upper-right entry forces $b=1$, contradicting the lower-left entry $-1$.

---

- **Exercise 8**
  In the vector space of all functions $\mathbb R\to\mathbb R$, let $f(x)=1$, $g(x)=x$, and $h(x)=x^2$. Determine whether each of the following is a linear combination of $f,g,h$. Justify your answers.

  1. $p(x)=3-2x+5x^2$.
  2. $q(x)=(x+1)^2$.
  3. $r(x)=x^3$.
  4. $s(x)=|x|$.

  - **Solution 8.1**
    $p=3f-2g+5h$ and $q=f+2g+h$. The cubic has degree greater than two. If a quadratic polynomial agreed with $|x|$, it would agree with $x$ at every positive real number and hence identically, contradicting the value at $-1$. Thus neither $r$ nor $s$ belongs to the span.

---

- **Exercise 9**
  In a real vector space $V$, let $u=2v_1-v_2+3v_3$ and $w=v_1+4v_2-v_3$.

  1. Express $3u-2w$ as a linear combination of $v_1,v_2,v_3$.
  2. Prove that every linear combination of $u,w$ is a linear combination of $v_1,v_2,v_3$.
  3. Generalize part 2 to arbitrary finite collections of vectors in a vector space.

  - **Solution 9.1**
    Expanding gives $3u-2w=4v_1-11v_2+11v_3$. In general $au+bw=(2a+b)v_1+(-a+4b)v_2+(3a-b)v_3$. More generally, if $u_i=\sum_j c_{ij}v_j$, then $\sum_i a_i u_i=\sum_j(\sum_i a_ic_{ij})v_j$, proving the assertion for any finite collections.

---

- **Exercise 10**
  Let $V$ be a vector space over a field $F$, and let $S,T\subseteq V$.

  1. Prove that $S\subseteq T$ implies $\langle S\rangle\subseteq\langle T\rangle$.
  2. Prove $\langle\langle S\rangle\rangle=\langle S\rangle$.
  3. For $v\in V$, prove $\langle S\cup\{v\}\rangle=\langle S\rangle$ if and only if $v\in\langle S\rangle$.

  - **Solution 10.1**
    Every finite combination from $S$ is a combination from $T$ when $S\subseteq T$. The span of a subspace equals itself, since it contains its elements and is already closed under linear combinations. This applies to $\langle S\rangle$. In part 3, equality puts $v$ in the right-hand side. Conversely, if $v\in\langle S\rangle$, this subspace contains $S\cup\{v\}$ and hence its span. The other inclusion follows from part 1.

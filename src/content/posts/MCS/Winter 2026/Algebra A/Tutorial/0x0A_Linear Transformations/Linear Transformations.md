---
title: "Linear Transformations"
published: 2026-11-30
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

- **Exercise 1**
  Determine whether each map is a linear transformation over $\mathbb R$. For each linear map, verify the definition. For each nonlinear map, give a counterexample.

  1. $T\colon\mathbb R^3\to\mathbb R^2$, $T(x,y,z)=(x-2y,y+z)$.
  2. $S\colon\mathbb R^2\to\mathbb R^2$, $S(x,y)=(x,y+1)$.
  3. $F\colon\mathbb R^2\to\mathbb R$, $F(x,y)=xy$.
  4. $L\colon\mathbb R_2[x]\to\mathbb R^2$, $L(p)=(p(0),p(1)-p(0))$.

  - **Solution 1.1**
    $T$ is multiplication by $A=\begin{pmatrix}1&-2&0\\0&1&1\end{pmatrix}$, and $A(\alpha u+\beta v)=\alpha Au+\beta Av$. $S(0,0)=(0,1)$ violates preservation of zero. For $F$, the two coordinate unit vectors both have image $0$, while their sum has image $1$. Finally, evaluation satisfies $(\alpha p+\beta q)(s)=\alpha p(s)+\beta q(s)$ at $s=0,1$, giving $L(\alpha p+\beta q)=\alpha L(p)+\beta L(q)$ in both coordinates.

---

- **Exercise 2**
  In each case, determine whether there exists a linear transformation satisfying the given conditions. Justify your answer.

  1. $T\colon\mathbb R^3\to\mathbb R^2$ with $T(1,0,1)=(1,2)$, $T(0,1,1)=(2,-1)$, and $T(1,1,2)=(3,0)$.
  2. $T\colon M_{2\times2}(\mathbb R)\to\mathbb R^2$ with $T(\begin{pmatrix}1&0\\0&0\end{pmatrix})=(1,2)$, $T(\begin{pmatrix}0&0\\0&1\end{pmatrix})=(0,-1)$, and $T(\begin{pmatrix}1&0\\0&1\end{pmatrix})=(1,1)$.
  3. $T\colon\mathbb R_2[x]\to\mathbb R_2[x]$ with $T(1+x)=1+x^2$, $T(x)=1-x$, and $T(x+x^2)=2+x$.

  - **Solution 2.1**
    1. The third input is the sum of the first two, whose images add to $(3,1)$. The requirements are inconsistent.
    2. The linear map $T(\begin{pmatrix}a&b\\c&d\end{pmatrix})=(a,2a-d)$ satisfies all three conditions.
    3. The inputs form a basis: $x$ is given, and subtracting it from the first and third inputs recovers $1$ and $x^2$. The prescribed images therefore extend uniquely to a linear transformation.

---

- **Exercise 3**
  Let $u=(1,0,1)$, $v=(0,1,1)$, and $w=(1,1,2)$.

  1. Determine all $(a,b)\in\mathbb R^2$ for which a linear $T\colon\mathbb R^3\to\mathbb R^2$ can satisfy $T(u)=(1,2)$, $T(v)=(2,-1)$, and $T(w)=(a,b)$.
  2. For these values, is $T$ uniquely determined? Justify your answer.
  3. Give explicit formulas for two different such transformations.
  4. Suppose also that $T(0,0,1)=(0,1)$. Show that the transformation is now unique and find its formula.

  - **Solution 3.1**
    Since $w=u+v$, the only possible pair is $(3,1)$. The vectors $u,v,e_3$ form a basis, with $(x,y,z)=xu+yv+(z-x-y)e_3$. Thus any $h\in\mathbb R^2$ gives one map
    $$
    T_h(x,y,z)=(x+2y,2x-y)+(z-x-y)h.
    $$
    There is no uniqueness until $h$ is specified. Two examples are $T_0=(x+2y,2x-y)$ and $T_{(0,1)}=(x+2y,x-2y+z)$. The last condition uniquely selects the latter.

---

- **Exercise 4**
  Let $B=(v_1,v_2,v_3,v_4)=((1,1,0,0),(0,1,1,0),(0,0,1,1),(0,0,0,1))$ be a basis of $\mathbb R^4$. Consider the unique linear transformation $T\colon\mathbb R^4\to\mathbb R_2[t]$ satisfying
  $$
  T(v_1)=1+t^2,\quad T(v_2)=t+t^2,\quad T(v_3)=1+t+2t^2,\quad T(v_4)=2-t+t^2.
  $$

  1. Find an explicit formula for $T(x,y,z,w)$.
  2. Find bases of $\ker T$ and $\operatorname{im}T$.
  3. Verify the fundamental dimension property for $T$.

  - **Solution 4.1**
    Set $a=x$, $b=y-x$, $c=z-y+x$, and $d=w-z+y-x$. These are the $B$-coordinates. With $p=1+t^2$ and $q=t+t^2$, the four images are $p,q,p+q,2p-q$, giving
    $$
    T(x,y,z,w)=(a+c+2d)p+(b+c-d)q.
    $$
    The pair $(p,q)$ is independent and spans the image. A kernel basis is $(v_3-v_1-v_2,\ v_4-2v_1+v_2)$: the two coefficients of $p,q$ vanish exactly when $a=-c-2d$ and $b=-c+d$. Thus $\dim\ker T+\dim\operatorname{im}T=2+2=4$.

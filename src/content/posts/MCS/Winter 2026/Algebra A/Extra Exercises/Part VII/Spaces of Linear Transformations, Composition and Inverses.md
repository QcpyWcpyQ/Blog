---
title: "Part VII — Spaces of Linear Transformations, Composition and Inverses"
published: 2026-11-30
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

- **Exercise 1**
  For $a\in\{-1,0,1\}$ let $E_a\colon\mathbb R_2[x]\to\mathbb R$ be evaluation at $a$.

  1. Prove $(E_{-1},E_0,E_1)$ is a basis of $\mathcal L(\mathbb R_2[x],\mathbb R)$.
  2. Express the map sending a polynomial to its coefficient of $x^2$ in this basis.

  - **Solution 1.1**
    The polynomials $x(x-1)/2$, $1-x^2$, and $x(x+1)/2$ have evaluation triples equal to the three standard unit vectors, respectively. Testing a linear relation on them proves independence. The dual has dimension three, so the three evaluations form a basis. For $p=a+bx+cx^2$, $c=(p(-1)-2p(0)+p(1))/2$, giving $\tfrac12E_{-1}-E_0+\tfrac12E_1$.

---

- **Exercise 2**
  Let $U=\langle(1,1,0),(0,1,1)\rangle\subseteq\mathbb R^3$.

  1. Find a formula for every linear $T\colon\mathbb R^3\to\mathbb R^2$ vanishing on $U$.
  2. Use the formula to give a basis of the space of all such maps.

  - **Solution 2.1**
    $U$ is the plane $a-b+c=0$, as follows by expanding $(a,a+c,c)$. Every vector differs from $(a-b+c)e_1$ by a vector of $U$, so $T(a,b,c)=(a-b+c)h$ with $h=T(e_1)$ arbitrary in $\mathbb R^2$. The two maps obtained by taking $h=(1,0),(0,1)$ are independent and span.

---

- **Exercise 3**
  Define $J\colon\mathbb R^2\to\mathbb R^3$ by $J(a,b)=(a,b,a+b)$.

  1. Find two different linear $P\colon\mathbb R^3\to\mathbb R^2$ with $P\circ J=I_{\mathbb R^2}$.
  2. Describe all such $P$ by choosing the image of a single vector.
  3. Can $J\circ P=I_{\mathbb R^3}$? Prove your answer.

  - **Solution 3.1**
    Every vector is uniquely $J(a,b)+(c-a-b)e_3$. Hence every such map has the form $P(a,b,c)=(a,b)+(c-a-b)h$, with arbitrary $h=P(e_3)$. Choosing $h=0$ and $h=(1,0)$ gives the distinct examples $(a,b)$ and $(c-b,b)$. The image of $J\circ P$ lies in the proper plane $z=x+y$, so it cannot be the identity on $\mathbb R^3$.

---

- **Exercise 4**
  Let $T\colon U\to V$ and $S\colon V\to W$ be linear.

  1. Prove that $S\circ T$ is the zero transformation if and only if $\operatorname{im}T\subseteq\ker S$.
  2. Construct nonzero linear $T,S\colon\mathbb R^2\to\mathbb R^2$ such that $S\circ T=0$ but $T\circ S\ne0$.

  - **Solution 4.1**
    $ST=0$ means $S(Tu)=0$ for every $u$, exactly the stated containment. Take $T(a,b)=(a,0)$ and $S(a,b)=(b,0)$. Then $S(T(a,b))=0$ but $T(S(a,b))=(b,0)$.

---

- **Exercise 5**
  Let $T\colon\mathbb R^3\to\mathbb R^2$ be given by $T(a,b,c)=(a+c,b+c)$, and let $U_t=\{(a,b,c):c=t(a+b)\}$.

  1. Determine all $t$ for which $T|_{U_t}\colon U_t\to\mathbb R^2$ is bijective.
  2. For those $t$, find the inverse. For each remaining $t$, describe the image of the restriction.

  - **Solution 5.1**
    For output $(u,v)$ one needs $a=u-c$, $b=v-c$ and $(1+2t)c=t(u+v)$. If $t\ne-1/2$ the inverse is $(u-c,v-c,c)$ with $c=t(u+v)/(1+2t)$. At $t=-1/2$ the outputs must satisfy $u+v=0$, and every such pair has preimage $(u,v,0)$. The image is exactly this line.

---

- **Exercise 6**
  Let $I$ be the identity on $\mathbb R_2[x]$ and $D(p)=p'$.

  1. Compute $(I-D)\circ(I+D+D^2)$ and the composition in the reverse order, where $D^2=D\circ D$.
  2. Use the result to find the unique $p\in\mathbb R_2[x]$ satisfying $p-p'=x^2+1$.

  - **Solution 6.1**
    In either order the middle terms cancel, giving $I-D^3=I$ since the third derivative is zero on this space. Therefore $p=(I+D+D^2)(x^2+1)=x^2+2x+3$ is the unique solution.

---

- **Exercise 7**
  On $M_{2\times2}(\mathbb R)$ define $F_t(A)=A+tA^{\mathsf T}$.

  1. Compute $F_{-t}\circ F_t$ and use it to find $F_t^{-1}$ for $t^2\ne1$.
  2. For $t=1,-1$, characterize the kernel and image in terms of the transpose.

  - **Solution 7.1**
    Expanding and using $(A^{\mathsf T})^{\mathsf T}=A$ gives $F_{-t}F_t=F_tF_{-t}=(1-t^2)I$. Thus $F_t^{-1}(B)=(B-tB^{\mathsf T})/(1-t^2)$. At $t=1$ the kernel is the skew-symmetric matrices and the image is the symmetric matrices. At $t=-1$ the kernel is the symmetric matrices and the image is the skew-symmetric matrices. In each case the formula enforces the stated transpose condition on outputs, and any matrix $B$ with that condition is the image of $B/2$.

---

- **Exercise 8**
  Let $T\colon\mathbb R^4\to\mathbb R^3$ and $S\colon\mathbb R^3\to\mathbb R^2$ both have rank two.

  1. What ranks can $S\circ T$ have? Apply rank–nullity to $S$ restricted to $\operatorname{im}T$.
  2. For each possible rank, give explicit formulas for a pair $S,T$ realizing it.

  - **Solution 8.1**
    $\operatorname{rank}(ST)=2-\dim(\operatorname{im}T\cap\ker S)$. Since $\ker S$ is a line, the possible ranks are one and two. In both examples take $S(x,y,z)=(x,y)$. Then $T(a,b,c,d)=(a,0,b)$ realizes rank one, while $T(a,b,c,d)=(a,b,0)$ realizes rank two. Each $T$ has rank two.

---

- **Exercise 9**
  Let $P\colon V\to V$ be linear with $P\circ P=P$.

  1. Prove $P$ acts as the identity on $\operatorname{im}P$.
  2. For each $v\in V$, find its unique decomposition $v=u+w$ with $u\in\ker P$, $w\in\operatorname{im}P$.
  3. Construct such a map on $\mathbb R^2$ with kernel $\langle(1,1)\rangle$ and image $\langle(1,-1)\rangle$.

  - **Solution 9.1**
    For $w=Pv$, $Pw=P^2v=w$. Thus $v=(v-Pv)+Pv$ has the required form. Applying $P$ to any such decomposition forces $w=Pv$ and hence $u=v-Pv$. On $\mathbb R^2$ take $P(a,b)=\tfrac{a-b}{2}(1,-1)$. It kills precisely the diagonal, maps onto the antidiagonal, and fixes that line, so $P^2=P$.

---

- **Exercise 10**
  Let $T\colon U\to V$ be a surjective linear transformation between finite-dimensional real vector spaces and let $R\colon U\to W$ be linear.

  1. If $R=S\circ T$ for a linear $S\colon V\to W$, prove $\ker T\subseteq\ker R$.
  2. Conversely, suppose $\ker T\subseteq\ker R$. For $v\in V$, choose $u$ with $T(u)=v$ and set $S(v)=R(u)$. Prove that every choice gives the same value.
  3. Prove $S$ is linear and is the unique map satisfying $R=S\circ T$.

  - **Solution 10.1**
    If $Tu=0$, then $Ru=S(0)=0$. Conversely, two preimages $u,u'$ of $v$ differ by an element of $\ker T\subseteq\ker R$, so $Ru=Ru'$. Surjectivity provides a preimage for every $v$. If $Tu=v$ and $Tu'=v'$, then $\alpha u+\beta u'$ is a preimage of $\alpha v+\beta v'$. Linearity of $R$ now gives $S(\alpha v+\beta v')=\alpha S(v)+\beta S(v')$. By construction $S(Tu)=Ru$, and any other factor must take $Tu$ to $Ru$, fixing its value on all of $V$.

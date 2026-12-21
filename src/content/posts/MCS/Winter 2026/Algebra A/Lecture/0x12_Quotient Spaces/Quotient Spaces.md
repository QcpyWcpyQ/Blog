---
title: "Quotient Spaces"
published: 2026-12-21
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

- **Recall (Cosets and the Quotient Map)**
  Let $U$ be a subspace of a vector space $V$ over $\mathbb F$. The **coset** of $v\in V$ is $[v]=v+U=\{v+u\mid u\in U\}$. Two vectors represent the same coset precisely when their difference lies in $U$.
  $$
  [v]=[v']\iff v-v'\in U.
  $$
  The **quotient space** $V/U$ consists of these cosets, with operations
  $$
  [v]+[w]=[v+w],\qquad \lambda[v]=[\lambda v].
  $$
  Changing the representatives by $u,u'\in U$ changes the sum by $u+u'$ and the scalar multiple by $\lambda u$. Both changes lie in $U$, so the operations are well defined.

  The **quotient map** $\pi\colon V\to V/U$ sends $v$ to $[v]$. It is linear and surjective. The zero vector of $V/U$ is the entire coset $[0]=U$, so
  $$
  \pi(v)=[0]\iff v\in U,\qquad \ker\pi=U.
  $$

- **Recall (Basis of a Quotient Space)**
  Suppose $(u_1,\ldots,u_k)$ is a basis of $U$ and extend it to a basis
  $$
  (u_1,\ldots,u_k,v_{k+1},\ldots,v_n)
  $$
  of $V$. Then $([v_{k+1}],\ldots,[v_n])$ is a basis of $V/U$.

  - **Proof**
    Write $v=\sum_{i=1}^k a_i u_i+\sum_{j=k+1}^n b_jv_j$. Since $[u_i]=[0]$ for every $i$, we have
    $$
    [v]=\sum_{j=k+1}^n b_j[v_j].
    $$
    This proves spanning. If the sum on the right is $[0]$, then $\sum_{j=k+1}^n b_jv_j$ belongs to $U$. Expressing it in the basis of $U$ gives a linear relation among the chosen basis vectors of $V$. Hence every $b_j$ is zero. In particular,
    $$
    \dim(V/U)=n-k=\dim V-\dim U.
    $$

---

- **Claim (Linear Maps on Quotient Spaces)**
  Let $T\in\mathcal L(V,W)$. There exists a linear map $\widetilde T\colon V/U\to W$ satisfying
  $$
  \widetilde T\circ\pi=T
  $$
  if and only if $U\subseteq\ker T$. When it exists, $\widetilde T$ is unique and is called the **induced map**.

  ![Each dashed arrow is determined by the two solid arrows. On the right, the induced map exists exactly when T vanishes on U.](./quotient-maps.svg)

  - **Proof**
    First suppose we are given $\widetilde T\in\mathcal L(V/U,W)$. Composing with $\pi$ gives a linear map $T=\widetilde T\circ\pi$ on $V$. For each $u\in U$,
    $$
    T(u)=\widetilde T([u])=\widetilde T([0])=0.
    $$
    Thus $U\subseteq\ker T$.

    Conversely, suppose $T$ vanishes on $U$. Since every coset is $\pi(v)$ for some $v$, the identity $\widetilde T\circ\pi=T$ forces
    $$
    \widetilde T([v])=T(v).
    $$
    This proves uniqueness. To see that the rule is well defined, take two representatives of the same coset. Then
    $$
    [v]=[v']\implies v-v'\in U\subseteq\ker T
    \implies T(v)-T(v')=0.
    $$
    For $\lambda\in\mathbb F$ and $v,w\in V$,
    $$
    \begin{aligned}
    \widetilde T(\lambda[v]+[w])
    &=\widetilde T([\lambda v+w])\\
    &=T(\lambda v+w)\\
    &=\lambda\widetilde T([v])+\widetilde T([w]).
    \end{aligned}
    $$
    Hence the rule defines a linear map with the required property.

- **Observation (Image and Kernel)**
  As $v$ runs through $V$, the values $\widetilde T([v])$ run through exactly the values $T(v)$. Also, $[v]\in\ker\widetilde T$ precisely when $v\in\ker T$. Therefore
  $$
  \Im\widetilde T=\Im T,\qquad
  \ker\widetilde T=\{[v]\mid v\in\ker T\}=(\ker T)/U.
  $$
  Thus $\widetilde T$ is surjective if and only if $T$ is surjective. It is injective if and only if every $v\in\ker T$ represents $[0]$, or equivalently $\ker T=U$.

---

- **Theorem 5.6 (First Isomorphism Theorem)**
  Let $T\colon V\to Z$ be a surjective linear map. Then
  $$
  V/\ker T\cong Z.
  $$

  - **Proof 5.6.1**
    Take $U=\ker T$ in the claim. The induced map
    $$
    \widetilde T\colon V/\ker T\to Z,\qquad v+\ker T\mapsto T(v)
    $$
    is injective because we have divided out the whole kernel. Its image is $\Im T=Z$, so it is an isomorphism. In fact,
    $$
    T(v)=T(v')\iff v-v'\in\ker T
    \iff v+\ker T=v'+\ker T.
    $$
    Each $z\in Z$ therefore determines exactly one coset, consisting of all solutions of $T(v)=z$.

- **Corollary 5.7**
  For any $T\in\mathcal L(V,W)$,
  $$
  V/\ker T\cong\Im T.
  $$

  - **Proof 5.7.1**
    Regard $T$ as a map from $V$ onto $\Im T$. Its kernel is unchanged, so Theorem 5.6 applies.

- **Corollary 5.8 (Fundamental Theorem of Linear Maps)**
  If $V$ is finite-dimensional and $T\in\mathcal L(V,W)$, then
  $$
  \dim V=\dim\ker T+\dim\Im T.
  $$

  - **Proof 5.8.1**
    By Corollary 5.7 and the basis formula for a quotient,
    $$
    \dim\Im T=\dim(V/\ker T)=\dim V-\dim\ker T.
    $$
    Rearranging gives the rank–nullity formula.

---

- **Application (Direct Complements)**
  Suppose $V=U\oplus W$. Every $v\in V$ can be written uniquely as $v=u+w$ with $u\in U$ and $w\in W$. The projection onto $W$ along $U$ is the linear map
  $$
  P_W\colon V\to W,\qquad u+w\mapsto w.
  $$
  Since $P_W(w)=w$ for $w\in W$, the projection is surjective. Also, $P_W(u+w)=0$ exactly when $w=0$, so $\ker P_W=U$. Theorem 5.6 gives the mutually inverse maps
  $$
  \begin{aligned}
  V/U&\longrightarrow W, & [u+w]&\longmapsto w,\\
  W&\longrightarrow V/U, & w&\longmapsto [w].
  \end{aligned}
  $$
  In particular, each coset meets $W$ in exactly one vector. The choice of complement determines which representative we use.

- **Challenge 1 (Polynomials)**
  Let $V=\mathbb C_3[x]$ and $U=\operatorname{span}\{x^2,x^3\}$. Find a basis of $V/U$ and a representative of degree at most one for each coset.

  - **Solution 1.1**
    Take $W=\operatorname{span}\{1,x\}$. Every polynomial in $V$ has the decomposition
    $$
    p(x)=\underbrace{a_3x^3+a_2x^2}_{\in U}
         +\underbrace{a_1x+a_0}_{\in W}.
    $$
    The coefficients are unique, so $V=U\oplus W$. Applying the quotient map gives
    $$
    \begin{aligned}
    [p(x)]&=a_3[x^3]+a_2[x^2]+a_1[x]+a_0[1]\\
          &=a_1[x]+a_0[1]=[a_1x+a_0].
    \end{aligned}
    $$
    Thus $([x],[1])$ is a basis of $V/U$. The isomorphism $V/U\to W$ sends $[p(x)]$ to $a_1x+a_0$. If $q\in W$ also represents $[p(x)]$, then $q-(a_1x+a_0)\in U\cap W=\{0\}$, which proves uniqueness.

- **Challenge 2 (A Functional on a Quotient)**
  Let $V=\mathbb R^3$ and $U=\operatorname{span}\{(1,1,0),(0,0,1)\}$. Determine all $(a,b,c)\in\mathbb R^3$ for which
  $$
  (x,y,z)+U\longmapsto ax+by+cz
  $$
  defines a map from $V/U$ to $\mathbb R$.

  - **Solution 2.1**
    Put $f(x,y,z)=ax+by+cz$. Every vector in $U$ represents the same coset as $(0,0,0)$, so $f$ must vanish on $U$. By linearity it suffices to test the two generators.
    $$
    f(1,1,0)=a+b=0,\qquad f(0,0,1)=c=0.
    $$
    Conversely, if $b=-a$ and $c=0$, then $f(x,y,z)=a(x-y)$. Replacing $(x,y,z)$ by any other representative $(x+s,y+s,z+t)$ leaves $x-y$ unchanged. Thus the full set of triples is
    $$
    \{(a,-a,0)\mid a\in\mathbb R\}.
    $$
    For $a=1$, the map $(x,y,z)\mapsto x-y$ is onto $\mathbb R$ with kernel $U=\{(s,s,t)\mid s,t\in\mathbb R\}$. Hence $[(x,y,z)]\mapsto x-y$ gives an isomorphism $V/U\cong\mathbb R$.

- **Challenge 3 (Symmetric and Anti-Symmetric Matrices)**
  Let $V=M_{2\times2}(\mathbb F)$, where $\operatorname{char}\mathbb F\ne2$, and let $U=\{A\in V\mid A^{\mathsf T}=-A\}$. Identify $V/U$.

  - **Solution 3.1**
    Let $W=\{A\in V\mid A^{\mathsf T}=A\}$. The two subspaces have the forms
    $$
    \begin{aligned}
    U&=\left\{\begin{pmatrix}0&t\\-t&0\end{pmatrix}\ \middle|\ t\in\mathbb F\right\},\\
    W&=\left\{\begin{pmatrix}a&b\\b&c\end{pmatrix}\ \middle|\ a,b,c\in\mathbb F\right\}.
    \end{aligned}
    $$
    Thus $\dim U=1$ and $\dim(V/U)=4-1=3$. To find a representative of each class, recall the decomposition from Lecture 0x07, Example 3.4.
    $$
    A=\underbrace{\frac{A+A^{\mathsf T}}{2}}_{A^+\in W}
      +\underbrace{\frac{A-A^{\mathsf T}}{2}}_{A^-\in U}.
    $$
    If $B\in U\cap W$, then $B=B^{\mathsf T}=-B$, so $2B=0$ and hence $B=0$. Therefore $V=U\oplus W$. Each class $[A]$ contains the unique symmetric matrix $A^+$, and the required isomorphism is
    $$
    V/U\longrightarrow W,\qquad
    \left[\begin{pmatrix}a&b\\c&d\end{pmatrix}\right]
    \longmapsto
    \begin{pmatrix}
    a&\frac{b+c}{2}\\
    \frac{b+c}{2}&d
    \end{pmatrix}.
    $$

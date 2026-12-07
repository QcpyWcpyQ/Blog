---
title: "Cantor–Schröder–Bernstein Theorem"
published: 2026-12-07
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

- **Theorem 1 (Cantor–Schröder–Bernstein)**  
  Let $A$ and $B$ be sets. If there are injections $A\to B$ and $B\to A$, then there is a bijection $A\to B$. In terms of cardinality,
  $$
  |A|\leqslant |B|\quad\text{and}\quad |B|\leqslant |A|
  \quad\Longrightarrow\quad |A|=|B|.
  $$

- **Example 1.1 (Removing an Endpoint)**  
  Construct a bijection between $(0,1)=\{x\in\mathbb R:0<x<1\}$ and $(0,1]=\{x\in\mathbb R:0<x\leqslant 1\}$. Inclusion gives an injection from the open interval into the half-open interval. The map $x\mapsto x/2$ gives an injection in the other direction. Theorem 1 guarantees a bijection. How can we write one down?

  - **Construction 1.1.1**  
    Start at the endpoint $1$ and shift each term of the sequence $1,\frac12,\frac13,\ldots$ to the next term. Fix every other point. With $\mathbb N=\{1,2,3,\ldots\}$, this gives
    $$
    f\colon(0,1]\to(0,1),\qquad
    f(x)=
    \begin{cases}
    \dfrac1{n+1}, & x=\dfrac1n\text{ for some }n\in\mathbb N,\\[4pt]
    x, & \text{otherwise}.
    \end{cases}
    $$

    ![The endpoint 1 moves to one half, one half moves to one third, and one third moves to one quarter. The point three quarters stays fixed.](./interval-shift.svg)

  - **Proof 1.1.2**  
    Separate the points that move from those that stay fixed. Let
    $$
    A=\{1/n:n\in\mathbb N\},\qquad B=A\setminus\{1\},\qquad C=(0,1)\setminus B.
    $$
    Then $(0,1]=A\sqcup C$ and $(0,1)=B\sqcup C$, where $\sqcup$ denotes disjoint union. On $A$, the map $f$ is a bijection onto $B$ by the index shift $n\mapsto n+1$. In particular, the unique preimage of $1/m$ for $m\geqslant 2$ is $1/(m-1)$. On $C$, the map is the identity. These two pieces cover the target and have disjoint images, so $f$ is bijective.

---

- **Definition 2 (Homothety)**  
  For $\lambda>0$, the **homothety** with centre at the origin and ratio $\lambda$ is the map
  $$
  H_\lambda\colon\mathbb R^2\to\mathbb R^2,\qquad
  H_\lambda(x,y)=(\lambda x,\lambda y).
  $$
  It fixes the origin. Each other point stays on the ray from the origin through that point, and its distance from the origin is multiplied by $\lambda$. Scaling by $1/\lambda$ takes each point back, so $H_\lambda^{-1}=H_{1/\lambda}$.

  ![On the left, the image of P is three times as far from the origin. On the right, scaling by two doubles both a triangle's side lengths and its vertices' distances from the origin.](./homothety.svg)

- **Example 2.1 (Scaling an Open Disc)**  
  Let $r>0$. The open disc of radius $r$ centred at the origin is
  $$
  D_r=\bigl\{(x,y)\in\mathbb R^2:\sqrt{x^2+y^2}<r\bigr\}.
  $$
  The restriction $H_\lambda\colon D_r\to D_{\lambda r}$ is a bijection. Indeed,
  $$
  \sqrt{(\lambda x)^2+(\lambda y)^2}=\lambda\sqrt{x^2+y^2},
  $$
  so $(x,y)\in D_r$ exactly when $H_\lambda(x,y)\in D_{\lambda r}$. Every point of $D_{\lambda r}$ returns to $D_r$ under $H_{1/\lambda}$.

  ![Scaling by lambda takes a disc of radius r to a disc of radius lambda times r. The marked points have the same relative position in their discs.](./scaling-discs.svg)

---

- **Definition 3 (Translation)**  
  For a fixed vector $v=(x_0,y_0)\in\mathbb R^2$, the **translation** by $v$ sends each point $w$ to $w+v$. In coordinates,
  $$
  T_v\colon\mathbb R^2\to\mathbb R^2,\qquad T_v(x,y)=(x+x_0,y+y_0).
  $$
  Every point moves by the same vector. The inverse is the translation $T_{-v}$.

  ![Three equal, parallel arrows join corresponding points of a shape and its translate.](./translation.svg)

- **Example 3.1 (Translating a Disc)**  
  Let $D_r(O)=\{w\in\mathbb R^2:\lVert w-O\rVert<r\}$ and let $O'$ be a second centre. Choose $v=\overrightarrow{OO'}=O'-O$. Translation by $v$ sends $O$ to $O'$ and preserves the displacement from the centre. For each $w$,
  $$
  (w+v)-O'=(w+v)-(O+v)=w-O.
  $$
  Thus $w\in D_r(O)$ exactly when $w+v\in D_r(O')$. The map $T_v\colon D_r(O)\to D_r(O')$ is a bijection with inverse $T_{-v}$. The drawing shows the unit-radius case.

  ![Translation takes O to O′ and w to w + v. The displacement from the centre is identical in the two unit discs.](./translated-discs.svg)

---

- **Example 4 (Open and Closed Unit Discs)**  
  The closed disc $\overline D_r=\{p\in\mathbb R^2:\lVert p\rVert\leqslant r\}$ contains its boundary circle $\{p:\lVert p\rVert=r\}$. Construct a bijection $F\colon\overline D_1\to D_1$.

  - **Construction 4.1**  
    Fix the origin. On each ray from the origin, the positive radii in the closed disc form $(0,1]$ and those in the open disc form $(0,1)$. Apply the interval bijection $f$ from Example 1.1 to the radius and keep the direction. For a unit vector $u$ this gives
    $$
    F(0)=0,\qquad F(ru)=f(r)u\quad(0<r\leqslant 1).
    $$
    The entire boundary circle moves to the circle of radius $1/2$, the circle of radius $1/2$ moves to radius $1/3$, and so on. The drawing shows the first few circles in this sequence. Every point whose positive radius is outside the sequence $1,\frac12,\frac13,\ldots$ stays fixed.

    ![Along the marked ray, points on the first three selected circles move inward to the next circle. The outer boundary belongs only to the source disc.](./radial-shift.svg)

  - **Proof 4.2**  
    Each nonzero point $q\in D_1$ has a unique direction $u=q/\lVert q\rVert$ and radius $s=\lVert q\rVert\in(0,1)$. Its unique preimage is $f^{-1}(s)u$. All positive radii have positive images, so only the origin maps to the origin. This proves that $F$ is a bijection.

---

- **Example 5 (Pairs of Natural Numbers)**  
  Write $A\sim B$ when there is a bijection between $A$ and $B$, or equivalently when $|A|=|B|$. To show that $\mathbb N\sim\mathbb N^2$, use the two injections below and apply Theorem 1.
  $$
  i\colon\mathbb N\to\mathbb N^2,\quad i(n)=(n,1),
  \qquad
  j\colon\mathbb N^2\to\mathbb N,\quad j(n,m)=2^n3^m.
  $$
  The first coordinate recovers $n$ from $i(n)$. Unique prime factorisation recovers both exponents from $j(n,m)$. Thus both maps are injective and a bijection exists.

  ![A diagonal numbering of the lattice of positive integer pairs beside the positive integers. The highlighted bottom row consists of the pairs (n,1).](./natural-number-pairs.svg)

- **Corollary 5.1 (Products Preserve Equinumerosity)**  
  If $A\sim B$, then $A\times C\sim B\times C$ for every set $C$. Given a bijection $f\colon A\to B$, the map $(a,c)\mapsto(f(a),c)$ has inverse $(b,c)\mapsto(f^{-1}(b),c)$.

  In particular, $\mathbb N^k=\{(n_1,\ldots,n_k):n_i\in\mathbb N\}$ is countably infinite for every positive integer $k$. The case $k=1$ starts the induction. If $\mathbb N^k\sim\mathbb N$, taking the product with $\mathbb N$ gives $\mathbb N^{k+1}\sim\mathbb N^2\sim\mathbb N$.

---

- **Example 6 (An Interval and a Square)**  
  Let $I=(0,1)$. The map $x\mapsto(x,\tfrac12)$ embeds $I$ into the open unit square $I^2$. To construct an injection in the other direction, write each coordinate in its unique decimal expansion that does not end in an infinite string of nines. For example, use $0.5000\ldots$ for $1/2$. Define $h$ by interleaving the digits of the two coordinates.
  $$
  x=0.x_1x_2x_3\ldots,\qquad y=0.y_1y_2y_3\ldots,\qquad
  h(x,y)=0.x_1y_1x_2y_2x_3y_3\ldots .
  $$

  ![The interval maps to the middle horizontal line of the square. In the reverse direction, alternating the digits of x and y produces one decimal.](./interval-square.svg)

  For instance, with $x=0.12357777\ldots$ and $y=0.2355353\ldots$, the first seven digit pairs of $h(x,y)$ are $12\,23\,35\,55\,73\,75\,73$. The interleaved decimal is positive and has infinitely many digits different from $9$. Its expansion therefore follows the same convention. Reading its odd and even positions separately recovers $x$ and $y$, so $h$ is injective.

  The number $0.909090\ldots$ has no preimage under $h$. Splitting it would give $0.999\ldots=1$ and $0.000\ldots=0$, both endpoints of $I$. The two injections nevertheless give $I\sim I^2$ by Theorem 1.

- **Corollary 6.1 (Cardinality of the Continuum)**  
  The open interval, the closed interval, their squares, and every positive finite power of $\mathbb R$ have the same cardinality, called the **cardinality of the continuum** and denoted by $\mathfrak c$.
  $$
  [0,1]\sim(0,1)\sim(0,1)^2\sim[0,1]^2,\qquad
  \mathbb R\sim\mathbb R^2\sim\cdots\sim\mathbb R^k \quad(k\geqslant 1).
  $$
  Indeed, inclusion embeds $(0,1)$ into $[0,1]$, and $t\mapsto(t+1)/3$ embeds $[0,1]$ into $(0,1)$. Also $t\mapsto\tan(\pi(t-\tfrac12))$ is a bijection from $(0,1)$ onto $\mathbb R$. Applying these bijections in each coordinate and using Example 6 gives $\mathbb R^2\sim\mathbb R$. The induction in Corollary 5.1 then applies to the higher powers.

---

- **Theorem 7 (Cantor's Diagonal Argument)**  
  The real numbers are uncountable. In particular, $|\mathbb N|<|\mathbb R|$.

  - **Proof 7.1**  
    Suppose a map $f\colon\mathbb N\to(0,1)$ lists every point of the interval. Write its values using the decimal convention of Example 6 and pick out the diagonal digit $a_{nn}$ from row $n$.
    $$
    \begin{array}{c|ccccc}
    f(1)=0. & \boxed{a_{11}} & a_{12} & a_{13} & a_{14} & \cdots\\
    f(2)=0. & a_{21} & \boxed{a_{22}} & a_{23} & a_{24} & \cdots\\
    f(3)=0. & a_{31} & a_{32} & \boxed{a_{33}} & a_{34} & \cdots\\
    \vdots & \vdots & \vdots & \vdots & \ddots &
    \end{array}
    $$
    Form $z=0.b_1b_2b_3\ldots$. Choose $b_1$ from $\{1,2\}$ so that $b_1\ne a_{11}$. For every $n\geqslant2$, take $b_n=1$ if $a_{nn}=0$ and $b_n=0$ otherwise. The first digit ensures $z>0$, and all its digits are at most $2$, so $z<1$ and its decimal is in the chosen form. For each $n$, the $n$-th digit of $z$ differs from the $n$-th digit of $f(n)$. Thus $z$ belongs to $(0,1)$ and is missing from the list. This contradicts surjectivity. Since $(0,1)\sim\mathbb R$ and $\mathbb N$ embeds in $\mathbb R$, the strict inequality follows.

---

- **Proposition 8 (The Power Set of the Natural Numbers)**  
  The power set $2^{\mathbb N}=\mathcal P(\mathbb N)$ has the cardinality of the continuum. We construct the two injections using decimal digits.

  - **Construction 8.1 (From a Subset to a Real Number)**  
    Send $\varnothing$ to $0$. For a nonempty subset $S$, list its elements in increasing order $a_1<a_2<\cdots$. Write $a_1-1$ zeros followed by a $1$ after the decimal point. For each later element $a_j$, append $a_j$ zeros followed by a $1$. If $S$ is finite, fill the remaining places with zeros. For example,
    $$
    \begin{array}{c|ccccc}
    S & \varnothing & \{1\} & \{2\} & \{1,2\} & \{2,3\}\\
    \hline
    E(S) & 0 & 0.1 & 0.01 & 0.1001 & 0.010001
    \end{array}
    $$
    In particular, $E(\{n\})=10^{-n}$. The position of the first $1$ recovers $a_1$, and the number of zeros between each successive pair of ones recovers the next element. Hence $E\colon\mathcal P(\mathbb N)\to\mathbb R$ is injective.

  - **Construction 8.2 (From a Real Number to a Subset)**  
    Use $(0,1)\sim\mathbb R$ to work on the interval. Given $x=0.a_1a_2a_3\ldots$ in the chosen decimal form, split its digits into consecutive blocks of lengths $1,2,3,\ldots$. Prefix each block with the digit $1$ and collect the resulting natural numbers into a set.
    $$
    \underbrace{a_1}_{1}\ \underbrace{a_2a_3}_{2}
    \underbrace{a_4a_5a_6}_{3}\ \cdots
    \quad\longmapsto\quad
    G(x)=\{\overline{1a_1},\,\overline{1a_2a_3},\,\overline{1a_4a_5a_6},\,\ldots\}.
    $$
    Here the bar denotes the integer with the displayed decimal digits. For $x=0.0000001000\ldots=10^{-7}$, the first four blocks are $0$, $00$, $000$, and $1000$, so the first four integers are $10,100,1000,11000$. The prefix preserves leading zeros. The integer with $k+1$ digits records exactly the $k$-th block, so the set recovers the blocks in order and determines $x$. Thus $G$ is injective.

  By Theorem 1 and the bijection $(0,1)\sim\mathbb R$, the two constructions give $\mathcal P(\mathbb N)\sim\mathbb R$. Since Cantor's power-set theorem gives $|\mathcal P(\mathbb N)|>|\mathbb N|$, this also recovers $|\mathbb R|>|\mathbb N|$.

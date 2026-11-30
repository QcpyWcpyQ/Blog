---
title: "Cardinality and Countability"
published: 2026-11-30
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

- **Theorem 1 (Cantor's Theorem)**
  For every set $A$, there is no bijection between its power set $2^A=\mathcal P(A)$ and $A$.

- **Lemma 1.1**
  Recall that for sets $A$ and $B$ with $A\ne\varnothing$, the following statements are equivalent (assuming the axiom of choice).

  1. There is an injection $A\to B$.
  2. There is a surjection $B\to A$.

  Given an injection, reverse its arrows on its image and send each remaining element of $B$ to a fixed element of $A$. Conversely, given a surjection, choose one preimage in $B$ for each element of $A$.

  ![An injection from A to B and a surjection from B back to A.](./injection-surjection.svg)

- **Definition 1.2**
  We write $|A|\le |B|$ if there is an injection $A\to B$, and $|A|=|B|$ if there is a bijection $A\to B$. We write $|A|<|B|$ if $|A|\le |B|$ and $|A|\ne|B|$. For finite sets with $|A|=3$ and $|B|=5$, for example, $|A|<|B|$.

- **Theorem 1.3**
  Recall from set theory that for any two sets $A$ and $B$, exactly one of the following holds (assuming the axiom of choice).
  $$
  |A|<|B|,\qquad |A|=|B|,\qquad |B|<|A|.
  $$

- **Remark 1.4**
  The map $A\to 2^A$ given by $a\mapsto\{a\}$ is injective. For example, if $A=\{1,2,x\}$ has three elements, then
  $$
  2^A=\bigl\{\varnothing,\{1\},\{2\},\{x\},\{1,2\},\{1,x\},\{2,x\},\{1,2,x\}\bigr\}.
  $$
  Cantor's theorem gives the strict inequality $|2^A|>|A|$. We prove it by showing that there is no injection $f\colon 2^A\to A$.

  - **Proof 1.4.1 (Finite Case)**
    Suppose $A$ has $n$ elements and $f\colon 2^A\to A$ is injective. Start with $S_0=\varnothing$. At each step let $x_{i+1}=f(S_i)$ and $S_{i+1}=S_i\cup\{x_{i+1}\}$. The first steps give
    $$
    \begin{aligned}
    x_1&=f(\varnothing),\\
    x_2&=f(\{x_1\})\ne x_1,\\
    x_3&=f(\{x_1,x_2\})\notin\{x_1,x_2\}.
    \end{aligned}
    $$
    If $x_1,\ldots,x_i$ are distinct, then $S_i=\{x_1,\ldots,x_i\}$ differs from each of $S_0,\ldots,S_{i-1}$. Injectivity makes $f(S_i)$ different from their images $x_1,\ldots,x_i$. Thus $x_{n+1}=f(S_n)$ would give $n+1$ distinct elements in $A$, a contradiction.

  - **Example 1.4.2**
    In $A=\{1,2,x\}$, suppose $f(\varnothing)=1$, $f(\{1\})=x$, and $f(\{1,x\})=2$. What can $f(\{1,2,x\})$ be? All three elements of $A$ already occur as images of other subsets. No value can keep $f$ injective.

  - **Proof 1.4.3 (Arbitrary Sets)**
    Suppose there were an injection $f\colon 2^A\to A$. Since $2^A$ contains $\varnothing$, Lemma 1.1 would give a surjection $g\colon A\to 2^A$. Let
    $$
    B=\{a\in A:a\notin g(a)\}.
    $$
    Since $B\subseteq A$, surjectivity gives $b\in A$ with $g(b)=B$. Does $b$ belong to $B$? If $b\in B$, the definition gives $b\notin g(b)=B$. If $b\notin B$, then $b\notin g(b)$, so the definition gives $b\in B$. Both cases lead to a contradiction.

---

- **Example 2 (The Cook's Paradox)**
  A cook feeds all and only those who do not feed themselves. Does he feed himself? If he does, the rule excludes him from the people he feeds. If he does not, the rule requires him to feed himself. No cook can satisfy this rule.

- **Proposition 2.1 (Russell's Paradox)**
  There is no set $R$ such that
  $$
  R=\{x:x\notin x\}.
  $$

  - **Proof 2.1.1**
    If $R\notin R$, then $R$ meets the defining condition, so $R\in R$. If $R\in R$, the same condition gives $R\notin R$. In particular, if the collection of all sets were a set, we could form $R$ by selecting its elements $x$ for which $x\notin x$. This contradiction rules out a set of all sets.

  - **Remark 2.1.2**
    The hypothetical expression $A=\{1,2,A\}$ would give $|A|=3$ if the three entries were distinct, but it also requires $A\in A$, which the axiom of foundation rules out. The set $B=\{\mathbb N,\mathbb R\}$ has two elements. The sets $\{\varnothing\}$ and $\{\varnothing,\{\varnothing\}\}$ have one and two elements, respectively.

---

- **Lemma 3**
  Recall from the previous lecture the mutually inverse bijections
  $$
  \Psi\colon 2^{A\times B}\to(2^A)^B,\qquad
  \Phi\colon(2^A)^B\to 2^{A\times B}.
  $$
  An element of $2^{A\times B}$ is a subset $S$ of $A\times B$. An element of $(2^A)^B$ is a function $B\to 2^A$. For each $b\in B$, read off the elements of $A$ paired with $b$ in $S$. Conversely, recover the pairs from their rows.
  $$
  \Psi(S)(b)=\{a\in A:(a,b)\in S\},\qquad
  \Phi(f)=\{(a,b)\in A\times B:a\in f(b)\}.
  $$

  - **Example 3.1**
    Let $A=\{a_1,a_2,a_3\}$ and $B=\{b_1,b_2,b_3,b_4\}$. The product
    $$
    A\times B=\{(a_i,b_j):1\le i\le 3,\ 1\le j\le 4\}
    $$
    has twelve elements. In the subset $S$ shown below, $(a_2,b_1)\in S$ and $(a_3,b_4)\notin S$.

    ![A subset of the twelve points in A times B. The points inside the outline belong to S.](./product-subset.svg)

    Reading the diagram one row at a time gives $f_S=\Psi(S)$, where
    $$
    \begin{aligned}
    f_S(b_1)&=\{a_2\},&
    f_S(b_2)&=\{a_1,a_2,a_3\},\\
    f_S(b_3)&=\{a_1,a_2\},&
    f_S(b_4)&=\{a_2\}.
    \end{aligned}
    $$

- **Remark 3.2**
  Write $X^Y$ for the set of all functions $Y\to X$. More generally, there is a bijection between $(X^Y)^Z$ and $X^{Y\times Z}$. It sends a function $F\colon Z\to X^Y$ to the function $(y,z)\mapsto F(z)(y)$. The inverse sends $H\colon Y\times Z\to X$ to $z\mapsto(y\mapsto H(y,z))$.

---

- **Definition 4 (Countable and Uncountable Sets)**
  Let $\mathbb N=\{1,2,3,\ldots\}$. A set $A$ is **countable** if there is an injection $A\to\mathbb N$. It is **denumerable** (countably infinite) if there is a bijection $A\to\mathbb N$. Thus the countable sets are exactly the finite sets and the denumerable sets. A set that is not countable is **uncountable**.

- **Example 4.1**
  The power set $2^{\mathbb N}$, the set of all subsets of $\mathbb N$, is uncountable. By Cantor's theorem there is no injection $2^{\mathbb N}\to\mathbb N$.

- **Example 4.2**
  The set $\mathbb N_{\ge 5}=\{n\in\mathbb N:n\ge 5\}$ is in bijection with $\mathbb N$. The shift $x\mapsto x+4$ sends $1\mapsto 5$, $2\mapsto 6$, $3\mapsto 7$, and so on. Its inverse is $n\mapsto n-4$.

  ![The shift by four on the positive integers.](./shift.svg)

- **Example 4.3**
  Find a bijection from the set of even integers $2\mathbb Z=\{2k:k\in\mathbb Z\}$ to $\mathbb N$.
  $$
  \begin{array}{c|rrrrrrrr}
  2k    &8&6&4&2&0&-2&-4&-6\\
  \hline
  f(2k) &8&6&4&2&1&3&5&7
  \end{array}
  $$
  The rule is
  $$
  f(2k)=
  \begin{cases}
  2k,&k>0,\\
  -2k+1,&k\le 0.
  \end{cases}
  $$
  The positive even integers map to themselves. The list $0,-2,-4,\ldots$ maps in order to the positive odd integers $1,3,5,\ldots$. Together these give each natural number exactly once.

- **Example 4.4**
  The bijections $\mathbb Z\to 2\mathbb Z$, $k\mapsto 2k$, and $f\colon 2\mathbb Z\to\mathbb N$ give a bijection $h\colon\mathbb Z\to\mathbb N$ by composition.
  $$
  h(k)=
  \begin{cases}
  2k,&k>0,\\
  1-2k,&k\le 0.
  \end{cases}
  \qquad
  \begin{array}{c|rrrrrr}
  k&0&1&-1&2&-2&3\\
  \hline
  h(k)&1&2&3&4&5&6
  \end{array}
  $$

  The set of odd integers $\mathbb Z_{\mathrm{odd}}=\{k\in\mathbb Z:k\text{ is odd}\}$ is also in bijection with $\mathbb Z$. First send $k$ to $k+1$ in $2\mathbb Z$, then divide by two. The resulting map $k\mapsto(k+1)/2$ has inverse $m\mapsto 2m-1$. Thus $\mathbb N_{\ge 5}$, $\mathbb Z$, $2\mathbb Z$, and $\mathbb Z_{\mathrm{odd}}$ are all countable.

---

- **Example 5**
  The set $\mathbb N\times\mathbb N$ is countable. Following successive diagonals in alternating directions lists every pair exactly once. What formula gives the number assigned to $(i,j)$ in the diagram?

  ![A diagonal enumeration of ordered pairs, starting with (1,1), (2,1), (1,2), and (1,3).](./diagonal-enumeration.svg)

  - **Answer 5.1**
    Put $s=i+j-1$ and $T_s=s(s+1)/2$, with $T_0=0$. The first $s-1$ diagonals contain $T_{s-1}$ pairs. On diagonal $s$, the position is $j$ when $s$ is even and $i$ when $s$ is odd. Thus the bijection is
    $$
    F(i,j)=
    \begin{cases}
    T_{s-1}+j,&s\text{ even},\\
    T_{s-1}+i,&s\text{ odd}.
    \end{cases}
    $$
    To recover the pair with number $n$, take the unique $s$ for which $T_{s-1}<n\le T_s$ and put $r=n-T_{s-1}$. The pair is $(s+1-r,r)$ when $s$ is even and $(r,s+1-r)$ when $s$ is odd.

- **Example 5.2**
  The set of rational numbers $\mathbb Q$ is countable.

  - **Proof 5.2.1**
    Write each rational number uniquely as $p/q$ in lowest terms, with $p\in\mathbb Z$ and $q\in\mathbb N$ positive. In particular, write zero as $0/1$. Using the bijection $h$ from Example 4.4 gives an injection $\mathbb Q\to\mathbb N\times\mathbb N$ by
    $$
    \frac pq\longmapsto (h(p),q)=
    \begin{cases}
    (2p,q),&p>0,\\
    (-2p+1,q),&p\le 0.
    \end{cases}
    $$
    Composing with $F$ gives an injection $\mathbb Q\to\mathbb N$. In the other direction, $k\mapsto k$ embeds $\mathbb N$ in $\mathbb Q$. Hence $\mathbb Q$ is denumerable.

    We can also give an injection $\mathbb Q\to\mathbb N$ directly by
    $$
    \frac pq\longmapsto
    \begin{cases}
    2^{2p}3^q,&p>0,\\
    2^{-2p+1}3^q,&p\le 0.
    \end{cases}
    $$
    Unique prime factorization recovers the exponents $h(p)$ and $q$, and $h(p)$ determines $p$. Thus distinct rational numbers have distinct images.

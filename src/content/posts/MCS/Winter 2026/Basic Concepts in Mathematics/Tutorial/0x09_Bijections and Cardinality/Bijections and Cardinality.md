---
title: "Bijections and Cardinality"
published: 2026-12-14
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

The Week 8–9 practice list and Handbook Exercises 1.94–1.121 give the same problems. The numbering follows the practice sheet, from Problem 1 (Exercise 1.94) through Problem 28 (Exercise 1.121). We take $\mathbb N=\{0,1,2,\ldots\}$ and $\mathbb Z_+=\{1,2,\ldots\}$.

## Enumerations and shifts

- **Corollary 1.89 (Countable unions)**
  A countable union of countable sets is countable.

  - **Proof**
    For each $A_n$ choose an injection $j_n\colon A_n\to\mathbb N$. Given $x$ in the union, let $n$ be the least index with $x\in A_n$. The pair $(n,j_n(x))$ determines $x$ uniquely, even if the sets overlap. Now apply the [diagonal enumeration of $\mathbb N^2$](../../../tutorial/0x07_explicit-bijections/explicit-bijections/#problem-1).

---

- **Problem 1**
  Give an explicit bijection $\mathbb Z_+\times\{0,1,2\}\to\mathbb N$ with an inverse.

  - **Solution 1.1**
    Send $(k,r)$ to $3(k-1)+r$. For $n=3q+r$ with $0\le r<3$, the inverse sends $n$ to $(q+1,r)$. Existence and uniqueness follow from division with remainder.

---

- **Problem 2**
  Construct a strictly increasing bijection from $\mathbb N$ onto an infinite $S\subseteq\mathbb N$. Deduce that every infinite countable set is denumerable.

  - **Solution 2.1**
    Put $s_0=\min S$ and successively take the least unused member. Infinitude prevents termination. Each $s\in S$ has only finitely many predecessors, so the process eventually reaches it. For any infinite countable set $X$, an injection $X\to\mathbb N$ is a bijection onto an infinite image. Follow the increasing enumeration of that image by the inverse.

---

- **Problem 3**
  Show that the dyadic rationals $m/2^n$, $m\in\mathbb Z$, $n\in\mathbb N$, are countably infinite.

  - **Solution 3.1**
    They form the image of the countable set $\mathbb Z\times\mathbb N$ under $(m,n)\mapsto m/2^n$. They contain all integers by taking $n=0$.

---

- **Problem 4**
  How many closed intervals $[p,q]$ with rational endpoints $p<q$ are there? What is their union?

  - **Solution 4.1**
    The endpoint pairs form a subset of $\mathbb Q^2$, and the intervals $[n,n+1]$ give infinitely many examples. The family is countably infinite. Every real $x$ belongs to $[\lfloor x\rfloor,\lfloor x\rfloor+1]$, so the union is the uncountable set $\mathbb R$.

---

- **Problem 5**
  Suppose $A$ contains distinct elements $a_0,a_1,\ldots$. Construct a bijection onto $A\setminus\{a_0,a_2,a_4,\ldots\}$ fixing the complement of the sequence.

  - **Solution 5.1**
    Map $a_n$ to $a_{2n+1}$. The odd indices occur exactly once. On every other input outside the sequence take the identity, whose image is disjoint from those odd-indexed elements.

## Geometric bijections

- **Problem 6**
  Map the open disc with center $c=(1,-2)$ and radius $2$ bijectively onto the open disc with center $d=(-3,1)$ and radius $5$. Give the inverse.

  - **Solution 6.1**
    Translate the first center to the origin, scale by $5/2$, and translate to $d$.
    $$
    F(p)=d+\tfrac52(p-c),\qquad F^{-1}(q)=c+\tfrac25(q-d).
    $$
    Indeed $\|F(p)-d\|=\tfrac52\|p-c\|$, so the two strict radius inequalities are equivalent.

---

- **Problem 7**
  For the radial shift from the closed to the open unit disc, see [Lecture 0x08, Example 4](../../../lecture/0x08_cantor-schroeder-bernstein-theorem/cantor-schroeder-bernstein-theorem/#example-4-open-and-closed-unit-discs). Its construction and inverse explain which circles move and why the origin stays fixed.

---

- **Problem 8**
  Show that the annulus $U=\{p\in\mathbb R^2:1<\|p\|<2\}$ has the cardinality of $\mathbb R^2$ by giving injections both ways.

  - **Solution 8.1**
    Inclusion gives one direction. In the other direction use
    $$
    p\longmapsto(3/2,0)+\frac{p}{2(1+\|p\|)}.
    $$
    The displacement has length strictly less than $1/2$, placing the image in $U$. Its length $r/(2+2r)$ increases strictly with $r=\|p\|$ and its direction recovers the direction of any nonzero input. Zero alone gives zero displacement. Thus Cantor–Bernstein applies.

## Subsets and decimal expansions

- **Problem 9**
  Let $\mathcal A$ and $\mathcal B$ be the families of subsets of $\mathbb N$ containing and omitting zero respectively. Construct bijections $\mathcal A\to\mathcal B$ and $2^{\mathbb N}\to\mathcal B$.

  - **Solution 9.1**
    Remove zero, with inverse adjoining zero. For the second map shift all elements by one, $S\mapsto\{n+1:n\in S\}$. Subtracting one from each member of the output recovers $S$.

---

- **Problem 10**
  For an injection $f\colon A\to B$ show that $F(S)=f(S)$ is an injection $2^A\to2^B$. Give the inverse for bijective $f$ and deduce $2^{\mathbb Z}\sim\mathbb R$.

  - **Solution 10.1**
    Injectivity gives $f^{-1}(f(S))=S$, so equal images imply equal inputs. If $f$ is also onto, $f(f^{-1}(T))=T$ for every $T\subseteq B$. Thus the preimage operation is the inverse. Apply this to $\mathbb Z\sim\mathbb N$ and use $2^{\mathbb N}\sim\mathbb R$.

---

- **Problem 11**
  For a set $A$ let $R_A=\{x\in A:x\notin x\}$. Prove $R_A\notin A$ and deduce that a universal set cannot exist.

  - **Solution 11.1**
    If $R_A\in A$, its defining condition would give $R_A\in R_A$ exactly when $R_A\notin R_A$. Thus every set misses at least the set $R_A$.

---

- **Problem 12**
  Compare $\mathbb N$, $\mathbb R$ and $2^{2^{\mathbb N}}$ by cardinality.

  - **Solution 12.1**
    Cantor's theorem applied first to $\mathbb N$ and then to $2^{\mathbb N}$ gives
    $$
    |\mathbb N|<|2^{\mathbb N}|=|\mathbb R|<|2^{2^{\mathbb N}}|.
    $$

---

- **Lemma 1.90 (Decimal expansions)**
  The repeating decimal $0.999\ldots$ equals $1$.

  - **Proof**
    Set $x=0.999\ldots$. Since $10x=9+x$, we have $9x=9$. Thus $0.4999\ldots=0.5000\ldots$ as well. To recover digits uniquely in the exercises below, always take the expansion without an eventual tail of nines.

---

- **Problem 13 (Interleaving digits)**
  Describe the image of the injection $(0,1)^2\to(0,1)$ which alternates digits of the two inputs. Give a number outside that image. Use decimal expansions without a tail of nines.

  - **Solution 13.1**
    Split the output into its odd and even digit streams. Each stream must contain at least one nonzero digit and must have no eventual tail of nines. Conversely these conditions give two canonical expansions in $(0,1)$ which interleave to recover the output. For $0.5000\ldots$ the even stream is identically zero, so it lies outside the image.

---

- **Problem 14**
  Given a prefix $p_1,\ldots,p_k$ of decimal digits and a sequence $x_1,x_2,\ldots$ in $(0,1)$, construct a real in $(0,1)$ starting with that prefix and missing the whole sequence.

  - **Solution 14.1**
    After writing the prefix, choose digit $k+n$ to be $1$ unless digit $k+n$ of $x_n$ is $1$, in which case choose $2$. The resulting expansion is positive, is less than one and has no tail of nines. It differs from each listed number at the designated place.

---

- **Problem 15**
  For the handbook encodings compute $f(\{0,1,4\})$ and the four smallest elements of $g(0.0507090213\ldots)$. Can $0.01010001$ be in the image of $f$?

  - **Solution 15.1**
    Here $f$ encodes each element $a$ in increasing order by $a$ zeros followed by one, with trailing zeros for finite sets and $f(\varnothing)=0.2$. The blocks $1,01,00001$ give $0.10100001$.

  - **Solution 15.2**
    Split the digits into blocks $0,50,709,0213,\ldots$. Prefixing each with one gives $10,150,1709,10213$. Later blocks have more digits.

  - **Solution 15.3**
    The zero counts before successive ones in $0.01010001$ are $1,1,3$. They fail strict increase, so no set has this code.

---

- **Problem 16**
  Give a bijection from $2^{\mathbb N}$ onto the decimals in $(0,1)$ using only digits $1,2$.

  - **Solution 16.1**
    In position $n+1$ write $2$ for membership of $n$ and $1$ otherwise. The digits determine a unique canonical decimal and the positions of the twos recover the set.

---

- **Problem 17**
  Let $\mathcal C$ consist of the subsets of $\mathbb N$ which are infinite and have infinite complement. Prove $|\mathcal C|=|\mathbb R|$.

  - **Solution 17.1**
    Inclusion embeds $\mathcal C$ into $2^{\mathbb N}$. In reverse use
    $$
    S\longmapsto\{3n:n\in\mathbb N\}\cup\{3n+1:n\in S\}.
    $$
    The multiples of three guarantee infinitude, the residue class two guarantees an infinite complement, and the residue class one recovers $S$. Apply Cantor–Bernstein.

---

- **Problem 18**
  Encode a sequence $(A_n)_{n\ge0}$ of subsets of $\mathbb N$ by a single subset of $\mathbb N^2$. Deduce the cardinality of all real sequences.

  - **Solution 18.1**
    The code is $\{(n,m):m\in A_n\}$. Reading the second coordinates in row $n$ recovers $A_n$, and every subset is obtained. Consequently
    $$
    \mathbb R^{\mathbb N}\sim(2^{\mathbb N})^{\mathbb N}\sim 2^{\mathbb N^2}\sim 2^{\mathbb N}\sim\mathbb R.
    $$

## Set operations and cardinality

- **Problem 19**
  Prove $A\subseteq B$ implies $|A|\le|B|$.

  - **Solution 19.1**
    The inclusion $a\mapsto a$ is injective.

---

- **Problem 20**
  If $A\subseteq B$ and $B$ is finite, show that equal cardinalities imply equality. Give an infinite counterexample.

  - **Solution 20.1**
    The disjoint decomposition $B=A\sqcup(B\setminus A)$ gives $|B\setminus A|=0$ in the finite case. In contrast $\mathbb N\setminus\{0\}$ is proper in $\mathbb N$ and the shift $n\mapsto n+1$ is a bijection onto it.

---

- **Problem 21**
  Compare the size of $A\cap B$ to both factors. For two countably infinite sets give empty, nonempty finite and countably infinite intersections.

  - **Solution 21.1**
    Both inclusions are injective. Fix $A=2\mathbb N$ and let $B$ successively be the odd numbers, the odd numbers together with $0$, and $\mathbb N$. The intersections are $\varnothing,\{0\},2\mathbb N$.

---

- **Problem 22**
  Bound $|A|,|B|$ by $|A\cup B|$ and give the finite union formula.

  - **Solution 22.1**
    Use the two inclusions. For finite sets split the union into $A\setminus B$, $A\cap B$ and $B\setminus A$. The sum $|A|+|B|$ counts the middle piece twice, giving $|A\cup B|=|A|+|B|-|A\cap B|$.

---

- **Problem 23**
  Prove the union of two countably infinite sets is countably infinite even if they overlap.

  - **Solution 23.1**
    Enumerate $A=(a_n)$ and $B=(b_n)$ without repetitions. Assign $a_n$ the code $2n$, and each $b_n\notin A$ the code $2n+1$. These disjoint codes give an injection into $\mathbb N$. The union contains the infinite set $A$, so Problem 2 applies.

---

- **Problem 24**
  Given $|A|\le|B|$ and $|C|\le|D|$, compare the products and deduce that $\mathbb Z^2$ is countably infinite.

  - **Solution 24.1**
    For injections $f,g$ use $(a,c)\mapsto(f(a),g(c))$, as in [Products and graphs, Exercise 17](../../../tutorial/0x06_cartesian-products/cartesian-products/#exercise-17). For bijections its inverse acts by $f^{-1},g^{-1}$ in the respective coordinates. Thus $\mathbb Z^2\sim\mathbb N^2\sim\mathbb N$.

## Power sets

- **Problem 25**
  Prove that inclusion of sets implies inclusion of power sets and that proper inclusion stays proper. Give an example of properly nested power sets of equal size.

  - **Solution 25.1**
    Every subset of $A$ is a subset of $B$ when $A\subseteq B$. If $b\in B\setminus A$ then $\{b\}$ belongs only to $2^B$. Take $A=\mathbb N\setminus\{0\}$ and $B=\mathbb N$. Applying Problem 10 to the shift gives a bijection of their power sets.

---

- **Problem 26**
  Prove $2^{A\cap B}=2^A\cap2^B$ and $2^A\cup2^B\subseteq2^{A\cup B}$. When is the inclusion an equality?

  - **Solution 26.1**
    Being contained in both sets is equivalent to being contained in their intersection. Being contained in either implies being contained in their union. If one set contains the other we have equality. Otherwise choose $a\in A\setminus B$, $b\in B\setminus A$. Then $\{a,b\}$ belongs to the right side alone.

---

- **Problem 27**
  For disjoint $A,B$ invert $S\mapsto(S\cap A,S\cap B)$ from $2^{A\cup B}$ to $2^A\times2^B$. Deduce the size of the power set of an $n$-element set.

  - **Solution 27.1**
    The inverse sends $(X,Y)$ to $X\cup Y$ because disjointness recovers the two parts exactly. Splitting off one singleton doubles the number of choices. Starting with the one subset of $\varnothing$, after $n$ steps the count is $2^n$.

---

- **Problem 28**
  Show that equipotent sets have equipotent power sets. What is the size of $2^C$ for a countably infinite set $C$?

  - **Solution 28.1**
    Problem 10 lifts any bijection to a bijection of power sets. In particular $C\sim\mathbb N$ gives $2^C\sim2^{\mathbb N}\sim\mathbb R$.

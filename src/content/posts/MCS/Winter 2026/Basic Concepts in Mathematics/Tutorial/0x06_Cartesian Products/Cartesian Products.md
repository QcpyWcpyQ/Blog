---
title: "Cartesian Products"
published: 2026-11-23
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

- **Problem 1**
  Let $f\colon X\to Y$ be a function, and let $B\subset Y$. Compute
  $$
  \pi_X(\Gamma_f\cap(X\times B)).
  $$

  - **Solution 1.1**
    A point $(x,f(x))$ of the graph lies in $X\times B$ exactly when $f(x)\in B$. Projecting onto the first coordinate gives
    $$
    \pi_X(\Gamma_f\cap(X\times B))
    =\{x\in X:f(x)\in B\}
    =f^{-1}(B).
    $$

---

- **Problem 2**
  Let $f\colon X\to Y$ be a function, and let $A\subset X$. Compute
  $$
  \pi_Y(\Gamma_f\cap(A\times Y)).
  $$

  - **Solution 2.1**
    The intersection consists of the points $(x,f(x))$ with $x\in A$. Projecting onto the second coordinate gives
    $$
    \pi_Y(\Gamma_f\cap(A\times Y))
    =\{f(x):x\in A\}
    =f(A).
    $$

---

- **Problem 3**
  Let $A$ and $B$ be finite sets. Show that
  $$
  \left(2^A\right)^B\neq2^{\left(A^B\right)}.
  $$

  - **Solution 3.1**
    Since $2^{(A^B)}$ is the power set of $A^B$, it contains $\varnothing$. If $B\ne\varnothing$, every function from $B$ to $2^A$ has a nonempty graph. Thus $\varnothing\notin(2^A)^B$, which distinguishes the two sets.

    If $B=\varnothing$, the empty function is the unique function from $B$ to either $A$ or $2^A$. Hence
    $$
    (2^A)^B=\{\varnothing\},\qquad
    2^{(A^B)}=\mathcal P(\{\varnothing\})
    =\{\varnothing,\{\varnothing\}\}.
    $$
    The two sets are therefore distinct in this case as well.

---

- **Problem 4**
  For functions $f:A\to B$ and $g:B\to C$, express the graph of $g\circ f$ using the graphs of $f$ and $g$.

  - **Solution 4.1**
    In $A\times B\times C$ take the intersection $(\Gamma_f\times C)\cap(A\times\Gamma_g)$, identifying nested tuples with triples. Its elements satisfy $b=f(a)$ and $c=g(b)$. Project onto the first and third coordinates:
    $$
    \Gamma_{g\circ f}=\pi_{A,C}\big((\Gamma_f\times C)\cap(A\times\Gamma_g)\big).
    $$

---

- **Problem 5 (Projections and countable intersections)**
  For $\pi_A:A\times B\to A$ and a family $(E_i)_{i\in I}$ of subsets of $A\times B$, show that projection preserves unions and gives an inclusion for intersections. Can that inclusion be strict? Find a decreasing sequence in $\mathbb R^2$ with empty intersection and with the intersection of its horizontal projections equal to $\mathbb R$.

  - **Solution 5.1**
    A point $a$ lies in $\pi_A(\bigcup_i E_i)$ exactly when some $b$ and some $i$ satisfy $(a,b)\in E_i$. Interchanging the two existential quantifiers gives $\pi_A(\bigcup_i E_i)=\bigcup_i\pi_A(E_i)$.

    If $(a,b)$ belongs to every $E_i$, the same $b$ witnesses $a\in\pi_A(E_i)$ for each $i$. Hence
    $$
    \pi_A\left(\bigcap_i E_i\right)\subseteq\bigcap_i\pi_A(E_i).
    $$
    In the reverse direction, different sets can require different witnesses. Take $E_n=\mathbb R\times[n,\infty)$ for $n\ge1$. These sets decrease and every projection is $\mathbb R$. No real second coordinate is at least every positive integer, so their intersection is empty.

    The course notes connect this distinction to a claim of Lebesgue and to Suslin's 1916 discovery, which led to work by Suslin and Luzin on analytic sets.

## Products and graphs
The Week 7 practice list uses $\Gamma_f=\{(x,f(x)):x\in A\}$ for the graph of $f\colon A\to B$. Exercises 0–2 are [Problem 1](#problem-1), [Problem 2](#problem-2) and [Problem 4](#problem-4) above. The product intersection in Exercise 5 is [Workshop 7, Exercise 3(a)](../../../workshop/week-7/week-7/#exercise-3).

- **Exercise 3**
  Let $A=\{1,2\}$ and $B=\{a,b,c\}$. List $A\times B$, $B\times A$ and $A\times\varnothing$.

  - **Solution 3.1**
    The first coordinate determines which set supplies the first entry.
    $$
    \begin{aligned}
    A\times B&=\{(1,a),(1,b),(1,c),(2,a),(2,b),(2,c)\},\\
    B\times A&=\{(a,1),(a,2),(b,1),(b,2),(c,1),(c,2)\}.
    \end{aligned}
    $$
    There is no possible second entry in $A\times\varnothing$, so the product is empty.

---

- **Exercise 4**
  For nonempty $A,B$, prove $A\times B=B\times A$ if and only if $A=B$.

  - **Solution 4.1**
    Their sets of first coordinates are $A$ and $B$ respectively, since both factors are nonempty. Equality forces $A=B$, which conversely makes both products $A\times A$.

---

- **Exercise 6**
  If $X\subseteq A$ and $Y\subseteq B$, show
  $$
  (A\times B)\setminus(X\times Y)=((A\setminus X)\times B)\cup(A\times(B\setminus Y)).
  $$

  - **Solution 6.1**
    A pair in $A\times B$ fails to belong to $X\times Y$ precisely when its first entry lies outside $X$ or its second entry lies outside $Y$. The two products on the right express exactly those alternatives.

---

- **Exercise 7**
  Let $f\colon\{-2,-1,0,1,2\}\to\{0,1,4,9\}$ send $x$ to $x^2$. Give its graph and image. Is $f$ injective or surjective?

  - **Solution 7.1**
    The graph is $\{(-2,4),(-1,1),(0,0),(1,1),(2,4)\}$ and the image is $\{0,1,4\}$. Inputs $-1,1$ collide and $9$ is missed, so neither property holds.

---

- **Exercise 8**
  Which of the following subsets of $\{1,2,3\}\times\{a,b\}$ are graphs of functions on $\{1,2,3\}$?

  (a) $\{(1,a),(2,b),(3,a)\}$.

  (b) $\{(1,a),(2,b)\}$.

  (c) $\{(1,a),(1,b),(2,b),(3,a)\}$.

  - **Solution 8.1**
    Only (a) uses each first coordinate exactly once. In (b) the input $3$ has no output. In (c) the input $1$ has two different outputs.

---

- **Exercise 9**
  For $f\colon A\to C$ and $g\colon B\to C$, when is $\Gamma_f\cup\Gamma_g$ the graph of a function on $A\cup B$?

  - **Solution 9.1**
    Every input is covered. An input can have competing outputs only on $A\cap B$. Thus the necessary and sufficient condition is $f(x)=g(x)$ for each $x\in A\cap B$.

---

- **Exercise 10**
  Swap the coordinates in every pair of $\Gamma_f$ for $f\colon A\to B$. When does this give a function on all of $B$? Identify it.

  - **Solution 10.1**
    The outputs paired with $b$ are exactly the elements of its fiber $f^{-1}(\{b\})$. Each fiber must have one element. Existence means surjectivity and uniqueness means injectivity. For bijective $f$ the swapped graph represents $f^{-1}$.

---

- **Exercise 11**
  Find both projections of $S=\{(1,a),(1,b),(3,b),(3,c)\}$. Can one pair be removed without changing either projection?

  - **Solution 11.1**
    The projections are $\{1,3\}$ and $\{a,b,c\}$. Remove $(1,b)$. The pair $(1,a)$ retains $1$ and $(3,b)$ retains $b$. Removing $(3,b)$ instead also works.

---

- **Exercise 12**
  For nonempty $A$, characterize the sets $B$ making $\pi_A\colon A\times B\to A$ injective or surjective.

  - **Solution 12.1**
    Each fiber over $a$ is $\{a\}\times B$. Thus injectivity is equivalent to $|B|\le1$, including the empty case, and surjectivity is equivalent to $B\ne\varnothing$.

---

- **Exercise 13**
  Specialize Problem 5 to two subsets $S,T$ of $A\times B$. Can the inclusion for intersections be strict with just two sets?

  - **Solution 13.1**
    The union identity and forward inclusion follow from Problem 5. For strictness take $S=\{(0,0)\}$ and $T=\{(0,1)\}$. Their intersection is empty, yet the projections both equal $\{0\}$.

---

- **Exercise 14**
  Show that $\pi_A(S)\times\pi_B(S)$ is the smallest Cartesian product containing $S\subseteq A\times B$. Can it strictly contain $S$?

  - **Solution 14.1**
    Each member of $S$ supplies one coordinate to each projection. Conversely if $S\subseteq X\times Y$, the projections are contained in $X$ and $Y$, respectively. This proves minimality. For $S=\{(0,0),(1,1)\}$ the product also contains $(0,1)$ and $(1,0)$.

---

- **Exercise 15**
  Show that $S\subseteq A\times B$ is the graph of a function $A\to B$ exactly when $\pi_A|_S\colon S\to A$ is bijective.

  - **Solution 15.1**
    Bijectivity means each $a$ has exactly one pair $(a,b)$ in $S$. This is precisely the graph condition. The function is $\pi_B\circ(\pi_A|_S)^{-1}$.

---

- **Exercise 16**
  Suppose $\Gamma_f=\{(1,b),(2,a),(3,b)\}$ and $\Gamma_g=\{(a,0),(b,1),(c,0)\}$. Find the graph of $g\circ f$ and all $g'\colon\{a,b,c\}\to\{0,1\}$ with $g'\circ f=g\circ f$.

  - **Solution 16.1**
    The graph is $\{(1,1),(2,0),(3,1)\}$. Since $f$ hits exactly $a,b$, the possible triples $(g'(a),g'(b),g'(c))$ are $(0,1,0)$ and $(0,1,1)$.

---

- **Exercise 17**
  For nonempty $A,B$ let $f\colon A\to C$ and $g\colon B\to D$. Prove $h(a,b)=(f(a),g(b))$ is injective if and only if each factor map is injective.

  - **Solution 17.1**
    Equality of pairs of outputs forces equality in each coordinate when both maps are injective. Conversely, fix $b_0\in B$. If $f(a)=f(a')$, injectivity of $h$ applied to $(a,b_0),(a',b_0)$ gives $a=a'$. Fixing $a_0\in A$ proves the assertion for $g$.

## Choice functions and counting

- **Exercise 18**
  List $\{0,1\}\times\{a\}\times\{2,3\}$. Interpret one triple as a choice function.

  - **Solution 18.1**
    The triples are $(0,a,2),(0,a,3),(1,a,2),(1,a,3)$. For instance the last one gives $f(1)=1$, $f(2)=a$, $f(3)=3$.

---

- **Exercise 19**
  Let $A_n=\{0,1\}$ at odd positive indices and $A_n=\{2\}$ at even indices. Give a bijection between $\prod_{n\ge1}A_n$ and the infinite binary sequences.

  - **Solution 19.1**
    Send $x$ to $(x_{2k-1})_{k\ge1}$. Its inverse inserts $2$ after every digit. All omitted coordinates are forced.

---

- **Exercise 20**
  For $A_n=\{n,n+1,\ldots\}$, $n\ge1$, determine the choice functions satisfying $f(n+1)=f(n)+1$.

  - **Solution 20.1**
    The difference $f(n)-n$ is constant. Thus $f(n)=n+c$ with $c=f(1)-1$ a nonnegative integer. Every such $c$ gives a valid choice at each index.

---

- **Exercise 21**
  Let $A,B$ be finite and $C\subseteq A\cup B$. Count pairs $(X,Y)$ with $X\subseteq A$, $Y\subseteq B$ and $X\cup Y=C$.

  - **Solution 21.1**
    Elements outside $C$ occur in neither set. Elements in $C$ lying in only one of $A,B$ have a forced choice. Each element of $C\cap A\cap B$ can lie in $X$ alone, $Y$ alone or both. Independent choices give $3^{|C\cap A\cap B|}$ pairs.

---

- **Exercise 22**
  If $|A|=m\ge2$ and $|B|=n\ge1$, count the subsets of $A\times B$ with exactly two pairs above each second coordinate.

  - **Solution 22.1**
    Associate $S$ with the function $b\mapsto\{a:(a,b)\in S\}$. Each value is a two-element subset of $A$ and the function recovers $S$. Hence the count is $\left(\binom{m}{2}\right)^n$.

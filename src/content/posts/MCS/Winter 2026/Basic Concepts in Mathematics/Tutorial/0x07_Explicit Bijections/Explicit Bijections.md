---
title: "Explicit Bijections"
published: 2026-11-30
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

## Explicit bijections

- **Problem 1**
  Construct an explicit bijection from $\mathbb N$ to $\mathbb N\times\mathbb N$.

  **Idea.** Arrange the pairs in a table and follow its diagonals.

  - **Solution 1.1**
    Use $\mathbb N=\{0,1,\ldots\}$. Diagonal $s$ consists of $(s,0),(s-1,1),\ldots,(0,s)$. The preceding diagonals contain $T_s=s(s+1)/2$ pairs. Given $n$, choose the unique $s$ with $T_s\leq n<T_{s+1}$ and put $j=n-T_s$. Send $n$ to $(s-j,j)$. The inverse sends $(a,b)$ to $T_{a+b}+b$.

---

- **Problem 2**
  Construct an explicit bijection between $\mathbb N$ and $F=\bigcup_{k\geq0}\mathbb N^k$, the set of all finite sequences of natural numbers.

  **Hint.** Encode $(a_1,\ldots,a_k)$ by $2^{a_1+1}3^{a_2+1}\cdots p_k^{a_k+1}$, where $p_k$ is the $k$th prime.

  - **Solution 2.1**
    Give the empty sequence the code $1$. Unique factorization makes the code injective. Its image consists of $1$ and those integers whose prime divisors form an initial segment of the primes. List precisely these codes in increasing order as $c_0,c_1,\ldots$. Send $n$ to the sequence obtained by factoring $c_n$ and subtracting one from every exponent. Every valid code has finitely many predecessors and appears exactly once. Conversely, the index of a sequence is the number of valid codes smaller than its code.

---

- **Problem 3**
  Construct an explicit bijection between $(0,1)$ and $\mathbb R$.

  **Hint.** First map $(0,1)$ bijectively to $(0,\infty)$, for example by a rational function, and then map $(0,\infty)$ to $\mathbb R$.

  - **Solution 3.1**
    The map $x\mapsto t=x/(1-x)$ has inverse $t\mapsto t/(1+t)$. The map $t\mapsto\log t$ has inverse $y\mapsto e^y$. Their composition $x\mapsto\log(x/(1-x))$ is therefore a bijection with inverse $y\mapsto e^y/(1+e^y)$.

---

## Week 7 in-class tutorial

**In-class assignment instructions.** Work individually using loose paper and a pen. Put away phones, tablets, computers, books, and notebooks until the instructor asks you to photograph your work. The in-class instructions prohibit AI tools. Write your name, student ID, and the date at the top. Copy the assigned problem and present your reasoning in clear, logical steps. Presentation counts toward the grade, and illegible solutions may be rejected.

- **Problem 1**
  Let $A,B\subseteq U$, with complements relative to $U$. Prove that $A\subseteq B$ if and only if $B^c\subseteq A^c$. Also prove that $A\cap B=\varnothing$ if and only if $A\subseteq B^c$.

  - **Solution 1.1**
    The implication $x\in A\Rightarrow x\in B$ is equivalent to its contrapositive $x\notin B\Rightarrow x\notin A$. Requiring these for every $x\in U$ proves the first equivalence. The intersection is empty exactly when each $x\in A$ satisfies $x\notin B$, which is $A\subseteq B^c$.

---

- **Problem 2**
  Let $g:X\to Y$ and $f:Y\to Z$. If $f\circ g$ is bijective, prove that $g$ is injective and $f$ is surjective. Give an example showing that the converse fails.

  - **Solution 2.1**
    If $g(x)=g(x')$, applying $f$ and using injectivity of $f\circ g$ gives $x=x'$. For every $z\in Z$, surjectivity of $f\circ g$ supplies an $x$ with $f(g(x))=z$, so $f$ is onto. For the converse take $X=\{0\}$, $Y=Z=\{0,1\}$, let $g$ be inclusion and let $f$ be the identity. Their composition misses $1$.

---

- **Problem 3**
  Let $f:X\to Y$. Prove that $f(f^{-1}(C))=C\cap f(X)$ for every $C\subseteq Y$.

  - **Solution 3.1**
    A point $y$ belongs to the left side exactly when $y=f(x)$ for some $x\in X$ satisfying $f(x)\in C$. This says precisely that $y\in f(X)$ and $y\in C$.

**Photograph, hand in, and upload.** Stop writing when instructed. Photograph every page before handing the original to the instructor. Put your phone away and remain quiet until the assignment ends. In the week's Moodle assignment, select *Add submission*, upload only the photographs taken before handing in the paper, and select *Save changes* by the announced deadline. Uploading later is allowed. Check that the saved photos are correct and legible. The instructor compares them with the originals under the course rules. An incorrect upload does not entitle the student to another attempt.

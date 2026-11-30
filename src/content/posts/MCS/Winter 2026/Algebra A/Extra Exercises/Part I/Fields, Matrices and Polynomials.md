---
title: "Part I — Fields, Matrices and Polynomials"
published: 2026-11-30
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

- **Exercise 1**
  Consider the following sets with the indicated operations.

  1. $S=\{a+b\sqrt3:a,b\in\mathbb Q\}$ with the usual real addition and multiplication.
  2. $T=\mathbb R\times\mathbb R$ with componentwise addition and multiplication.
  3. $U=2\mathbb Z$ with the usual integer addition and multiplication.

  Determine which structures are fields. Justify your answers. For each field, describe the multiplicative inverse of a general nonzero element.

  - **Solution 1.1**
    $S$ contains $0,1$ and is closed under addition, negation and multiplication. The other field laws are inherited from $\mathbb R$. For $a+b\sqrt3\ne0$ its inverse is $(a-b\sqrt3)/(a^2-3b^2)\in S$. The denominator cannot vanish for a nonzero pair of rationals because $\sqrt3$ is irrational. In $T$ the nonzero elements $(1,0)$ and $(0,1)$ multiply to zero. In $U$ a multiplicative identity would satisfy $2e=2$, but $1\notin2\mathbb Z$. Thus only $S$ is a field.

---

- **Exercise 2**
  Let $F$ be a field. Use the field axioms to prove the following.

  1. $(-1)a=-a$ for every $a\in F$.
  2. $(a^{-1})^{-1}=a$ for every nonzero $a\in F$.
  3. If $a\ne0$ and $ab=ac$, then $b=c$.

  - **Solution 2.1**
    By distributivity, $0a=(0+0)a=0a+0a$, so $0a=0$. Now $a+(-1)a=(1-1)a=0$, giving the first identity by uniqueness of the additive inverse. Since $a^{-1}a=1$, uniqueness of the multiplicative inverse gives the second. Multiplying $ab=ac$ by $a^{-1}$ gives the third by associativity.

---

- **Exercise 3**
  Perform the following computations in $\mathbb Z_{11}$. Write your answers as elements of $\mathbb Z_{11}$ and use multiplicative-inverse notation throughout.

  1. Find $7^{-1}$ and $9^{-1}$.
  2. Compute $3\cdot7^{-1}+5\cdot9^{-1}$.
  3. Compute $(8+3\cdot6^{-1})^{-1}$.

  - **Solution 3.1**
    $7^{-1}=8$ and $9^{-1}=5$ since $56\equiv45\equiv1\pmod{11}$. Hence $3\cdot8+5\cdot5=49\equiv5$. Since $6^{-1}=2$, the final expression is $14^{-1}=3^{-1}=4$ in $\mathbb Z_{11}$.

---

- **Exercise 4**
  Let $A=\begin{pmatrix}1&2\\-1&0\end{pmatrix}$, $B=\begin{pmatrix}0&3\\2&1\end{pmatrix}$, and $C=\begin{pmatrix}1&-2\\4&0\end{pmatrix}$ in $M_2(\mathbb R)$.

  1. Compute $AB$ and $AC$.
  2. Compute $A(B+C)$.
  3. Check directly that $A(B+C)=AB+AC$.

  - **Solution 4.1**
    Multiplication gives $AB=\begin{pmatrix}4&5\\0&-3\end{pmatrix}$ and $AC=\begin{pmatrix}9&-2\\-1&2\end{pmatrix}$. Since $B+C=\begin{pmatrix}1&1\\6&1\end{pmatrix}$, multiplication by $A$ gives $\begin{pmatrix}13&3\\-1&-1\end{pmatrix}$, also the entrywise sum of $AB$ and $AC$.

---

- **Exercise 5**
  Let $A=\begin{pmatrix}2&1\\0&2\end{pmatrix}$ and $X=\begin{pmatrix}a&b\\c&d\end{pmatrix}$ with real entries. Determine all $X$ such that $AX=XA$.

  - **Solution 5.1**
    The products are $\begin{pmatrix}2a+c&2b+d\\2c&2d\end{pmatrix}$ and $\begin{pmatrix}2a&a+2b\\2c&c+2d\end{pmatrix}$. Equality requires exactly $c=0$, $d=a$, giving $X=\begin{pmatrix}a&b\\0&a\end{pmatrix}$ for arbitrary $a,b$.

---

- **Exercise 6**
  Let $f(x)=3x^3-2x^2+x-4$ and $g(x)=x^2+2x-1$ in $\mathbb R[x]$.

  1. Expand and simplify $(x-1)f(x)-(2x^2+1)g(x)$.
  2. Find the degree and leading coefficient of the result.

  - **Solution 6.1**
    The products are $3x^4-5x^3+3x^2-5x+4$ and $2x^4+4x^3-x^2+2x-1$. Their difference is $x^4-9x^3+4x^2-7x+5$, of degree $4$ and leading coefficient $1$.

---

- **Exercise 7**
  Let $f(x)=4x^3+2x-1$, $g(x)=-4x^3+3x^2-x+2$, and $h(x)=x^2-2x+1$ in $\mathbb R[x]$.

  1. Compute $f+g$ and $f-g$.
  2. Find the degrees of $f,g,f+g,f-g$.
  3. Compute $(f+g)h$ and compare its degree with $\deg(f+g)+\deg h$.

  - **Solution 7.1**
    Collecting like terms gives $f+g=3x^2+x+1$ and $f-g=8x^3-3x^2+3x-3$. The respective degrees are $3,3,2,3$. Expansion gives $(f+g)h=3x^4-5x^3+2x^2-x+1$ of degree $4=2+2$.

---

- **Exercise 8**
  Although $\mathbb Z_8$ is not a field, polynomials with coefficients in $\mathbb Z_8$ can be added and multiplied by the usual rules, with all coefficient calculations performed modulo $8$. Consider
  $$
  p=2x^2+x+1,\qquad q=4x+1,\qquad r=3x^2+2x+1.
  $$

  1. Find nonzero $a,b\in\mathbb Z_8$ such that $ab=0$. Explain why $\mathbb Z_8$ is not a field.
  2. Compute $pq$ and $qr$ in $\mathbb Z_8[x]$.
  3. Compare $\deg(pq)$ with $\deg p+\deg q$, and $\deg(qr)$ with $\deg q+\deg r$.
  4. Explain the difference by multiplying the leading coefficients in $\mathbb Z_8$.

  - **Solution 8.1**
    $2\cdot4=0$ in $\mathbb Z_8$. A nonzero factor in a field could be cancelled, so this excludes a field. Multiplying and reducing coefficients gives $pq=6x^2+5x+1$ and $qr=4x^3+3x^2+6x+1$. The first has degree $2<3$ because $2\cdot4=0$, while the second has degree $3=1+2$ because $4\cdot3=4\ne0$.

---

- **Exercise 9**
  A nonzero $a\in\mathbb Z_8$ is a zero divisor if $ab=0$ for some nonzero $b\in\mathbb Z_8$. Let $D$ be the set of such $a$. For a nonzero polynomial $f\in\mathbb Z_8[x]$, let $\operatorname{lc}(f)$ denote its leading coefficient.

  1. Determine $D$.
  2. Let $f,g\in\mathbb Z_8[x]$ be nonzero. Show that if $\operatorname{lc}(f)\notin D$, then $fg\ne0$ and $\deg(fg)=\deg f+\deg g$.
  3. Show that if this equality holds for every nonzero $g\in\mathbb Z_8[x]$, then $\operatorname{lc}(f)\notin D$. **Hint.** Consider constant polynomials. If $fg=0$, the equality does not hold.
  4. Which of $p,q,r$ from Exercise 8 satisfy this equality for every nonzero polynomial multiplied by them?

  - **Solution 9.1**
    $D=\{2,4,6\}$: each is killed by $4$ and every odd residue is a unit. The coefficient in degree $\deg f+\deg g$ is $\operatorname{lc}(f)\operatorname{lc}(g)$, nonzero if $\operatorname{lc}(f)\notin D$. Conversely, if the leading coefficient is a zero divisor, choose a nonzero constant $g$ annihilating it. The product has smaller degree or is zero. Of the three leading coefficients $2,4,3$, only $3$ is outside $D$, so only $r$ has the required property.

---

- **Exercise 10 (Optional and challenging)**
  A commutative ring with identity (or commutative ring with $1$) is a set $R$ with addition and multiplication satisfying the field axioms except that nonzero elements need not have multiplicative inverses. Assume $1\ne0$. A nonzero $a\in R$ is a zero divisor if $ab=0$ for some nonzero $b\in R$. Define
  $$
  D(R)=\{a\in R\setminus\{0\}:ab=0\text{ for some }b\in R\setminus\{0\}\}.
  $$
  Write $\operatorname{lc}(f)$ for the leading coefficient of a nonzero $f\in R[x]$ and use $\deg0=-\infty$.

  1. Explain why every field is a commutative ring with identity and why $D(F)=\varnothing$ for every field $F$.
  2. For nonzero $f\in R[x]$, prove that if $\operatorname{lc}(f)\notin D(R)$, then $fg\ne0$ and $\deg(fg)=\deg f+\deg g$ for every nonzero $g\in R[x]$.
  3. Prove the converse. **Hint.** If $\operatorname{lc}(f)$ is a zero divisor, choose an appropriate nonzero constant polynomial $g$.
  4. Conclude that, for every nonzero $f\in R[x]$, the degree equality holds for every nonzero $g$ if and only if $\operatorname{lc}(f)\notin D(R)$.
  5. Observe that $\deg(fg)=\deg f+\deg g$ for all nonzero $f,g$ over a field. Explain why this follows.

  - **Solution 10.1**
    1. A field satisfies all the required ring axioms. If $ab=0$ and $a\ne0$, multiplying by $a^{-1}$ gives $b=0$.
    2. If $m=\deg f$ and $n=\deg g$, the coefficient of $x^{m+n}$ is the product of the two leading coefficients. It is nonzero by the hypothesis, and there are no higher terms.
    3. If $b\ne0$ annihilates $\operatorname{lc}(f)$, take $g=b$. Then $\deg(fg)<m=m+\deg g$, also when $fg=0$.
    4. Parts 2 and 3 prove the two directions.
    5. In a field the set of zero divisors is empty, so the criterion applies to every nonzero leading coefficient.

---

- **Exercise 11**
  Work in $\mathbb Z_{11}[x]$.

  1. Construct two nonzero polynomials $f,g$ with $\deg f=\deg g=3$ and $\deg(f+g)=1$.
  2. For your choice, compute the leading coefficient and degree of $fg$.
  3. Can nonzero $u,v\in\mathbb Z_{11}[x]$ satisfy $\deg(uv)<\deg u+\deg v$? Justify your answer.

  - **Solution 11.1**
    Take $f=x^3$ and $g=-x^3+x$. Their sum is $x$ and their product is $-x^6+x^4$, with degree $6$ and leading coefficient $10$. Since $\mathbb Z_{11}$ is a field, two nonzero leading coefficients cannot multiply to zero, so no such $u,v$ exist.

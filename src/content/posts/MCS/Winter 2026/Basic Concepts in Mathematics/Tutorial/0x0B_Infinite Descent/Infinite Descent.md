---
title: "Infinite Descent"
published: 2026-12-21
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

Basic Concepts, §3.1.1. In a descent proof we choose a positive integer attached to a hypothetical solution. A second solution with a strictly smaller value contradicts the well-ordering of the positive integers.

- **Problem 1 (Squares modulo three)**
  Expand the square of each possible residue form of an integer and determine the possible remainders modulo $3$.

  - **Solution 1.1**
    For every $k\in\mathbb Z$,
    $$
    \begin{aligned}
    (3k)^2&=3(3k^2),\\
    (3k+1)^2&=3(3k^2+2k)+1,\\
    (3k+2)^2&=3(3k^2+4k+1)+1.
    \end{aligned}
    $$
    The only square residues are $0$ and $1$.

- **Lemma 5**
  If $3\mid m^2$, then $3\mid m$.

  - **Proof**
    Only the first case of Problem 1 gives remainder zero.

---

- **Problem 2 (A first descent)**
  Show that $x^2+y^2=3z^2$ has only the integer solution $(0,0,0)$.

  - **Solution 2.1**
    If $z=0$, both squares on the left vanish. Otherwise take a nonzero solution with $|z|$ minimal. The two square residues must sum to $0$ modulo $3$. Among $0+0,0+1,1+1$ only the first qualifies. Lemma 5 gives $x=3x_1$ and $y=3y_1$. Substitution yields
    $$
    z^2=3(x_1^2+y_1^2).
    $$
    Thus $z=3z_1$ as well. Dividing the original equation by $9$ gives $x_1^2+y_1^2=3z_1^2$ with $0<|z_1|=|z|/3<|z|$, a contradiction.

---

- **Lemma 6 (Parity)**
  Each of $2\mid u^2$, $4\mid u^2$ and $2\mid u^4$ implies $2\mid u$.

  - **Proof**
    Every positive power of an odd integer is odd.

- **Lemma 7 (Coprime factors of a square)**
  If $x,y$ are coprime positive integers and $xy=z^2$, then $x$ and $y$ are squares.

  - **Proof**
    Each prime dividing the product occurs in just one factor. Its exponent in that factor is its exponent in the square $z^2$, hence even.

---

- **Problem 3 (Primitive Pythagorean triples)**
  Suppose $a^2+b^2=c^2$ with positive integers $a,b,c$ and $\gcd(a,b)=1$. After interchanging the legs if needed, prove that there are coprime $m>n\ge1$ of opposite parity such that
  $$
  a=m^2-n^2,\qquad b=2mn,\qquad c=m^2+n^2.
  $$

  - **Solution 3.1**
    Both legs cannot be odd since a square cannot be $2$ modulo $4$. Coprimality rules out two even legs. Take $a$ odd and $b$ even, so $c$ is odd. A prime dividing both $a$ and $c$ would divide $b^2$ and hence $b$, which is impossible. Thus $\gcd(a,c)=1$.

  - **Solution 3.2**
    Factoring $c^2-a^2$ and dividing by four gives
    $$
    \left(\frac b2\right)^2=\frac{c+a}{2}\cdot\frac{c-a}{2}.
    $$
    The factors are positive integers. Any common divisor divides their sum $c$ and difference $a$. By Lemma 7 they are $m^2$ and $n^2$ with $m>n\ge1$ and $\gcd(m,n)=1$. Adding, subtracting and multiplying gives the stated formulas. Since $c$ is odd, $m$ and $n$ have opposite parity.

---

- **Problem 4 (Fermat’s descent for fourth powers)**
  Prove the stronger statement that $x^4+y^4=w^2$ has no integer solution with $xy\ne0$. Deduce that $x^4+y^4=z^4$ has no solution with $xyz\ne0$.

  - **Solution 4.1 (Steps 1–3)**
    Take absolute values and choose a positive solution with $w$ minimal among all solutions to the square equation. If $g=\gcd(x,y)>1$, then $g^4\mid w^2$ gives $g^2\mid w$. Dividing $x,y,w$ by $g,g,g^2$ respectively would decrease $w$. Hence $\gcd(x,y)=1$. Any prime dividing $w$ and one of the legs would divide the other leg, so the three numbers are pairwise coprime.

    Two odd fourth powers would sum to $2$ modulo $4$. We may therefore take $x$ odd and $y$ even. Then $(x^2,y^2,w)$ is a primitive Pythagorean triple.

  - **Solution 4.2 (Steps 4–6)**
    Problem 3 gives coprime $u>v\ge1$ of opposite parity with
    $$
    x^2=u^2-v^2,\qquad y^2=2uv,\qquad w=u^2+v^2.
    $$
    If $u$ were even, $x^2$ would be $-1$ modulo $4$. Hence $u$ is odd, $v$ is even and $\gcd(u,2v)=1$. Lemma 7 applied to $u(2v)=y^2$ gives $u=a^2$ and $2v=(2b)^2$, since an even square has an even square root. Thus $v=2b^2$ and $\gcd(a,b)=1$.

  - **Solution 4.3 (Steps 7–9)**
    The first equation becomes $x^2+(2b^2)^2=(a^2)^2$. The legs are coprime since $x$ is odd and a common prime divisor of $x,b$ would also divide $a$. Applying Problem 3 a second time gives
    $$
    x=c^2-d^2,\qquad b^2=cd,\qquad a^2=c^2+d^2,
    $$
    with $c>d\ge1$ and $\gcd(c,d)=1$. Lemma 7 now gives $c=r^2$ and $d=s^2$ for coprime positive integers $r,s$.

  - **Solution 4.4 (Steps 10–12)**
    We have constructed a new solution $r^4+s^4=a^2$ and
    $$
    0 < a \le a^2=u \le u^2 < u^2+v^2=w.
    $$
    This contradicts the minimality of $w$. Finally, a solution to the fourth-power equation would give a solution to the square equation by setting $w=z^2$. The descent works because the smaller right-hand side only needs to be a square.

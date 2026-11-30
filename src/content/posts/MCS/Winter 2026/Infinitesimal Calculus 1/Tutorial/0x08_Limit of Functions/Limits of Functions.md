---
title: "Limits of Functions"
published: 2026-11-18
description: "Boundary points, epsilon-delta proofs, and the algebra of limits"
tags: [MCS]
category: MCS
draft: false
image: ""
---

- **Exercise 1**
  Let
  $$
  A=\left\{\frac1n:n\in\mathbb N,\ n\geqslant1\right\}\cup\{0\}.
  $$
  Determine the interior, boundary, and exterior of $A$.

  - **Solution 1.1**
    We first prove that every point $1/n$ is a boundary point of $A$. Fix $n\geqslant1$ and let $\varepsilon>0$. The interval
    $$
    \left(\frac1n-\varepsilon,\frac1n+\varepsilon\right)
    $$
    intersects $A$ because it contains $1/n$.

    Set
    $$
    d_n=\frac1n-\frac1{n+1}>0.
    $$
    If $\varepsilon<d_n$, let
    $$
    y=\frac1n-\frac\varepsilon2.
    $$
    Then
    $$
    \frac1{n+1}<y<\frac1n,
    $$
    so $y\notin A$, while
    $$
    \left|y-\frac1n\right|=\frac\varepsilon2<\varepsilon.
    $$
    If $\varepsilon\geqslant d_n$, let
    $$
    y=\frac12\left(\frac1n+\frac1{n+1}\right).
    $$
    Again,
    $$
    \frac1{n+1}<y<\frac1n,
    $$
    and hence $y\notin A$. Moreover,
    $$
    \left|y-\frac1n\right|
    =\frac{d_n}{2}
    \leqslant\frac\varepsilon2
    <\varepsilon.
    $$
    Thus every neighbourhood of $1/n$ intersects both $A$ and $A^{\mathsf c}$, so $1/n\in\partial A$.

    We next prove that $0$ is a boundary point. Let $\varepsilon>0$. Since
    $$
    \lim_{n\to\infty}\frac1n=0,
    $$
    there exists $N\in\mathbb N$ such that
    $$
    \frac1{N+1}<\varepsilon.
    $$
    Therefore,
    $$
    \frac1{N+1}\in(-\varepsilon,\varepsilon)\cap A.
    $$
    On the other hand,
    $$
    -\frac\varepsilon2\in(-\varepsilon,\varepsilon)\cap A^{\mathsf c}.
    $$
    Hence $0\in\partial A$.

    It remains to classify the points outside $A$. Let $x\in A^{\mathsf c}$.

    1. If $x<0$, choose $\varepsilon=-x/2$. Then
       $$
       (x-\varepsilon,x+\varepsilon)\subseteq(-\infty,0)\subseteq A^{\mathsf c}.
       $$

    2. If $x>1$, choose $\varepsilon=(x-1)/2$. Then
       $$
       (x-\varepsilon,x+\varepsilon)\subseteq(1,\infty)\subseteq A^{\mathsf c}.
       $$

    3. Suppose that $0<x<1$ and $x\ne1/n$ for every $n\geqslant1$. There exists $n\geqslant1$ such that
       $$
       \frac1{n+1}<x<\frac1n.
       $$
       Choose
       $$
       \varepsilon
       =\frac12\min\left\{x-\frac1{n+1},\frac1n-x\right\}.
       $$
       Then
       $$
       (x-\varepsilon,x+\varepsilon)
       \subseteq
       \left(\frac1{n+1},\frac1n\right)
       \subseteq A^{\mathsf c}.
       $$

    Hence every point of $A^{\mathsf c}$ is an exterior point of $A$. Since every point of $A$ is a boundary point, $A$ has no interior points. Therefore,
    $$
    A^\circ=\varnothing,
    \qquad
    \partial A=A,
    \qquad
    \operatorname{ext}(A)=A^{\mathsf c}.
    $$

---

- **Exercise 2**
  Prove the following statements using the $\varepsilon$-$\delta$ definition.

  1. $\displaystyle\lim_{x\to1}\frac1x=1$.
  2. $\displaystyle\lim_{x\to a}x^2=a^2$ for every $a\in\mathbb R$.

  - **Solution 2.1**
    Let $\varepsilon>0$ and choose
    $$
    \delta=\min\left\{\frac12,\frac\varepsilon2\right\}.
    $$
    If $0<|x-1|<\delta$, then
    $$
    |x|>\frac12.
    $$
    Consequently,
    $$
    \left|\frac1x-1\right|
    =\frac{|x-1|}{|x|}
    <2|x-1|
    <2\delta
    \leqslant\varepsilon.
    $$
    Therefore,
    $$
    \lim_{x\to1}\frac1x=1.
    $$

  - **Solution 2.2**
    Fix $a\in\mathbb R$. Let $\varepsilon>0$ and choose
    $$
    \delta
    =\min\left\{1,\frac\varepsilon{2|a|+1}\right\}.
    $$
    If $0<|x-a|<\delta$, then $|x-a|<1$ and
    $$
    |x+a|
    =|(x-a)+2a|
    \leqslant|x-a|+2|a|
    <2|a|+1.
    $$
    Hence
    $$
    \begin{aligned}
    |x^2-a^2|
    &=|x-a||x+a|\\
    &<(2|a|+1)|x-a|\\
    &<(2|a|+1)\delta\\
    &\leqslant\varepsilon.
    \end{aligned}
    $$
    Therefore,
    $$
    \lim_{x\to a}x^2=a^2.
    $$

---

- **Theorem 3 (Algebra of Limits)**
  Suppose that
  $$
  \lim_{x\to a}f(x)=L
  \qquad\text{and}\qquad
  \lim_{x\to a}g(x)=M.
  $$
  Then

  1. $\displaystyle\lim_{x\to a}\bigl(f(x)+g(x)\bigr)=L+M$.
  2. $\displaystyle\lim_{x\to a}f(x)g(x)=LM$.
  3. If $M\ne0$, then
     $$
     \lim_{x\to a}\frac{f(x)}{g(x)}=\frac LM.
     $$

  - **Proof 3.1 (Sum)**
    Let $\varepsilon>0$. There exist $\delta_1,\delta_2>0$ such that
    $$
    0<|x-a|<\delta_1
    \implies
    |f(x)-L|<\frac\varepsilon2
    $$
    and
    $$
    0<|x-a|<\delta_2
    \implies
    |g(x)-M|<\frac\varepsilon2.
    $$
    Set $\delta=\min\{\delta_1,\delta_2\}$. If $0<|x-a|<\delta$, then
    $$
    \begin{aligned}
    |f(x)+g(x)-(L+M)|
    &\leqslant|f(x)-L|+|g(x)-M|\\
    &<\frac\varepsilon2+\frac\varepsilon2\\
    &=\varepsilon.
    \end{aligned}
    $$

  - **Proof 3.2 (Product)**
    Since $g(x)\to M$, there exists $\delta_0>0$ such that
    $$
    0<|x-a|<\delta_0
    \implies
    |g(x)-M|<1.
    $$
    Therefore,
    $$
    |g(x)|<|M|+1.
    $$
    Let $\varepsilon>0$. Choose $\delta_1,\delta_2>0$ such that
    $$
    0<|x-a|<\delta_1
    \implies
    |f(x)-L|<\frac\varepsilon{2(|M|+1)}
    $$
    and
    $$
    0<|x-a|<\delta_2
    \implies
    |g(x)-M|<\frac\varepsilon{2(|L|+1)}.
    $$
    Set $\delta=\min\{\delta_0,\delta_1,\delta_2\}$. If $0<|x-a|<\delta$, then
    $$
    \begin{aligned}
    |f(x)g(x)-LM|
    &=|g(x)(f(x)-L)+L(g(x)-M)|\\
    &\leqslant|g(x)||f(x)-L|+|L||g(x)-M|\\
    &<(|M|+1)\frac\varepsilon{2(|M|+1)}
      +|L|\frac\varepsilon{2(|L|+1)}\\
    &<\varepsilon.
    \end{aligned}
    $$

  - **Proof 3.3 (Quotient)**
    Assume that $M\ne0$. We first prove that
    $$
    \lim_{x\to a}\frac1{g(x)}=\frac1M.
    $$
    Let $\varepsilon>0$. Since $g(x)\to M$, there exist $\delta_1,\delta_2>0$ such that
    $$
    0<|x-a|<\delta_1
    \implies
    |g(x)-M|<\frac{|M|}{2}
    $$
    and
    $$
    0<|x-a|<\delta_2
    \implies
    |g(x)-M|<\frac{\varepsilon|M|^2}{2}.
    $$
    Set $\delta=\min\{\delta_1,\delta_2\}$. If $0<|x-a|<\delta$, then
    $$
    |g(x)|
    \geqslant|M|-|g(x)-M|
    >\frac{|M|}{2}>0.
    $$
    Thus
    $$
    \begin{aligned}
    \left|\frac1{g(x)}-\frac1M\right|
    &=\frac{|g(x)-M|}{|g(x)||M|}\\
    &<\frac{2}{|M|^2}|g(x)-M|\\
    &<\varepsilon.
    \end{aligned}
    $$
    Hence $1/g(x)\to1/M$. By the product rule,
    $$
    \lim_{x\to a}\frac{f(x)}{g(x)}
    =\lim_{x\to a}\left(f(x)\frac1{g(x)}\right)
    =\frac LM.
    $$

---

- **Exercise 3**
  Let $P$ be a polynomial. Prove that
  $$
  \lim_{x\to a}P(x)=P(a).
  $$

  - **Solution 3.1**
    Write
    $$
    P(x)=\sum_{n=0}^{N}a_nx^n,
    \qquad a_n\in\mathbb R.
    $$
    By the Algebra of Limits and the fact that $\lim_{x\to a}x=a$,
    $$
    \begin{aligned}
    \lim_{x\to a}P(x)
    &=\lim_{x\to a}\sum_{n=0}^{N}a_nx^n\\
    &=\sum_{n=0}^{N}a_n\lim_{x\to a}x^n\\
    &=\sum_{n=0}^{N}a_na^n\\
    &=P(a).
    \end{aligned}
    $$

---

- **Exercise 4**
  Compute the following limits.

  1. $\displaystyle\lim_{x\to2}\frac{x^3-8}{x-2}$.
  2. $\displaystyle\lim_{x\to1}\frac{x^3-13x+12}{x^2-1}$.

  - **Solution 4.1**
    Directly applying the quotient rule would produce the indeterminate expression $0/0$. Instead, for $x\ne2$,
    $$
    \frac{x^3-8}{x-2}
    =\frac{(x-2)(x^2+2x+4)}{x-2}
    =x^2+2x+4.
    $$
    Therefore,
    $$
    \lim_{x\to2}\frac{x^3-8}{x-2}
    =\lim_{x\to2}(x^2+2x+4)
    =12.
    $$

  - **Solution 4.2**
    We factor the numerator and denominator as
    $$
    x^3-13x+12=(x-1)(x-3)(x+4)
    $$
    and
    $$
    x^2-1=(x-1)(x+1).
    $$
    Hence, for $x\ne1$,
    $$
    \frac{x^3-13x+12}{x^2-1}
    =\frac{(x-3)(x+4)}{x+1}.
    $$
    Therefore,
    $$
    \begin{aligned}
    \lim_{x\to1}\frac{x^3-13x+12}{x^2-1}
    &=\frac{(1-3)(1+4)}{1+1}\\
    &=-5.
    \end{aligned}
    $$

---

## One-sided and infinite limits

- **Proposition (Limits along sequences)**
  Let $f:A\to\mathbb R$, and let $a$ be a limit point of $A$. If $\lim_{x\to a}f(x)=L$, then for every sequence $(a_n)$ in $A\setminus\{a\}$ with $a_n\to a$, we have $f(a_n)\to L$.

---

- **Exercise 1**
  Prove that $\displaystyle\lim_{x\to0}\sin(1/x)$ does not exist.

  - **Solution 1.1**
    The zeros of $\sin t$ occur at $t=n\pi$, and its maxima occur at $t=(2n+\tfrac12)\pi$, for $n\in\mathbb Z$. Taking reciprocals gives two sequences of nonzero inputs tending to $0$. For $n\geqslant1$, set
    $$
    a_n=\frac1{n\pi},\qquad b_n=\frac1{(2n+\tfrac12)\pi}.
    $$
    If the limit existed, the proposition would give the same limit along both sequences. But
    $$
    \sin(1/a_n)=\sin(n\pi)=0,\qquad
    \sin(1/b_n)=\sin\bigl((2n+\tfrac12)\pi\bigr)=1.
    $$
    The resulting limits are $0$ and $1$, a contradiction.

    ![The sine wave and the increasingly rapid oscillations of sin(1/x) between −1 and 1](./sine-limits.svg)

---

- **Exercise 2**
  Compute $\displaystyle\lim_{x\to0}x\sin(1/x)$.

  - **Solution 2.1**
    For every $x\ne0$, $|\sin(1/x)|\leqslant1$, so
    $$
    -|x|\leqslant x\sin(1/x)\leqslant|x|.
    $$
    The sine factor is bounded and the factor $x$ tends to zero. Hence the product tends to zero.

    ![The oscillations of x sin(1/x) lie between the lines y=x and y=−x](./damped-sine.svg)

---

- **Definition (One-sided limits)**
  The right-hand limit $\lim_{x\to a^+}f(x)=L$ means that for every $\varepsilon>0$ there is a $\delta>0$ such that for every $x$ in the domain,
  $$
  0<x-a<\delta\quad\Longrightarrow\quad |f(x)-L|<\varepsilon.
  $$
  Here $a<x<a+\delta$. For the left-hand limit $\lim_{x\to a^-}f(x)=L$, the corresponding condition is
  $$
  0<a-x<\delta\quad\Longrightarrow\quad |f(x)-L|<\varepsilon,
  $$
  with $a-\delta<x<a$.

  ![Distinct left- and right-hand limits at a, with the value f(a) marked separately](./one-sided-limits.svg)

- **Proposition (Two-sided limits)**
  Suppose the domain approaches $a$ from both sides. Then $\lim_{x\to a}f(x)$ exists if and only if both one-sided limits exist and are equal.

---

- **Exercise 3**
  Let $g:\mathbb R\to\mathbb R$ be given by
  $$
  g(x)=\begin{cases}
  2-x,&x<-1,\\
  x+2,&-1\leqslant x<1,\\
  4,&x=1,\\
  4-x,&x>1.
  \end{cases}
  $$

  (a) Decide whether $\lim_{x\to-1}g(x)$ and $\lim_{x\to1}g(x)$ exist.

  (b) Plot $g$.

  - **Solution 3.1 (Part a)**
    At $-1$ the two branches give
    $$
    \lim_{x\to-1^-}(2-x)=3,\qquad \lim_{x\to-1^+}(x+2)=1.
    $$
    The two-sided limit at $-1$ does not exist. At $1$,
    $$
    \lim_{x\to1^-}(x+2)=3=\lim_{x\to1^+}(4-x).
    $$
    Thus $\lim_{x\to1}g(x)=3$, while $g(1)=4$.

  - **Solution 3.2 (Part b)**
    The filled points mark $g(-1)=1$ and $g(1)=4$. The open circles mark the excluded endpoints $(-1,3)$ and $(1,3)$.

    ![The four branches and endpoint values of g](./piecewise-limit.svg)

---

- **Exercise 4**
  Determine whether $\displaystyle\lim_{x\to3}\frac{|x^2-9|}{x-3}$ exists.

  - **Solution 4.1**
    Recall that $|u|=u$ for $u\geqslant0$ and $|u|=-u$ for $u<0$. Since $x^2-9=(x-3)(x+3)$, its sign is negative between $-3$ and $3$ and positive outside that interval.

    ![The portion of the parabola x squared minus nine below the horizontal axis is reflected to give its absolute value](./absolute-parabola.svg)

    Just to the left of $3$, the quotient is $-(x+3)$. Just to the right, it is $x+3$. Therefore
    $$
    \lim_{x\to3^-}\frac{|x^2-9|}{x-3}=-6,\qquad
    \lim_{x\to3^+}\frac{|x^2-9|}{x-3}=6.
    $$
    The two-sided limit does not exist.

---

- **Definition (Limits at infinity)**
  We write $\lim_{x\to+\infty}f(x)=L$ if for every $\varepsilon>0$ there exists $N>0$ such that $x>N$ implies $|f(x)-L|<\varepsilon$ for all such domain points. For $\lim_{x\to-\infty}f(x)=L$, the corresponding condition is $x<-N$.

  The sketch illustrates $\lim_{x\to-\infty}f(x)=L_1$ and $\lim_{x\to+\infty}f(x)=L_2$.

  ![A curve approaching L₁ on the left and L₂ on the right](./horizontal-limits.svg)

---

- **Exercise 5**
  Prove from the definition that $\displaystyle\lim_{x\to-\infty}\frac{x+1}{x^3+x}=0$.

  - **Solution 5.1**
    Let $\varepsilon>0$. For $x<-1$, both $x+1$ and $x^3+x$ are negative, so
    $$
    \left|\frac{x+1}{x^3+x}\right|
    =\frac{-x-1}{-x^3-x}
    <\frac{-x}{-x^3-x}
    =\frac1{x^2+1}.
    $$
    For $0<\varepsilon\leqslant1$, the condition $1/(x^2+1)<\varepsilon$ is equivalent to $|x|>\sqrt{1/\varepsilon-1}$. On the negative half-line this means $x<-\sqrt{1/\varepsilon-1}$. Choose
    $$
    N=\begin{cases}
    \max\{1,\sqrt{1/\varepsilon-1}\},&0<\varepsilon\leqslant1,\\
    1,&\varepsilon>1.
    \end{cases}
    $$
    In either case, $x<-N$ implies $\left|(x+1)/(x^3+x)\right|<\varepsilon$, as required.

---

- **Definition (Infinite limits)**
  We write $\lim_{x\to a}f(x)=+\infty$ if for every $M>0$ there exists $\delta>0$ such that
  $$
  0<|x-a|<\delta\quad\Longrightarrow\quad f(x)>M
  $$
  for all $x$ in the domain. For $\lim_{x\to a}f(x)=-\infty$, the conclusion is $f(x)<-M$.

  ![Both branches tend to negative infinity at a and to positive infinity at b](./vertical-limits.svg)

---

- **Exercise 6**
  Prove from the definition that $\displaystyle\lim_{x\to-3}\frac{x+6}{(x+3)^2}=+\infty$.

  - **Solution 6.1**
    Let $M>0$. First restrict $|x+3|<1$. Then $-1<x+3<1$, so $2<x+6<4$. Thus for $x\ne-3$,
    $$
    \frac{x+6}{(x+3)^2}>\frac2{(x+3)^2}.
    $$
    The right-hand side exceeds $M$ when $0<|x+3|<\sqrt{2/M}$. Taking
    $$
    \delta=\min\{1,\sqrt{2/M}\}
    $$
    ensures that $0<|x+3|<\delta$ implies $(x+6)/(x+3)^2>M$.

    The comparison $x+6>x+3$ also gives $(x+6)/(x+3)^2>1/(x+3)$. This lower bound is negative for $x<-3$, so it cannot give the required estimate on both sides.

    ![The original quotient tends upward on both sides of −3, whereas its reciprocal comparison changes sign](./infinite-limit-comparison.svg)

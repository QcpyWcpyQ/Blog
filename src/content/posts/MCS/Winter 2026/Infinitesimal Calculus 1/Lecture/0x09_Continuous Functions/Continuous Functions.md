---
title: "Continuous Functions"
published: 2026-11-26
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

- **Definition 1**
  Let $f\colon X\to\mathbb R$ be a function, and let $x_0\in X$. We say that $f$ is continuous at $x_0$ if, for every $\varepsilon>0$, there exists $\delta>0$ such that, for every $x\in X$,
  $$
  |x-x_0|<\delta\implies |f(x)-f(x_0)|<\varepsilon.
  $$

- **Question 1.1**
  Is this definition equivalent to the condition
  $$
  \lim_{x\to x_0}f(x)=f(x_0)?
  $$

  In general, no. Definition 1 requires $x_0$ to belong to the domain and allows $x_0$ to be an isolated point. If $x_0$ is a limit point of $X$, the answer is yes. In that case, the limit condition means that for every $\varepsilon>0$, there exists $\delta>0$ such that, for every $x\in X$,
  $$
  0<|x-x_0|<\delta\implies |f(x)-f(x_0)|<\varepsilon.
  $$
  If $x_0\in X$ is not a limit point of $X$, then $x_0$ is an isolated point of $X$.

---

- **Definition 2**
  Let $f\colon X\to\mathbb R$ be a function, and let $x_0\in X$.

  1. If $x_0$ is an isolated point of $X$, then $f$ is always continuous at $x_0$.
  2. If $x_0$ is a limit point of $X$, then $f$ is continuous at $x_0$ if and only if
     $$
     \lim_{x\to x_0}f(x)=f(x_0).
     $$

- **Example 2.1**
  Let $f,g\colon X\to\mathbb R$. The graphs show where each function is continuous on $X$.

  ![Graphs of f and g on X, with arrows marking the two discontinuities of each function.](./continuity-on-x.svg)

---

- **Theorem 3**
  Let $f\colon X\to\mathbb R$, and suppose $x_0\in X$ is a limit point of $X$. Then $f$ is continuous at $x_0$ if and only if, for every sequence $(a_n)$ in $X$ with $a_n\to x_0$,
  $$
  \lim_{n\to\infty}f(a_n)
  =f(x_0)
  =f\left(\lim_{n\to\infty}a_n\right).
  $$

  - **Proof 3.1**
    Suppose $f$ is continuous at $x_0$, and let $(a_n)$ be a sequence in $X$ converging to $x_0$. Given $\varepsilon>0$, choose $\delta>0$ as in Definition 1. Since $a_n\to x_0$, there exists $N$ such that $|a_n-x_0|<\delta$ for every $n\geqslant N$. For all such $n$, continuity gives $|f(a_n)-f(x_0)|<\varepsilon$. Thus $f(a_n)\to f(x_0)$.

    Conversely, assume that $f(a_n)\to f(x_0)$ for every sequence $(a_n)$ in $X$ converging to $x_0$. If $f$ were discontinuous at $x_0$, there would be some $\varepsilon_0>0$ such that for every $n\geqslant 1$, taking $\delta=1/n$, we could choose $a_n\in X$ with
    $$
    |a_n-x_0|<\frac1n
    \qquad\text{and}\qquad
    |f(a_n)-f(x_0)|\geqslant\varepsilon_0.
    $$
    The first inequality gives $a_n\to x_0$, while the second contradicts $f(a_n)\to f(x_0)$. Hence $f$ is continuous at $x_0$.

---

- **Theorem 4 (Algebra of continuous functions)**
  Let $f,g\colon X\to\mathbb R$, and let $x_0\in X$. Suppose $f$ and $g$ are continuous at $x_0$. Then the following statements hold.

  1. The sum $f+g$ and the product $fg$ are continuous at $x_0$.
  2. If $f(x_0)\ne0$, then $g/f$ is continuous at $x_0$.

  - **Proof 4.1**
    If $x_0$ is isolated in $X$, each of the stated functions is continuous there by Definition 2, with $g/f$ defined at $x_0$ when $f(x_0)\ne0$.

    Now suppose $x_0$ is a limit point of $X$. By continuity, $f(x)\to f(x_0)$ and $g(x)\to g(x_0)$ as $x\to x_0$.

    1. The sum and product laws for limits give
       $$
       \begin{aligned}
       \lim_{x\to x_0}(f+g)(x)&=f(x_0)+g(x_0)=(f+g)(x_0),\\
       \lim_{x\to x_0}(fg)(x)&=f(x_0)g(x_0)=(fg)(x_0).
       \end{aligned}
       $$
       By Definition 2, $f+g$ and $fg$ are continuous at $x_0$.

    2. Suppose $f(x_0)\ne0$. By continuity, there exists $\delta>0$ such that $|f(x)-f(x_0)|<|f(x_0)|/2$ whenever $x\in X$ and $|x-x_0|<\delta$. For such $x$,
       $$
       |f(x)|\geqslant |f(x_0)|-|f(x)-f(x_0)|>\frac{|f(x_0)|}{2}>0.
       $$
       Hence $g/f$ is defined throughout this neighborhood in $X$. The quotient law gives
       $$
       \lim_{x\to x_0}\frac{g(x)}{f(x)}
       =\frac{g(x_0)}{f(x_0)}
       =\left(\frac{g}{f}\right)(x_0),
       $$
       so $g/f$ is continuous at $x_0$.

---

- **Definition 5**
  A function $f\colon X\to\mathbb R$ is continuous on $X$ if it is continuous at every $x_0\in X$.

- **Example 5.1**

  1. For $f(x)=ax$, we have already proved from the definition of a limit that
     $$
     \lim_{x\to x_0}f(x)=ax_0=f(x_0).
     $$
     Thus $f\colon\mathbb R\to\mathbb R$ is continuous on $\mathbb R$.

  2. If $f(x)=c$, then $\lim_{x\to x_0}f(x)=c$, so $f$ is continuous on $\mathbb R$.

     By parts 1 and 2 and the algebra of continuous functions, every polynomial $p\colon\mathbb R\to\mathbb R$ is continuous. If $p$ and $q$ are polynomials, the function $f(x)=p(x)/q(x)$ is continuous on
     $$
     X=\{x\in\mathbb R:q(x)\ne0\}.
     $$

  3. The exponential function $\exp\colon\mathbb R\to\mathbb R_{>0}$, given by
     $$
     f(x)=e^x=\exp(x)=\sum_{n=0}^{\infty}\frac{x^n}{n!},
     $$
     is continuous on $\mathbb R$. Proposition 7 gives the proof.

- **Remark 5.2**
  If $f$ and $g$ are continuous on $X$, then $f+g$, $fg$, and every scalar multiple $cf$ are continuous on $X$. The quotient $f/g$ is continuous on
  $$
  \widetilde X=\{x\in X:g(x)\ne0\}.
  $$
  Taking $f$ and $g$ to be polynomials gives the rational functions in Example 5.1.

- **Lemma 5.3**
  If $g$ is bounded on $(a,b)$ and $x_0\in(a,b)$, then
  $$
  \lim_{x\to x_0}(x-x_0)g(x)=0.
  $$

  - **Proof 5.3.1**
    Choose $M>0$ such that $|g(x)|\leqslant M$ on $(a,b)$. Then
    $$
    0\leqslant |(x-x_0)g(x)|\leqslant M|x-x_0|.
    $$
    The right-hand side tends to zero as $x\to x_0$, so the squeeze theorem gives the result.

---

- **Definition 6 (Composition of functions)**
  Let $X,Y\subseteq\mathbb R$, $f\colon X\to Y$, and $g\colon Y\to\mathbb R$. Their composition is the function $h=g\circ f\colon X\to\mathbb R$ given by $h(x)=g(f(x))$.
  $$
  \begin{array}{ccc}
  X & \xrightarrow{\ f\ } & Y\\
  & {\scriptstyle h}\searrow & \big\downarrow{\scriptstyle g}\\
  && \mathbb R
  \end{array}
  $$

- **Proposition 6.1 (Continuity of a composition)**
  Suppose $f$ is continuous at $x_0\in X$ and $g$ is continuous at $y_0=f(x_0)\in Y$. Then $h=g\circ f$ is continuous at $x_0$.

  - **Proof 6.1.1**
    Let $\varepsilon>0$. By continuity of $g$ at $y_0$, choose $\delta_1>0$ such that, for $y\in Y$,
    $$
    |y-y_0|<\delta_1\implies |g(y)-g(y_0)|<\varepsilon.
    $$
    Now use $\delta_1$ as the tolerance for $f$ at $x_0$. There exists $\delta_2>0$ such that, for $x\in X$,
    $$
    |x-x_0|<\delta_2\implies |f(x)-f(x_0)|<\delta_1.
    $$
    Take $\delta=\delta_2$. Whenever $|x-x_0|<\delta$, the first implication applies to $y=f(x)$ and gives
    $$
    |h(x)-h(x_0)|=|g(f(x))-g(f(x_0))|<\varepsilon.
    $$

---

- **Proposition 7 (Continuity of the exponential function)**
  The function $\exp\colon\mathbb R\to\mathbb R$ is continuous on $\mathbb R$. Recall that
  $$
  \begin{aligned}
  \exp(x)&=\sum_{n=0}^{\infty}\frac{x^n}{n!},&
  \exp(x_1+x_2)&=\exp(x_1)\exp(x_2),\\
  \exp(0)&=1,&
  \exp(1)&=e=\lim_{n\to\infty}\left(1+\frac1n\right)^n.
  \end{aligned}
  $$
  In particular, $\exp(x)\exp(-x)=1$, so $\exp(x)\ne0$ and $\exp(-x)=1/\exp(x)$. Also, $\exp(x)=\exp(x/2)^2>0$, and $\exp(nx)=\exp(x)^n$ for $n\in\mathbb N$.

  - **Proof 7.1**
    Fix $x_0\in\mathbb R$. Every real number is a limit point of $\mathbb R$, so we must show that $\exp(x)\to\exp(x_0)$ as $x\to x_0$. By the addition formula,
    $$
    \exp(x)=\exp(x-x_0)\exp(x_0).
    $$
    Since $\exp(x_0)$ is a positive constant, it suffices to show that $\exp(h)\to1$ as $h\to0$, where $h=x-x_0$.

    To see why this change of variable works, write $x=x_0+h$. In general,
    $$
    \lim_{x\to x_0}f(x)=\ell
    \iff
    \lim_{h\to0}f(x_0+h)=\ell.
    $$
    Indeed, for each $\varepsilon>0$, the same $\delta>0$ works in both directions. For $x=x_0+h$ in the domain of $f$, the conditions $0<|x-x_0|<\delta$ and $0<|h|<\delta$ coincide, as do $|f(x)-\ell|$ and $|f(x_0+h)-\ell|$.

    Separate the constant term of the series and set $k=n-1$. This gives
    $$
    \begin{aligned}
    \exp(h)
    &=1+\sum_{n=1}^{\infty}\frac{h^n}{n!}
      =1+h\sum_{n=1}^{\infty}\frac{h^{n-1}}{n!}\\
    &=1+h\,g(h),\qquad
    g(h)=\sum_{k=0}^{\infty}\frac{h^k}{(k+1)!}.
    \end{aligned}
    $$
    For $|h|<1$, we have $|h|^k\leqslant1$ for every $k\geqslant0$. Hence
    $$
    |g(h)|\leqslant\sum_{k=0}^{\infty}\frac{|h|^k}{(k+1)!}
    \leqslant\sum_{k=0}^{\infty}\frac1{(k+1)!}
    =e-1<e.
    $$
    Thus $g$ is bounded on $(-1,1)$. Lemma 5.3 gives $h\,g(h)\to0$ as $h\to0$. It follows that $\exp(h)\to1$ and therefore $\exp(x)\to\exp(x_0)$.

- **Question 7.2**
  Where are $e^x$, $\sqrt{x}$, $\sqrt[n]{x}$, $\sin x$, and $\cos x$ continuous? On what domain is the following function continuous?
  $$
  F(x)=\frac{1+x+xe^{x^2+3}}{e^{\frac{\sqrt{x}}{x^2+1}}}.
  $$

  - **Solution 7.2.1**
    Proposition 7 proves that $e^x$ is continuous on $\mathbb R$.

    For a positive integer $n$, the $n$th root is continuous on $[0,\infty)$. Indeed, if $x\geqslant y\geqslant0$, put $u=\sqrt[n]{y}$ and $v=\sqrt[n]{x}-u$. Since $(u+v)^n\geqslant u^n+v^n$, we have
    $$
    |\sqrt[n]{x}-\sqrt[n]{y}|^n\leqslant |x-y|.
    $$
    Interchanging $x$ and $y$ covers the other order. Thus $\delta=\varepsilon^n$ works at every point of $[0,\infty)$, including zero. This is the full real domain for even $n$, in particular for $\sqrt{x}$. For odd $n$, the identity $\sqrt[n]{-x}=-\sqrt[n]{x}$ also gives continuity on $(-\infty,0)$, and $|\sqrt[n]{x}|=|x|^{1/n}$ gives continuity at zero from both sides.

    Both $\sin x$ and $\cos x$ are continuous on $\mathbb R$. The difference identities and $|\sin t|\leqslant |t|$ give
    $$
    \begin{aligned}
    |\sin x-\sin y|&=2\left|\cos\frac{x+y}{2}\sin\frac{x-y}{2}\right|\leqslant |x-y|,\\
    |\cos x-\cos y|&=2\left|\sin\frac{x+y}{2}\sin\frac{x-y}{2}\right|\leqslant |x-y|.
    \end{aligned}
    $$

    The domain of $F$ is $[0,\infty)$ because of $\sqrt{x}$. On this domain $x^2+1>0$, so $\sqrt{x}/(x^2+1)$ is continuous. By Proposition 6.1, both exponential expressions in $F$ are continuous. The numerator is therefore continuous, and the denominator is strictly positive. Theorem 4 gives continuity of $F$ on all of $[0,\infty)$.

- **Example 7.3**
  Find the domain of $f$ and determine where it is continuous.
  $$
  f(x)=\frac{\displaystyle\exp\!\left(\frac{x^2+e^{(x^2-3)/(x^2+1)}}{x+3}\right)}{e^x-1}.
  $$

  - **Solution 7.3.1**
    Since $x^2+1>0$ for every real $x$, the inner exponent $(x^2-3)/(x^2+1)$ is continuous on $\mathbb R$. The exponent of the outer exponential is continuous wherever $x+3\ne0$, so the numerator is continuous for $x\ne-3$. The denominator is continuous and vanishes exactly when $x=0$. By Theorem 4 and Proposition 6.1, $f$ is continuous on its entire domain
    $$
    X=\mathbb R\setminus\{-3,0\}.
    $$

- **Application 7.4 (Continuity at the junctions)**
  Consider the piecewise function from [Week 6, Problem 3(b)](/posts/mcs/winter-2026/infinitesimal-calculus-1/homework/week-6/week-6/).
  $$
  f(x)=\begin{cases}
  \sin(3x)/x,&x<0,\\
  x^2+3,&0\leqslant x<2,\\
  x+5,&x\geqslant2.
  \end{cases}
  $$
  Each branch is continuous on its own interval. At a junction, the two one-sided limits must agree with the value assigned there.
  $$
  \begin{array}{c|ccc}
  x_0 & \lim_{x\to x_0^-}f(x) & f(x_0) & \lim_{x\to x_0^+}f(x)\\ \hline
  0 & 3\displaystyle\lim_{u\to0^-}\frac{\sin u}{u}=3 & 3 & 0^2+3=3\\[4pt]
  2 & 2^2+3=7 & 7 & 2+5=7
  \end{array}
  $$
  Thus $f$ is continuous on all of $\mathbb R$. Changing only $f(2)$ to $6$ would leave the limit at $2$ equal to $7$ and break continuity there.

---

- **Question 8 (Continuity of the inverse function)**
  Does every continuous bijection have a continuous inverse? Consider $X=[0,1)\cup[2,3]$ and the function $f\colon X\to[0,2]$ defined by
  $$
  f(x)=
  \begin{cases}
  x,   & x\in[0,1),\\
  x-1, & x\in[2,3].
  \end{cases}
  $$
  Is $f$ bijective? Is $f$ continuous on $X$? Is $f^{-1}$ continuous on $[0,2]$?

  - **Solution 8.1**
    The first branch maps $[0,1)$ bijectively onto $[0,1)$, and the second maps $[2,3]$ bijectively onto $[1,2]$. These ranges are disjoint and cover $[0,2]$, so $f$ is bijective. It is also continuous on $X$. Each branch is linear, and every point of $X$ has a neighborhood in $X$ contained in its own branch.

    Solving for $x$ on each branch gives
    $$
    f^{-1}(y)=
    \begin{cases}
    y,   & y\in[0,1),\\
    y+1, & y\in[1,2].
    \end{cases}
    $$

    ![Graphs of the bijection and its inverse. The inverse has an open endpoint at (1,1) and a filled endpoint at (1,2).](./inverse-continuity.svg)

    As $y$ approaches $1$ from the left, $f^{-1}(y)=y$ approaches $1$, whereas $f^{-1}(1)=2$. Thus $f^{-1}$ is discontinuous at $1$.

---

## Three theorems on continuous functions on a closed interval

- **Theorem 9 (Bolzano's theorem)**
  Let $a<b$, and let $f\colon[a,b]\to\mathbb R$ be continuous. If $f(a)f(b)<0$, then there exists $c\in(a,b)$ such that $f(c)=0$.

  - **Proof 9.1**
    Assume $f(a)<0<f(b)$. If the signs are reversed, apply the same argument to $-f$, which has the same zeros as $f$. Define
    $$
    A=\{z\in[a,b]: f(x)<0\text{ for every }x\in[a,z]\}.
    $$
    Since $a\in A$ and $b$ is an upper bound for $A$, the supremum $c=\sup A$ exists and belongs to $[a,b]$.

    1. **Show that $c>a$.** By continuity at $a$, take $\varepsilon=-f(a)/2>0$ and choose $0<\delta<b-a$ such that
       $$
       x\in[a,a+\delta)\implies f(x)<f(a)+\varepsilon=\frac{f(a)}2<0.
       $$
       Thus $a+\delta/2\in A$, so $c\geqslant a+\delta/2>a$.

    2. **Show that $c<b$.** Continuity at $b$ gives $0<\delta<b-a$ such that $f(x)>f(b)/2>0$ on $(b-\delta,b]$. If $c=b$, then $b-\delta/2<c=\sup A$. There must be some $z\in A$ with $b-\delta/2<z\leqslant b$. Since $b-\delta/2\in[a,z]$, the definition of $A$ gives $f(b-\delta/2)<0$, contradicting positivity there. Hence $c\in(a,b)$.

    3. **Rule out $f(c)<0$.** If $f(c)<0$, continuity gives $0<\delta<\min\{c-a,b-c\}$ such that $f(x)<f(c)/2<0$ whenever $|x-c|<\delta$. Choose $z\in A$ with $c-\delta/2<z\leqslant c$. By definition, $f<0$ on $[a,z]$. The neighborhood of $c$ gives $f<0$ on $[z,c+\delta/2]$ as well. Thus $c+\delta/2\in A$, contradicting the fact that $c$ is an upper bound for $A$.

    4. **Exercise.** Rule out $f(c)>0$ and finish the proof.

       **Solution.** Suppose $f(c)>0$. Take $\varepsilon=f(c)/2$. By continuity at $c$, choose $0<\delta<\min\{c-a,b-c\}$ such that
       $$
       |x-c|<\delta\implies |f(x)-f(c)|<\frac{f(c)}2
       \implies f(x)>\frac{f(c)}2>0.
       $$
       In particular, $f(c-\delta/2)>0$. But $c-\delta/2<c=\sup A$, so $c-\delta/2$ is not an upper bound for $A$. Choose $z\in A$ with
       $$
       c-\frac{\delta}{2}<z\leqslant c.
       $$
       Then $c-\delta/2\in[a,z]$, and the definition of $A$ forces $f(c-\delta/2)<0$. This contradicts the positive value at the same point. Steps 3 and 4 now give $f(c)=0$, and Steps 1 and 2 place this zero in $(a,b)$.

    ![The sign neighborhoods used in the four steps of the supremum proof. In Step 4 the point c − δ/2 lies both in the positive neighborhood of c and in the negative interval ending at z.](./bolzano-proof.svg)

- **Example 9.2**
  The interval hypothesis is essential. The function $f(x)=1/x$ is continuous on $[-1,1]\setminus\{0\}$, and $f(-1)=-1<0<1=f(1)$. Yet $1/x$ is nonzero at every point of its domain.

- **Application 9.3**
  Prove that there exists a positive real number $c$ such that $c^5=0.7$.

  - **Solution 9.3.1**
    Let $f(x)=x^5-0.7$ on $[0,2]$. This polynomial is continuous, and
    $$
    f(0)=-0.7<0,\qquad f(2)=2^5-0.7=31.3>0.
    $$
    By Bolzano's theorem, some $c\in(0,2)$ satisfies $f(c)=0$. Hence $c>0$ and $c^5=0.7$.

  ![Endpoint sign changes for continuous functions on an interval, the reciprocal on a punctured interval, and the positive zero of x to the fifth power minus 0.7.](./bolzano-examples.svg)

- **Corollary 9.4 (Intermediate value theorem)**
  Let $f\colon[a,b]\to\mathbb R$ be continuous. Put $c=f(a)$ and $d=f(b)$. For every $y_0$ between $c$ and $d$, including the endpoints, there is an $x_0\in[a,b]$ such that $f(x_0)=y_0$.

  - **Proof 9.4.1**
    If $y_0=c$ take $x_0=a$, and if $y_0=d$ take $x_0=b$. This also settles the case $c=d$. Suppose now that $d<y_0<c$. The continuous function $g(x)=f(x)-y_0$ satisfies
    $$
    g(a)=c-y_0>0,\qquad g(b)=d-y_0<0.
    $$
    By Bolzano's theorem there exists $x_0\in(a,b)$ with $g(x_0)=0$, so $f(x_0)=y_0$. If $c<y_0<d$, the signs are reversed and the same argument applies.

  ![The intersections of the graph with the level y₀ are exactly the zeros of the translated function f − y₀.](./intermediate-value.svg)

---

- **Proposition 10 (Continuous injections on an interval)**
  If $f\colon[a,b]\to\mathbb R$ is continuous and injective, then $f$ is strictly monotone. More precisely, $f$ is strictly increasing if $f(a)<f(b)$ and strictly decreasing if $f(a)>f(b)$.

  - **Proof 10.1**
    Assume $a<b$. Injectivity rules out $f(a)=f(b)$. Suppose $f(a)>f(b)$, and fix $a\leqslant\alpha<\beta\leqslant b$. To compare $f(\alpha)$ and $f(\beta)$, move the two endpoints continuously to $\alpha$ and $\beta$. For $0\leqslant t\leqslant1$, put
    $$
    \ell_1(t)=(1-t)a+t\alpha,\qquad
    \ell_2(t)=(1-t)b+t\beta.
    $$
    Both points stay in $[a,b]$, and they remain distinct because
    $$
    \ell_2(t)-\ell_1(t)=(1-t)(b-a)+t(\beta-\alpha)>0.
    $$
    Consequently $g(t)=f(\ell_1(t))-f(\ell_2(t))$ is continuous on $[0,1]$ and never zero. Since $g(0)=f(a)-f(b)>0$, Bolzano's theorem forces $g(1)>0$. Thus $f(\alpha)>f(\beta)$.

    If $f(a)<f(b)$, apply the decreasing case to $-f$. We get $-f(\alpha)>-f(\beta)$, hence $f(\alpha)<f(\beta)$.

- **Theorem 10.2 (Continuity of the inverse)**
  Let $f\colon[a,b]\to[c,d]$ be a continuous bijection, where $a<b$ and $c<d$. Then $f^{-1}\colon[c,d]\to[a,b]$ is continuous. The two functions are strictly monotone in the same direction.
  $$
  \begin{array}{c|cc|c}
  f & f(a)&f(b)&f^{-1}\\ \hline
  \text{strictly increasing}&c&d&\text{strictly increasing}\\
  \text{strictly decreasing}&d&c&\text{strictly decreasing}
  \end{array}
  $$

  - **Proof 10.2.1**
    Write $g=f^{-1}$. By Proposition 10, $f$ is strictly monotone. Suppose first that it is increasing. Its least and greatest values are $f(a)$ and $f(b)$, so surjectivity gives $f(a)=c$ and $f(b)=d$. If $y_1<y_2$ and $g(y_1)\geqslant g(y_2)$, applying $f$ gives $y_1\geqslant y_2$, a contradiction. Thus $g$ is strictly increasing.

    Fix $y_0\in[c,d]$ and set $x_0=g(y_0)$. For an interior point $x_0$ and $\varepsilon>0$, we may decrease $\varepsilon$ so that $x_0-\varepsilon$ and $x_0+\varepsilon$ both lie in $[a,b]$. Set
    $$
    y_1=f(x_0-\varepsilon)<y_0<f(x_0+\varepsilon)=y_2,\qquad
    \delta=\tfrac12\min\{y_0-y_1,y_2-y_0\}.
    $$
    For $y\in[c,d]$, the condition $|y-y_0|<\delta$ gives $y_1<y<y_2$. Applying $g$ gives
    $$
    x_0-\varepsilon<g(y)<x_0+\varepsilon,
    \qquad |g(y)-g(y_0)|<\varepsilon.
    $$

    ![The levels f(x₀ − ε) and f(x₀ + ε) bound a band around y₀. Its inverse image lies between x₀ − ε and x₀ + ε.](./inverse-band.svg)

    At $y_0=c$, take $0<\eta<\min\{\varepsilon,b-a\}$ and $\delta=f(a+\eta)-c>0$. Then $c\leqslant y<c+\delta$ implies $a\leqslant g(y)<a+\eta$. At $y_0=d$, take $\delta=d-f(b-\eta)>0$. Now $d-\delta<y\leqslant d$ implies $b-\eta<g(y)\leqslant b$. These are the required one-sided estimates.

    If $f$ is decreasing, then $f(a)=d$ and $f(b)=c$. The increasing bijection $h=-f$ maps $[a,b]$ onto $[-d,-c]$. Its inverse is continuous and increasing by the first case. Hence $g(y)=h^{-1}(-y)$ is continuous and decreasing.

- **Remark 10.3**
  In Question 8, the domain $[0,1)\cup[2,3]$ has a gap. The two moving points in Proof 10.1 could pass through that gap, where $f$ is undefined. The interval hypothesis is what lets us apply Bolzano's theorem throughout the motion.

---

- **Theorem 11 (Boundedness on a closed interval)**
  If $f\colon[a,b]\to\mathbb R$ is continuous, then there is an $M>0$ such that $|f(x)|\leqslant M$ for every $x\in[a,b]$.

  - **Proof 11.1**
    Consider the right endpoints up to which we already have a bound.
    $$
    A=\{\beta\in[a,b]\mid f\text{ is bounded on }[a,\beta]\}.
    $$
    Since $a\in A$ and $b$ is an upper bound, $c=\sup A$ exists and $a\leqslant c\leqslant b$. Our goal is to prove $b\in A$.

    1. **Show that $c=b$.** Suppose $c<b$. By continuity at $c$ with tolerance $1$, choose $0<\delta<b-c$ such that for $x\in[a,b]$,
       $$
       |x-c|<\delta\implies |f(x)-f(c)|<1
       \implies |f(x)|<|f(c)|+1.
       $$
       Since $c-\delta<c=\sup A$, choose $\beta\in A$ with $c-\delta<\beta\leqslant c$. There is a bound $M_\beta$ on $[a,\beta]$. On $[\beta,c+\delta/2]$ the local estimate applies. Thus $\max\{M_\beta,|f(c)|+1\}$ bounds $|f|$ on $[a,c+\delta/2]$. This puts $c+\delta/2$ in $A$, contradicting the definition of $c$.

    2. **Show that $b\in A$.** Knowing $\sup A=b$ still leaves the endpoint to check. By continuity at $b$, choose $\delta>0$ with $|f(x)|<|f(b)|+1$ on $(b-\delta,b]\cap[a,b]$. Choose $\beta\in A$ with $b-\delta<\beta\leqslant b$. Combining the bound on $[a,\beta]$ with the local bound on $[\beta,b]$ proves $b\in A$.

    ![Two overlapping intervals first extend boundedness past a proposed supremum c, then cover the endpoint b.](./bounded-intervals.svg)

---

- **Theorem 12 (Extreme value theorem)**
  Let $f\colon[a,b]\to\mathbb R$ be continuous. There are points $x_1,x_2\in[a,b]$ such that
  $$
  f(x_2)\leqslant f(x)\leqslant f(x_1)\qquad\text{for every }x\in[a,b].
  $$
  Thus $f$ attains both its maximum and its minimum.

  - **Proof 12.1**
    The image $E=f([a,b])$ is nonempty and bounded by Theorem 11. Let $S=\sup E$ and $I=\inf E$. Suppose $f(x)<S$ for every $x\in[a,b]$. Then
    $$
    g(x)=\frac1{S-f(x)}
    $$
    is continuous on $[a,b]$ and hence bounded by Theorem 11. But for each positive integer $N$, the definition of $S$ gives an $x_N\in[a,b]$ with
    $$
    S-\frac1N<f(x_N)<S.
    $$
    It follows that $0<S-f(x_N)<1/N$ and $g(x_N)>N$, contradicting boundedness. Thus $f(x_1)=S$ for some $x_1$. Applying this argument to $-f$ gives $-f(x_2)=\sup(-E)=-I$, so $f(x_2)=I$.

- **Corollary 12.2**
  The image of $[a,b]$ under a continuous real-valued function is the closed interval $[I,S]$. Indeed, Theorem 12 supplies points attaining the endpoints, and Corollary 9.4 applied between those points supplies every intermediate value.

- **Example 12.3 (Why the hypotheses matter)**
  1. On $(0,1)$ the continuous function $f(x)=1/x$ is unbounded as $x\to0^+$. Even the bounded function $f(x)=x$ on $(0,1)$ attains neither its infimum nor its supremum.
  2. On $[-1,1]$, set $f(0)=0$ and $f(x)=1/x$ for $x\ne0$. This function is defined on the entire closed interval but is discontinuous at $0$. It is unbounded in both directions.

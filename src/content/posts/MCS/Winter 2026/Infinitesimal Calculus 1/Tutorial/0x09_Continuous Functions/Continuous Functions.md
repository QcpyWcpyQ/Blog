---
title: "Continuous Functions"
published: 2026-11-30
description: "The squeeze theorem, trigonometric limits, continuity and extensions, and applications of the intermediate value theorem"
tags: [MCS]
category: MCS
draft: false
image: ""
---

## The squeeze theorem and trigonometric limits

- **Proposition (Squeeze theorem)**
  Let $f,g,h:A\to\mathbb R$ and let $a$ be a limit point of $A$. Suppose there is some $\delta_0>0$ such that for every $x\in A$ with $0<|x-a|<\delta_0$,
  $$
  g(x)\leqslant f(x)\leqslant h(x).
  $$
  If $\lim_{x\to a}g(x)=\lim_{x\to a}h(x)=L$, then $\lim_{x\to a}f(x)$ exists and equals $L$.

---

- **Exercise 1**
  (a) Let $x\in(0,\pi/2)$. Prove that $x<\tan x$.

  (b) Prove that $\displaystyle\lim_{x\to0^+}\frac{\sin x}{x}=1$.

  (c) Conclude that $\displaystyle\lim_{x\to0}\frac{\sin x}{x}=1$.

  - **Solution 1.1 (Part a)**
    Measure $x$ in radians. On the unit circle with centre $O$, let $A=(1,0)$ and $P=(\cos x,\sin x)$. Extend the ray $OP$ to meet the tangent at $A$ at $T=(1,\tan x)$.

    ![The inscribed triangle OAP, sector OAP, and tangent triangle OAT on the unit circle](./unit-circle-areas.svg)

    The sector $OAP$ has area $x/2$. It lies inside triangle $OAT$, which has base $1$ and height $\tan x$. In coordinates $(z,y)$, the triangle satisfies $0\leqslant z\leqslant1$ and $0\leqslant y\leqslant z\tan x$. The sector additionally satisfies $z^2+y^2\leqslant1$. The region between the arc and the tangent has positive area, so
    $$
    \frac x2<\frac{\tan x}{2}.
    $$
    Hence $x<\tan x$.

  - **Solution 1.2 (Part b)**
    Triangle $OAP$ lies inside the sector and has area $\sin x/2$. Comparing all three areas gives $0<\sin x<x<\tan x$. Taking reciprocals reverses these inequalities:
    $$
    \frac1{\sin x}>\frac1x>\frac{\cos x}{\sin x}.
    $$
    Multiply by $\sin x>0$ to obtain $\cos x<\sin x/x<1$. Both bounds tend to $1$ as $x\to0^+$, so the squeeze theorem gives the right-hand limit $1$.

  - **Solution 1.3 (Part c)**
    For $x\ne0$, $\sin(-x)/(-x)=\sin x/x$, so the quotient is even. Setting $z=-x$ in the left-hand limit gives
    $$
    \lim_{x\to0^-}\frac{\sin x}{x}
    =\lim_{z\to0^+}\frac{\sin z}{z}=1.
    $$
    Both one-sided limits equal $1$, hence the two-sided limit is $1$.

---

- **Proposition (Limit of a composition)**
  Suppose $\lim_{u\to a}f(u)=L$ and $\lim_{x\to b}g(x)=a$. If $g(x)$ belongs to the domain of $f$ and $g(x)\ne a$ for all $x$ sufficiently close to $b$ with $x\ne b$, then
  $$
  \lim_{x\to b}f(g(x))=L.
  $$
  In particular, if $g(x)\to0$ as $x\to a$, then on the domain where $g(x)\ne0$,
  $$
  \lim_{x\to a}\frac{\sin(g(x))}{g(x)}=1,
  $$
  provided $a$ is a limit point of that domain.

---

- **Exercise 2**
  Compute the following limits.

  (a) $\displaystyle\lim_{x\to0}\frac{\sin(3x)}x$.

  (b) $\displaystyle\lim_{x\to0}\frac{1-\cos x}{x}$.

  (c) $\displaystyle\lim_{x\to5}\frac{\sin(x^2-25)}{\sin(20-4x)}$.

  - **Solution 2.1 (Part a)**
    Since $3x\to0$,
    $$
    \lim_{x\to0}\frac{\sin(3x)}x
    =3\lim_{x\to0}\frac{\sin(3x)}{3x}=3.
    $$

  - **Solution 2.2 (Part b)**
    Multiplying by the conjugate and using $1-\cos^2x=\sin^2x$ gives
    $$
    \frac{1-\cos x}{x}
    =\frac{\sin^2x}{x(1+\cos x)}
    =\frac{\sin x}{x}\cdot\frac{\sin x}{1+\cos x}.
    $$
    The first factor tends to $1$ and the second tends to $0/2=0$. The limit is $0$.

  - **Solution 2.3 (Part c)**
    Both $x^2-25$ and $20-4x$ tend to zero as $x\to5$. For $x$ sufficiently close to $5$ with $x\ne5$, write
    $$
    \frac{\sin(x^2-25)}{\sin(20-4x)}
    =\frac{\sin(x^2-25)}{x^2-25}
    \cdot\frac{(x-5)(x+5)}{-4(x-5)}
    \cdot\frac{20-4x}{\sin(20-4x)}.
    $$
    The outer factors tend to $1$. The middle factor tends to $-(5+5)/4=-5/2$, the required limit.

## Continuity at a point

- **Definition (Continuity)**
  Let $f:A\to\mathbb R$ and $a\in A$. We say that $f$ is **continuous at $a$** if for every $\varepsilon>0$ there exists $\delta>0$ such that, for every $x\in A$,
  $$
  |x-a|<\delta\implies |f(x)-f(a)|<\varepsilon.
  $$
  If $a$ is an isolated point of $A$, take $\delta$ small enough that the only point of $A$ within distance $\delta$ of $a$ is $a$ itself. Otherwise $a$ is a limit point of $A$, and continuity at $a$ is equivalent to
  $$
  \lim_{\substack{x\to a\\x\in A}}f(x)=f(a).
  $$

  Polynomials, sine, cosine, and exponential functions $x\mapsto r^x$ with $r>0$ are continuous on $\mathbb R$.

- **Remark (When the inner function reaches its limit)**
  Recall the composition rule above. Suppose $g(x)\to a$ as $x\to b$, $f(u)\to L$ as $u\to a$, and $f(g(x))$ is defined on a punctured neighbourhood of $b$ in the domain of $g$. If $g(x)\ne a$ throughout some such neighbourhood, the punctured limit of $f$ gives $f(g(x))\to L$.

  If $g(x)$ can equal $a$ arbitrarily close to $b$, continuity of $f$ at $a$ is sufficient. Indeed, $f(a)=L$, so those inputs also give the required value. In particular, if $g$ is continuous at $b$ and $f$ is continuous at $g(b)$, then $f\circ g$ is continuous at $b$.

---

- **Exercise 3**
  For each function, find its domain and its points of continuity. At each exceptional point, decide whether assigning a value there can make the function continuous.

  (a) $f(x)=x^2$ for $x>2$ and $f(x)=x$ for $x\leqslant2$.

  (b) $f(x)=|x|$.

  (c) $f(x)=|x|/x$ for $x\ne0$ and $f(0)=0$.

  (d) $\displaystyle f(x)=\frac{3x+6}{x^2-4}$.

  (e) $f(x)=\lceil x\rceil$.

  (f) $f(x)=x$ for $x\in\mathbb Q$ and $f(x)=-x$ for $x\in\mathbb R\setminus\mathbb Q$.

  - **Solution 3.1 (Part a)**
    The domain is $\mathbb R$. Each branch is polynomial, so it suffices to check $x=2$. There,
    $$
    \lim_{x\to2^-}f(x)=2=f(2),\qquad \lim_{x\to2^+}f(x)=4.
    $$
    The unequal one-sided limits give a jump. The set of continuity points is $\mathbb R\setminus\{2\}$, and changing $f(2)$ cannot remove the jump.

    ![The linear branch includes (2, 2). The quadratic branch begins with an open circle at (2, 4).](./piecewise-continuity.svg)

  - **Solution 3.2 (Part b)**
    The domain is $\mathbb R$. On the negative half-line $|x|=-x$, and on the positive half-line $|x|=x$. Both branches are continuous, and they meet at the origin.
    $$
    \lim_{x\to0^-}(-x)=0=|0|=\lim_{x\to0^+}x.
    $$
    Thus $f$ is continuous on all of $\mathbb R$.

    ![The two linear branches of the absolute value function meet at the origin.](./absolute-value.svg)

  - **Solution 3.3 (Part c)**
    The domain is $\mathbb R$. For $x<0$ the quotient equals $-1$, and for $x>0$ it equals $1$. A constant function is continuous, so every nonzero point is a point of continuity. At the origin,
    $$
    \lim_{x\to0^-}f(x)=-1,\qquad f(0)=0,\qquad \lim_{x\to0^+}f(x)=1.
    $$
    No choice of $f(0)$ can make these one-sided limits agree.

    ![The sign function has open circles at heights minus one and one above x = 0, and a filled point at the origin.](./sign-function.svg)

  - **Solution 3.4 (Part d)**
    The denominator vanishes at $-2$ and $2$. On its domain $\mathbb R\setminus\{-2,2\}$, the function is a quotient of polynomials with nonzero denominator, so it is continuous. For $x$ in that domain,
    $$
    f(x)=\frac{3(x+2)}{(x-2)(x+2)}=\frac{3}{x-2}.
    $$
    At $-2$ the limit is $3/(-2-2)=-3/4$. Filling the hole with this value gives the continuous extension $\widetilde f(x)=3/(x-2)$ on $\mathbb R\setminus\{2\}$.

    At $2$ the numerator stays positive in the simplified expression, while the denominator approaches zero from opposite sides.
    $$
    \lim_{x\to2^-}f(x)=-\infty,\qquad \lim_{x\to2^+}f(x)=+\infty.
    $$
    There is no real value that extends $f$ continuously to $2$.

    ![The graph has a removable hole at (−2, −3/4) on its left branch and a vertical asymptote at x = 2.](./removable-hole.svg)

  - **Solution 3.5 (Part e)**
    The ceiling $\lceil x\rceil=\min\{z\in\mathbb Z:z\geqslant x\}$ is defined on all of $\mathbb R$. For $a\notin\mathbb Z$, let $k=\lfloor a\rfloor$. Then $k<a<k+1$. Taking $\delta=\min\{a-k,k+1-a\}>0$ ensures that
    $$
    |x-a|<\delta\implies k<x<k+1\implies\lceil x\rceil=k+1=\lceil a\rceil.
    $$
    The ceiling is therefore continuous at every noninteger.

    At an integer $k$, the value on $(k-1,k]$ is $k$, while on $(k,k+1]$ it is $k+1$. Thus
    $$
    \lim_{x\to k^-}\lceil x\rceil=k,\qquad \lim_{x\to k^+}\lceil x\rceil=k+1.
    $$
    Each integer is a jump that no redefinition at that point can remove.

    ![Each step of the ceiling function is open on the left and closed on the right.](./ceiling-function.svg)

  - **Solution 3.6 (Part f)**
    The domain is $\mathbb R$. At $0$, both branches give $|f(x)-f(0)|=|x|$. For any $\varepsilon>0$, choosing $\delta=\varepsilon$ proves continuity at $0$.

    To see directly why continuity fails at a nonzero rational $a$, fix $\varepsilon=|a|/2$. Given any $\delta>0$, choose an irrational $b$ with $|b-a|<\min\{\delta,|a|/2\}$. Such a $b$ exists by density. Then $a$ and $b$ have the same sign, so $-b$ and $a$ lie on opposite sides of zero. Consequently,
    $$
    |f(b)-f(a)|=|-b-a|=|b|+|a|>\varepsilon.
    $$

    ![For positive a and a nearby irrational b, the distance from −b to a is the sum of their distances to zero.](./opposite-signs.svg)

    The sequential criterion also handles irrational $a$ and shows why redefinition cannot help. For any $a\ne0$, density gives rational numbers $r_n$ and irrational numbers $s_n$, all different from $a$, with $r_n\to a$ and $s_n\to a$. Then
    $$
    f(r_n)=r_n\to a,\qquad f(s_n)=-s_n\to-a.
    $$
    Since $a\ne-a$, the punctured limit fails to exist. Thus $0$ is the only point of continuity.

## Bolzano's theorem and the intermediate value theorem

- **Theorem (Bolzano's theorem)**
  If $f:[a,b]\to\mathbb R$ is continuous and $f(a)f(b)<0$, then there exists $c\in(a,b)$ such that $f(c)=0$.

- **Theorem (Intermediate value theorem)**
  Let $f:[a,b]\to\mathbb R$ be continuous. For every $y_0$ satisfying
  $$
  \min\{f(a),f(b)\}\leqslant y_0\leqslant\max\{f(a),f(b)\},
  $$
  there is some $c\in[a,b]$ with $f(c)=y_0$. If $y_0$ lies strictly between the endpoint values, then $c\in(a,b)$.

---

- **Exercise 4**
  Prove that each equation has at least one real solution.

  (a) $x^3=20+\sqrt{x}$.

  (b) $e^x=-2-x$.

  - **Solution 4.1 (Part a)**
    Let $f(x)=x^3-\sqrt{x}-20$. It is continuous on $[0,\infty)$ as a sum of continuous functions. At $1$ and $4$,
    $$
    f(1)=1-1-20=-20<0,\qquad f(4)=64-2-20=42>0.
    $$
    Bolzano's theorem gives $c\in(1,4)$ with $f(c)=0$, so $c^3=20+\sqrt{c}$.

  - **Solution 4.2 (Part b)**
    Let $f(x)=e^x+x+2$, which is continuous on $\mathbb R$. Since
    $$
    f(-3)=e^{-3}-1<0,\qquad f(0)=1+0+2=3>0,
    $$
    Bolzano's theorem gives $c\in(-3,0)$ with $e^c+c+2=0$.

---

- **Exercise 5**
  Prove that every real polynomial of odd degree has at least one real root.

  - **Solution 5.1**
    Write $P(x)=ax^n+\sum_{k=0}^{n-1}a_kx^k$, where $n$ is odd and $a\ne0$. We may assume $a>0$, since $P$ and $-P$ have the same roots. For $x\ne0$, factor out the highest power.
    $$
    P(x)=x^n\left(a+\sum_{k=0}^{n-1}a_kx^{k-n}\right).
    $$
    Every exponent $k-n$ in the sum is negative. Thus the factor in parentheses tends to $a>0$ as $x\to+\infty$ and as $x\to-\infty$. Since $n$ is odd,
    $$
    \lim_{x\to-\infty}P(x)=-\infty,\qquad \lim_{x\to+\infty}P(x)=+\infty.
    $$

    To obtain finite endpoints, take $M=1$ in the definitions of these limits. There exist $N,\widetilde N>0$ such that $P(x)>1$ whenever $x>N$, and $P(x)<-1$ whenever $x<-\widetilde N$. In particular,
    $$
    P(-\widetilde N-1)<0<P(N+1).
    $$
    The polynomial is continuous on $[-\widetilde N-1,N+1]$. Bolzano's theorem therefore gives a real root in $(-\widetilde N-1,N+1)$.

---

- **Exercise 6**
  Let $f:[a,b]\to\mathbb R$ be continuous and injective, with $f(a)>f(b)$. Prove that $f$ is strictly decreasing.

  - **Solution 6.1**
    First fix $t\in(a,b)$. Injectivity rules out $f(t)=f(a)$ and $f(t)=f(b)$. If $f(t)<f(b)$, then $f(b)$ lies strictly between $f(t)$ and $f(a)$. The intermediate value theorem on $[a,t]$ gives $c\in(a,t)$ with $f(c)=f(b)$, contradicting $c\ne b$ and injectivity. If $f(t)>f(a)$, applying the same theorem on $[t,b]$ gives $c\in(t,b)$ with $f(c)=f(a)$, again contradicting injectivity. We have proved that
    $$
    f(b)<f(t)<f(a)\qquad\text{for every }t\in(a,b).
    $$

    ![If f(t) lies below f(b), the graph from a to t must already cross the level f(b) at a point c distinct from b.](./injectivity-endpoints.svg)

    Now take any $a\leqslant x_1<x_2\leqslant b$. The endpoint inequalities settle the cases $x_1=a$ or $x_2=b$. For interior points, injectivity gives $f(x_1)\ne f(x_2)$. Suppose $f(x_1)<f(x_2)$. Then
    $$
    f(x_1)<f(x_2)<f(a).
    $$
    On $[a,x_1]$, the intermediate value theorem gives a point $c\in(a,x_1)$ with $f(c)=f(x_2)$. But $c<x_1<x_2$, so these equal values occur at distinct inputs. This contradicts injectivity. Hence $f(x_1)>f(x_2)$ for every $x_1<x_2$, proving strict decrease.

    ![Under the assumption f(x₁) < f(x₂), the level f(x₂) is reached first at c left of x₁ and again at x₂.](./injectivity-decrease.svg)

---
title: "Week 10"
published: 2026-12-21
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

- **Problem 1 (Hyperbolic functions)**
  Let
  $$
  \sinh x=\frac{e^x-e^{-x}}2,\qquad \cosh x=\frac{e^x+e^{-x}}2.
  $$
  Compute their derivatives, prove $\cosh^2x-\sinh^2x=1$, and choose a bijective branch of $\cosh$. Find the two inverse functions and determine where they are differentiable.

  - **Solution 1.1**
    Since $(e^{-x})'=-e^{-x}$, differentiation gives $(\sinh x)'=\cosh x$ and $(\cosh x)'=\sinh x$. Also
    $$
    (\cosh x+\sinh x)(\cosh x-\sinh x)=e^xe^{-x}=1.
    $$

  - **Solution 1.2**
    On $(0,\infty)$ we have $\sinh x>0$. Together with $\cosh0=1$, continuity and the limit at infinity, this gives a bijection $\cosh\colon[0,\infty)\to[1,\infty)$. Since $\cosh x>0$ everywhere and $\sinh x\to\pm\infty$ as $x\to\pm\infty$, $\sinh$ is a bijection on $\mathbb R$.

  - **Solution 1.3**
    Set $s=e^x>0$. Solving $s^2-2ys-1=0$ for $\sinh x=y$ gives the positive root. Solving $s^2-2ys+1=0$ for $\cosh x=y$ requires $s\ge1$ on our branch. Hence
    $$
    \begin{aligned}
    \operatorname{arsinh}y&=\ln(y+\sqrt{y^2+1})&& (y\in\mathbb R),\\
    \operatorname{arcosh}y&=\ln(y+\sqrt{y^2-1})&& (y\ge1).
    \end{aligned}
    $$
    By the inverse function theorem and part (a),
    $$
    (\operatorname{arsinh})'(y)=\frac1{\sqrt{1+y^2}},\qquad
    (\operatorname{arcosh})'(y)=\frac1{\sqrt{y^2-1}}\quad(y>1).
    $$
    The first derivative formula holds for every real $y$. At $y=1$, the right difference quotient for the second inverse is $x/(\cosh x-1)$ as $x\downarrow0$. It tends to $+\infty$ since $\cosh'(0)=0$.

---

- **Problem 2 (An inverse without an explicit formula)**
  Prove that $f(x)=2x+\cos x$ is strictly increasing onto $\mathbb R$ and compute the derivative of its inverse at $y_0$.

  - **Solution 2.1**
    Since $f'(x)=2-\sin x\ge1$, the mean value theorem gives $f(b)-f(a)\ge b-a>0$ whenever $a<b$.

  - **Solution 2.2**
    The bounds $2x-1\le f(x)\le2x+1$ give limits $-\infty$ and $+\infty$ at the two ends of the line. Continuity gives every intermediate value.

  - **Solution 2.3**
    At the unique $x_0=f^{-1}(y_0)$ we have $f'(x_0)\ne0$. The inverse function theorem therefore gives, for every $y_0\in\mathbb R$,
    $$
    (f^{-1})'(y_0)=\frac1{f'(x_0)}=\frac1{2-\sin(f^{-1}(y_0))}.
    $$

---

- **Problem 3 (Sign changes and asymptotes)**
  Find intervals of increase and decrease, local extrema and asymptotes.

  (a) $x^4-26x^2+48x$.

  (b) $x^4+2x^2$.

  (c) $\displaystyle\frac{x^2}{x^2-1}$.

  (d) $\displaystyle\frac{x^2+2x}{x-1}$.

  (e) $|x+3|(x-5)$.

  - **Solution 3.1**
    Factor $f'(x)=4(x+4)(x-1)(x-3)$. The function decreases on $(-\infty,-4)$ and $(1,3)$ and increases on $(-4,1)$ and $(3,\infty)$. The local minima are $f(-4)=-352$ and $f(3)=-9$. The local maximum is $f(1)=23$. There are no asymptotes.

  - **Solution 3.2**
    Since $f'(x)=4x(x^2+1)$, $f$ decreases on $(-\infty,0)$ and increases on $(0,\infty)$. Its only extremum is the minimum $f(0)=0$. There are no asymptotes.

  - **Solution 3.3**
    We have
    $$
    f(x)=1+\frac1{x^2-1},\qquad f'(x)=\frac{-2x}{(x^2-1)^2}.
    $$
    It increases on $(-\infty,-1)$ and $(-1,0)$ and decreases on $(0,1)$ and $(1,\infty)$. The only extremum is a local maximum $f(0)=0$. The asymptotes are $x=\pm1$ and $y=1$.

  - **Solution 3.4**
    Long division gives
    $$
    f(x)=x+3+\frac3{x-1},\qquad f'(x)=1-\frac3{(x-1)^2}.
    $$
    Set $a=1-\sqrt3$, $b=1+\sqrt3$. The function increases on $(-\infty,a)$ and $(b,\infty)$ and decreases on $(a,1)$ and $(1,b)$. Its local maximum is $f(a)=4-2\sqrt3$ and its local minimum is $f(b)=4+2\sqrt3$. The asymptotes are $x=1$ and $y=x+3$.

  - **Solution 3.5**
    Splitting at the corner gives
    $$
    f(x)=\begin{cases}
    -x^2+2x+15&x<-3,\\
    x^2-2x-15&x\ge-3.
    \end{cases}
    $$
    The left derivative at $-3$ is $8$ and the right derivative is $-8$. The function increases on $(-\infty,-3)$ and $(1,\infty)$ and decreases on $(-3,1)$. There is a local maximum $f(-3)=0$ and a local minimum $f(1)=-16$. Neither quadratic tail has a linear asymptote.

---

- **Problem 4 (Closed intervals)**
  Find monotonicity intervals and all local and global extrema. Count endpoints using one-sided neighborhoods.

  (a) $x^3-3x$ on $[4,6]$.

  (b) $\arctan(x^2)$ on $[-1,1]$, with principal values in $(-\pi/2,\pi/2)$.

  (c) $e^{x^2-4x+2}$ on $[0,5]$.

  (d) $e^{\sin x}$ on $[0,2\pi]$.

  - **Solution 4.1**
    Since $3(x^2-1)>0$ throughout, the function increases from its minimum $52$ at $4$ to its maximum $198$ at $6$. Both are global.

  - **Solution 4.2**
    The derivative $2x/(1+x^4)$ gives decrease on $[-1,0]$ and increase on $[0,1]$. The minimum $0$ at $0$ and both maxima $\pi/4$ at $\pm1$ are global.

  - **Solution 4.3**
    The exponent $(x-2)^2-2$ decreases on $[0,2]$ and increases on $[2,5]$. Exponentiation preserves these inequalities. The global minimum is $e^{-2}$ at $2$. The endpoint maxima are $e^2$ at $0$ and $e^7$ at $5$, the latter global.

  - **Solution 4.4**
    The sign of $e^{\sin x}\cos x$ gives increase on $[0,\pi/2]$ and $[3\pi/2,2\pi]$, and decrease on $[\pi/2,3\pi/2]$. The global maximum is $e$ at $\pi/2$ and the global minimum is $e^{-1}$ at $3\pi/2$. The value $1$ is a local minimum at $0$ and a local maximum at $2\pi$.

---

- **Problem 5 (Which branch contains zero?)**
  Decide whether each function has a local minimum at zero.
  $$
  f(x)=\begin{cases}x^2&x\le0,\\x+1&x>0,\end{cases}
  \qquad
  g(x)=\begin{cases}x^2&x<0,\\x+1&x\ge0.\end{cases}
  $$

  - **Solution 5.1**
    We have $f(0)=0$ and $f(x)>0$ for every $x\ne0$. Thus $0$ is a strict global minimizer.

  - **Solution 5.2**
    Here $g(0)=1$. For $0<h<1$, $g(-h)=h^2<1<1+h=g(h)$. Both inequalities occur arbitrarily close to zero, ruling out either kind of local extremum.

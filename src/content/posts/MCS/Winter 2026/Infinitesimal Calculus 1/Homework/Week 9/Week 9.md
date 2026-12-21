---
title: "Week 9"
published: 2026-12-21
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

Throughout, $\log=\ln$. For extrema on a closed interval we use one-sided neighborhoods at its endpoints. An endpoint listed as a local extremum is understood in this sense.

- **Problem 1 (Inverse trigonometric functions)**
  Choose intervals making each function a bijection and compute the derivative of its inverse.

  (a) $\cos x$.

  (b) $\csc x$.

  (c) $\cot x$.

  - **Solution 1.1**
    Cosine decreases from $1$ to $-1$ on $[0,\pi]$. For $-1<y<1$ put $x=\arccos y$. Since $\sin x>0$,
    $$
    (\arccos)'(y)=-\frac1{\sin x}=-\frac1{\sqrt{1-y^2}}.
    $$
    There is no finite derivative at either endpoint.

  - **Solution 1.2**
    On $(0,\pi/2]$, cosecant decreases from $+\infty$ to $1$. Its inverse on $[1,\infty)$ is $g(y)=\arcsin(1/y)$. For $y>1$,
    $$
    g'(y)=\frac{-1/y^2}{\sqrt{1-1/y^2}}=-\frac1{y\sqrt{y^2-1}}.
    $$
    The right derivative at $1$ is not finite.

  - **Solution 1.3**
    Use $\cot x=\cos x/\sin x$ on $(0,\pi)$. It decreases from $+\infty$ to $-\infty$. Thus $g(y)=\pi/2-\arctan y$ and $g'(y)=-1/(1+y^2)$ on $\mathbb R$.

---

- **Problem 2 (Monotonicity and asymptotes)**
  Determine the intervals of increase and decrease, local extrema and asymptotes.

  (a) $x^4-2x^2$.

  (b) $x^3-9x^2+27x$.

  (c) $\displaystyle\frac{x^2-2}{x^3}$.

  (d) $\displaystyle\frac{x^3-x^2-3x+2}{x^2-4}$.

  (e) $x^{2/3}$.

  - **Solution 2.1**
    The derivative $4x(x-1)(x+1)$ is negative on $(-\infty,-1)$ and $(0,1)$, positive on $(-1,0)$ and $(1,\infty)$. The minima are $f(\pm1)=-1$ and the local maximum is $f(0)=0$. There are no asymptotes.

  - **Solution 2.2**
    Write $f(x)=(x-3)^3+27$. It increases strictly on $\mathbb R$ even though $f'(3)=0$. The derivative $3(x-3)^2$ keeps the same sign on both sides. There are no local extrema or asymptotes.

  - **Solution 2.3**
    For $x\ne0$,
    $$
    f(x)=\frac1x-\frac2{x^3},\qquad f'(x)=\frac{6-x^2}{x^4}.
    $$
    The function decreases on $(-\infty,-\sqrt6)$ and $(\sqrt6,\infty)$ and increases on $(-\sqrt6,0)$ and $(0,\sqrt6)$. The local minimum is $-2/(3\sqrt6)$ at $-\sqrt6$ and the local maximum is $2/(3\sqrt6)$ at $\sqrt6$. The asymptotes are $x=0$ and $y=0$.

  - **Solution 2.4**
    Cancelling $x-2$ preserves the exclusions $x\ne\pm2$ and gives
    $$
    f(x)=\frac{(x-2)(x^2+x-1)}{(x-2)(x+2)}
    =x-1+\frac1{x+2},\qquad f'(x)=1-\frac1{(x+2)^2}.
    $$
    It increases on $(-\infty,-3)$, $(-1,2)$ and $(2,\infty)$ and decreases on $(-3,-2)$ and $(-2,-1)$. The local maximum is $f(-3)=-5$ and the local minimum is $f(-1)=-1$. The asymptotes are $x=-2$ and $y=x-1$. At $x=2$ the limit is $5/4$, giving a removable discontinuity.

  - **Solution 2.5**
    For $x\ne0$, $f'(x)=2/(3\sqrt[3]{x})$. The function decreases on $(-\infty,0)$ and increases on $(0,\infty)$. Since $f(x)=|x|^{2/3}$, the cusp at $0$ gives a global minimum of zero. There is no maximum. As $|x|\to\infty$, $f(x)/x\to0$ but $f(x)\to\infty$, so there is no linear asymptote.

---

- **Problem 3 (Extrema on closed intervals)**
  Find the monotonicity intervals and all local and global extrema.

  (a) $x^4-32x$ on $[0,5]$.

  (b) $\sin x+\cos x$ on $[0,\pi]$.

  (c) $\log(1+x^2)$ on $[-2,3]$.

  (d) $e^{4-x^2}+x^2+7$ on $[-3,3]$.

  - **Solution 3.1**
    Since $f'(x)=4(x^3-8)$, the function decreases on $[0,2]$ and increases on $[2,5]$. The global minimum is $f(2)=-48$. The endpoint maxima are $f(0)=0$ and $f(5)=465$, with the latter global.

  - **Solution 3.2**
    The derivative $\cos x-\sin x$ changes from positive to negative at $\pi/4$. Thus $f$ increases on $[0,\pi/4]$ and decreases on $[\pi/4,\pi]$. The global maximum is $\sqrt2$ at $\pi/4$. Both endpoints are local minima, with $f(0)=1$ and global minimum $f(\pi)=-1$.

  - **Solution 3.3**
    The derivative $2x/(1+x^2)$ gives decrease on $[-2,0]$ and increase on $[0,3]$. The global minimum is $f(0)=0$. The endpoint maxima are $\ln5$ at $-2$ and $\ln10$ at $3$, the latter global.

  - **Solution 3.4**
    Differentiate to obtain
    $$
    f'(x)=2x\big(1-e^{4-x^2}\big).
    $$
    The function decreases on $[-3,-2]$ and $[0,2]$ and increases on $[-2,0]$ and $[2,3]$. Both minima $f(\pm2)=12$ are global. The local maxima are
    $$
    f(\pm3)=16+e^{-5},\qquad f(0)=7+e^4.
    $$
    The value at zero is the global maximum since $e^4>16$ and $e^{-5}<1$.

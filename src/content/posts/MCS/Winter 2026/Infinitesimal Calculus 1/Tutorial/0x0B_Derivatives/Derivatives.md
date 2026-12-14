---
title: "Derivatives"
published: 2026-12-14
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

- **Exercise 1**
  Decide whether each function is differentiable at zero and whether it is continuous there.

  (a) $f(x)=x^2\sin(1/x)$ for $x\ne0$, with $f(0)=0$.

  (b) $g(x)=\sqrt[3]{x}$.

  - **Solution 1.1**
    The difference quotient $h\sin(1/h)$ has absolute value at most $|h|$. Thus $f'(0)=0$, which also gives continuity.

  - **Solution 1.2**
    The quotient $h^{-2/3}=1/|h|^{2/3}$ tends to $+\infty$, so there is no finite derivative. Yet $|x|<\varepsilon^3$ implies $|\sqrt[3]x|<\varepsilon$, giving continuity.

---

- **Exercise 2**
  Differentiate the following functions. Take $\log=\ln$ and use the positive-base definition of real powers.

  (a) $x^\alpha$ for $\alpha\in\mathbb R$.

  (b) $\displaystyle\frac{x^2e^x+2}{x\ln x}$.

  (c) $(\ln x+1)^5$.

  (d) $\exp\!\left(\sqrt{3+\cos^2(\ln x)}\right)$.

  - **Solution 2.1**
    For $x>0$, $x^\alpha=e^{\alpha\ln x}$. The chain rule gives $e^{\alpha\ln x}\alpha/x=\alpha x^{\alpha-1}$.

  - **Solution 2.2**
    Take $u=x^2e^x+2$ and $v=x\ln x$. Then $u'=e^x(x^2+2x)$ and $v'=\ln x+1$. For $x>0$, $x\ne1$,
    $$
    f'(x)=\frac{e^x(x^2+2x)x\ln x-(x^2e^x+2)(\ln x+1)}{(x\ln x)^2}.
    $$

  - **Solution 2.3**
    Differentiate the outer fifth power and multiply by $1/x$, obtaining $5(\ln x+1)^4/x$ for $x>0$.

  - **Solution 2.4**
    Write $u=\ln x$ and $v=\sqrt{3+\cos^2 u}$. Then $2vv'=-2\cos u\sin u/x$, so
    $$
    f'(x)=-\frac{e^v\cos u\sin u}{xv},\qquad x>0.
    $$

## Logarithmic differentiation

- **Proposition**
  If $a,b$ are differentiable and $a(x)>0$, write $y=a(x)^{b(x)}$. Taking logarithms and applying the product rule gives
  $$
  \frac{y'}y=b'\ln a+b\frac{a'}a.
  $$

---

- **Exercise 3**
  Differentiate (a) $x^x$, (b) $(1-\cos x)^{\sin x}$ and (c) $(4x-7)^{3x}$.

  - **Solution 3.1**
    For $x>0$, $\ln y=x\ln x$, whence $y'=x^x(\ln x+1)$.

  - **Solution 3.2**
    On $x\notin 2\pi\mathbb Z$, differentiate both factors of $\sin x\ln(1-\cos x)$. The second term contains two factors of $\sin x$, one from the exponent and one from the derivative of the base.
    $$
    y'=(1-\cos x)^{\sin x}\left(\cos x\ln(1-\cos x)+\frac{\sin^2 x}{1-\cos x}\right).
    $$

  - **Solution 3.3**
    For $x>7/4$, $\ln y=3x\ln(4x-7)$ gives
    $$
    y'=(4x-7)^{3x}\left(3\ln(4x-7)+\frac{12x}{4x-7}\right).
    $$

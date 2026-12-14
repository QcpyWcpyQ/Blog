---
title: "Inverse Functions"
published: 2026-12-14
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

- **Proposition (Restriction to a monotone interval)**
  A continuous strictly monotone function on an interval $I$ is a bijection $I\to f(I)$. Strict monotonicity gives injectivity and the intermediate value theorem makes $f(I)$ an interval.

---

- **Exercise 1**
  Choose a domain and a codomain making each function bijective. Compute the inverse, including its domain.

  (a) $f(x)=3x+7$.

  (b) $f(x)=3x^2-6x+5$.

  (c) $f(x)=e^{2x}-5$.

  - **Solution 1.1**
    The slope is positive and the limits at the two ends of $\mathbb R$ are $-\infty$ and $+\infty$. Solving $y=3x+7$ gives
    $$
    f^{-1}\colon\mathbb R\to\mathbb R,\qquad f^{-1}(y)=\frac{y-7}{3}.
    $$

  - **Solution 1.2**
    Completing the square gives $f(x)=3(x-1)^2+2$. On $[1,\infty)$ the number $x-1$ is nonnegative, so squaring preserves strict order. The minimum is $2$ and there is no upper bound. Hence
    $$
    f^{-1}\colon[2,\infty)\to[1,\infty),\qquad f^{-1}(y)=1+\sqrt{\frac{y-2}{3}}.
    $$
    Choosing $(-\infty,1]$ gives the other branch with a minus sign.

  - **Solution 1.3**
    The exponential increases strictly from $0$ to $+\infty$, so the range is $(-5,\infty)$. Taking the natural logarithm of $y+5=e^{2x}$ gives
    $$
    f^{-1}\colon(-5,\infty)\to\mathbb R,\qquad f^{-1}(y)=\tfrac12\ln(y+5).
    $$

## Derivatives from the definition

- **Definition (Difference quotient)**
  At an interior point $a$, the derivative exists when the following limit exists as a finite real number.
  $$
  f'(a)=\lim_{x\to a}\frac{f(x)-f(a)}{x-a}
       =\lim_{h\to0}\frac{f(a+h)-f(a)}h.
  $$

---

- **Exercise 2**
  Use the definition to find each derivative or show where it fails to exist.

  (a) $x^3+5x^2-7$.

  (b) $|x|$.

  (c) $\log x$ for $x>0$, where $\log=\ln$.

  (d) $\cos x$.

  - **Solution 2.1**
    Subtract before dividing. The constant terms cancel and the quotient is
    $$
    3x^2+3xh+h^2+10x+5h\longrightarrow 3x^2+10x.
    $$

  - **Solution 2.2**
    For $x\ne0$ take $|h|<|x|$. Both arguments have the same sign, so the quotient is $1$ for $x>0$ and $-1$ for $x<0$. At zero the two one-sided slopes of $|h|/h$ disagree.

    ![The two sides of the absolute value graph meet at the origin with slopes minus one and one.](./one-sided-slopes.svg)

  - **Solution 2.3**
    Put $u=h/x$. Then
    $$
    \frac{\ln(x+h)-\ln x}{h}
    =\frac1x\ln\big((1+u)^{1/u}\big)\longrightarrow\frac{\ln e}{x}=\frac1x.
    $$

  - **Solution 2.4**
    By the addition formula the quotient is
    $$
    \cos x\,\frac{\cos h-1}{h}-\sin x\,\frac{\sin h}{h}.
    $$
    The two fractions approach $0$ and $1$, respectively. Thus $(\cos x)'=-\sin x$.

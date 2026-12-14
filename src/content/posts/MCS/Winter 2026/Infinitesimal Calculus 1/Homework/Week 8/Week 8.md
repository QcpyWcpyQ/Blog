---
title: "Week 8"
published: 2026-12-14
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

Throughout, $\log=\ln$. For a variable exponent we use $u^v=\exp(v\ln u)$ on $u>0$.

- **Problem 1**
  Choose restrictions making each function bijective, then find its inverse. In each case solve $y=f(x)$ for the unique allowed $x$.

  (a) $-5x-2$.

  (b) $-3x^2+24x$.

  (c) $6x^2+18x-1$.

  (d) $7(x-5)^3+1$.

  (e) $3e^{3x-7}-7$.

  (f) $-4(1/5)^{3-x}$.

  (g) $3\log(x-9)$.

  (h) $\displaystyle\frac{3x+9}{4-x}$.

  - **Solution 1.1**
    The slope is nonzero. On $\mathbb R\to\mathbb R$ the inverse is $f^{-1}(y)=-(y+2)/5$.

  - **Solution 1.2**
    Write $48-3(x-4)^2$. On $[4,\infty)$ it decreases onto $(-\infty,48]$, giving $f^{-1}(y)=4+\sqrt{(48-y)/3}$.

  - **Solution 1.3**
    Write $6(x+3/2)^2-29/2$. On $[-3/2,\infty)$ it increases onto $[-29/2,\infty)$, giving $f^{-1}(y)=-3/2+\sqrt{(2y+29)/12}$.

  - **Solution 1.4**
    Cubing is a strictly increasing bijection of $\mathbb R$. Undo the shift and scale to get $f^{-1}(y)=5+\sqrt[3]{(y-1)/7}$ on $\mathbb R$.

  - **Solution 1.5**
    This increases from $-7$ to infinity on $\mathbb R$. For $y>-7$ we have $f^{-1}(y)=(7+\ln((y+7)/3))/3$.

  - **Solution 1.6**
    Since $y=-4\cdot5^{x-3}$ decreases from $0$ to $-\infty$ on $\mathbb R$, the inverse is $3+\log_5(-y/4)$ for $y<0$.

  - **Solution 1.7**
    As $x$ increases from $9$ to infinity, $3\ln(x-9)$ increases from $-\infty$ to $\infty$. Solving $x-9=e^{y/3}$ gives $f^{-1}(y)=9+e^{y/3}$ for every $y\in\mathbb R$.

  - **Solution 1.8**
    Rearranging gives $(y+3)x=4y-9$. The value $y=-3$ is impossible, and all other $y$ give exactly one $x=(4y-9)/(y+3)\ne4$. Thus $f$ maps $\mathbb R\setminus\{4\}$ bijectively onto $\mathbb R\setminus\{-3\}$.

---

- **Problem 2**
  Use the difference quotient to differentiate each function.

  (a) $2x^3-6x^2+8x+19$.

  (b) $\displaystyle (2+x)/(3x+4)$.

  (c) $\sin(x^2)$.

  - **Solution 2.1**
    Expanding and cancelling gives
    $$
    \frac{f(x+h)-f(x)}h=6x^2-12x+8+(6x-6)h+2h^2.
    $$
    The limit is $6x^2-12x+8$.

  - **Solution 2.2**
    On combining the fractions, the numerator before division by $h$ is $h(3x+4)-3h(x+2)=-2h$. Hence for $x\ne-4/3$,
    $$
    \frac{-2}{(3x+3h+4)(3x+4)}\longrightarrow\frac{-2}{(3x+4)^2}.
    $$

  - **Solution 2.3**
    Set $t=(x+h)^2-x^2=h(2x+h)$. The quotient becomes
    $$
    (2x+h)\left(\sin(x^2)\frac{\cos t-1}{t}+\cos(x^2)\frac{\sin t}{t}\right).
    $$
    The fractions have limits $0$ and $1$. Thus $f'(x)=2x\cos(x^2)$, also at zero.

---

- **Problem 3**
  Differentiate using the algebra of derivatives, the chain rule or logarithmic differentiation.

  (a) $\displaystyle\frac{\ln x}{x^2}$.

  (b) $\displaystyle\frac{\sin(\ln x)}{x^2}$.

  (c) $\sin^2 x$.

  (d) $\cos\sqrt{x^4+6}$.

  (e) $(x+\sin^4 x)^6$.

  (f) $(x^2)^{x^3}$.

  (g) $\sin^3(5x)\cos^2(x/3)$.

  (h) $(3+2x)^{x^2}$.

  (i) $x^{\sin x}$.

  (j) $(x^2\log x)^{1+e^x}$.

  - **Solution 3.1**
    Differentiating $x^{-2}\ln x$ gives $(1-2\ln x)/x^3$ for $x>0$.

  - **Solution 3.2**
    For $x>0$, the inner derivative $1/x$ gives $f'(x)=(\cos(\ln x)-2\sin(\ln x))/x^3$.

  - **Solution 3.3**
    The square rule gives $2\sin x\cos x=\sin(2x)$.

  - **Solution 3.4**
    For $u=\sqrt{x^4+6}$ we have $u'=2x^3/u$, so $f'=-2x^3\sin(u)/u$.

  - **Solution 3.5**
    Differentiate from the outside in to get $6(x+\sin^4 x)^5(1+4\sin^3 x\cos x)$.

  - **Solution 3.6**
    On $x\ne0$, $\ln f=x^3\ln(x^2)$. Hence $f'=f(x)x^2(3\ln(x^2)+2)$.

  - **Solution 3.7**
    Applying the product rule gives
    $$
    f'=15\sin^2(5x)\cos(5x)\cos^2(x/3)-\tfrac23\sin^3(5x)\cos(x/3)\sin(x/3).
    $$

  - **Solution 3.8**
    Differentiate $x^2\ln(3+2x)$ to get $f'=f(x)(2x\ln(3+2x)+2x^2/(3+2x))$ on $x>-3/2$.

  - **Solution 3.9**
    As $\ln f=\sin x\ln x$, we have $f'=x^{\sin x}(\cos x\ln x+\sin x/x)$ for $x>0$.

  - **Solution 3.10**
    On $x>1$ write $\ln f=(1+e^x)(2\ln x+\ln\ln x)$. Therefore
    $$
    f'=f(x)\left[e^x\ln(x^2\ln x)+(1+e^x)\left(\frac2x+\frac1{x\ln x}\right)\right].
    $$

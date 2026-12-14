---
title: "Week 9"
published: 2026-12-14
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

- **Problem 1**
  Restrict each function as necessary to obtain a bijection. Compute its inverse. Here $\log=\ln$.

  (a) $4x+1$.

  (b) $x^2+4x+4$.

  (c) $-2x^2+12x-12$.

  (d) $-3(x+2)^4-4$.

  (e) $2.3^{x+1}+6$.

  (f) $12-(1/4)^{4-x}$.

  (g) $4-\log(3x+1)$.

  (h) $\displaystyle\frac{x+1}{2x+1}$.

  - **Solution 1.1**
    This maps $\mathbb R$ increasingly onto $\mathbb R$ with inverse $(y-1)/4$.

  - **Solution 1.2**
    For $x\ge-2$, $(x+2)^2$ increases onto $[0,\infty)$. The inverse is $-2+\sqrt y$.

  - **Solution 1.3**
    On $[3,\infty)$, $6-2(x-3)^2$ decreases onto $(-\infty,6]$. The inverse is $3+\sqrt{(6-y)/2}$.

  - **Solution 1.4**
    On $[-2,\infty)$ this decreases onto $(-\infty,-4]$. The inverse is $-2+\sqrt[4]{(-y-4)/3}$.

  - **Solution 1.5**
    Reading the printed $2.3$ as a decimal base, $(2.3)^{x+1}+6$ increases from $\mathbb R$ onto $(6,\infty)$. Thus $f^{-1}(y)=\log_{2.3}(y-6)-1$. If the dot denotes multiplication, $2\cdot 3^{x+1}+6$ has the same domain and range, with inverse $\log_3((y-6)/2)-1$.

  - **Solution 1.6**
    Write $12-4^{x-4}$. It decreases on $\mathbb R$ onto $(-\infty,12)$ with inverse $4+\log_4(12-y)$.

  - **Solution 1.7**
    On $(-1/3,\infty)$ the map decreases onto $\mathbb R$. From $3x+1=e^{4-y}$ obtain $f^{-1}(y)=(e^{4-y}-1)/3$.

  - **Solution 1.8**
    The equation $(2y-1)x=1-y$ has a unique solution $x=(1-y)/(2y-1)$ for $y\ne1/2$. It never equals $-1/2$. This gives a bijection from $\mathbb R\setminus\{-1/2\}$ onto $\mathbb R\setminus\{1/2\}$.

---

- **Problem 2**
  Prove $\sinh x=(e^x-e^{-x})/2$ is a bijection $\mathbb R\to\mathbb R$ and compute its inverse.

  - **Solution 2.1**
    For $y=\sinh x$ put $t=e^x>0$. The equation $t^2-2yt-1=0$ has roots $y\pm\sqrt{y^2+1}$. Exactly the plus sign gives a positive number for every real $y$. Thus the unique preimage is $\ln(y+\sqrt{y^2+1})$.

---

- **Problem 3**
  Use the definition to differentiate (a) $-2x^2+4x+3$, (b) $2/x$, and (c) $\lfloor x\rfloor$.

  - **Solution 3.1**
    The difference quotient $-4x-2h+4$ tends to $4-4x$.

  - **Solution 3.2**
    For $x\ne0$ the quotient is $-2/(x(x+h))$, tending to $-2/x^2$.

  - **Solution 3.3**
    For nonintegers sufficiently small increments preserve the floor, giving zero derivative. At an integer the quotient is zero for small $h>0$ and $-1/h$ for small $h<0$. No finite derivative exists there.

---

- **Problem 4**
  For $a,b>0$ prove the product, quotient and power identities for $\ln$ from its definition as the inverse of the exponential.

  - **Solution 4.1**
    Put $u=\ln a$, $v=\ln b$. Since $e^{u+v}=ab$, uniqueness gives $\ln(ab)=u+v=\ln a+\ln b$.

  - **Solution 4.2**
    Similarly $e^{u-v}=a/b$, so $\ln(a/b)=\ln a-\ln b$.

  - **Solution 4.3**
    From $a^b=e^{b\ln a}$ we get $\ln(a^b)=b\ln a$.

---

- **Problem 5**
  Let $f(x)=x^2$ for rational $x$ and $0$ for irrational $x$. Prove differentiability at zero.

  - **Solution 5.1**
    Since $f(0)=0$, the absolute difference quotient is bounded by $|h|$ for all $h\ne0$. Thus $f'(0)=0$.

---

- **Problem 6**
  Let $f_a(x)=x^a$ for $x>0$ and $0$ for $x\le0$. Determine continuity, differentiability, continuity of the first derivative and twice differentiability at zero.

  - **Solution 6.1**
    The right limit equals zero precisely for $a>0$. At $a=0$ it is one and for $a<0$ it is infinite.

  - **Solution 6.2**
    The left difference quotient is zero and the right quotient is $h^{a-1}$. They agree in the limit exactly when $a>1$. Then $f_a'(0)=0$ and $ax^{a-1}\to0$ from the right, so $f_a'$ is continuous.

  - **Solution 6.3**
    For $a>1$ the right difference quotient of $f_a'$ is $ah^{a-2}$ and the left one is zero. They agree exactly when $a>2$, giving $f_a''(0)=0$.

---

- **Problem 7**
  Differentiate on intervals where the expressions are defined. Use positive bases for variable real powers.

  (a) $e^x\ln x+\pi$.

  (b) $(x^3-2x+1)^8$.

  (c) $\sin(\sin x)$.

  (d) $\displaystyle\frac{\sqrt{1+\sin(3x)}}{1-x+x^5}$.

  (e) $\displaystyle\frac{1}{x-\frac{2}{x-\cos x}}$.

  (f) $(3x^2+16x-4)^{\cos(x^2)}$.

  (g) $x^{7+\log(2x+4)}$.

  (h) $(\cos^3 x+x^3)^{8x-x^8}$.

  - **Solution 7.1**
    By the product rule $f'=e^x(\ln x+1/x)$ for $x>0$.

  - **Solution 7.2**
    The chain rule gives $8(x^3-2x+1)^7(3x^2-2)$.

  - **Solution 7.3**
    Differentiate the outer sine first to get $\cos(\sin x)\cos x$.

  - **Solution 7.4**
    Write $u=\sqrt{1+\sin(3x)}$, $v=1-x+x^5$. For $u>0$ and $v\ne0$,
    $$
    f'=\frac{3\cos(3x)}{2uv}-\frac{u(5x^4-1)}{v^2}.
    $$
    At a zero $a$ of $u$, we have $u(a+h)=\sqrt{2}|\sin(3h/2)|$, giving a corner when $v(a)\ne0$.

  - **Solution 7.5**
    Set $u=x-\cos x$ and $v=x-2/u$. For $uv\ne0$, $v'=1+2(1+\sin x)/u^2$ and $f'=-v'/v^2$.

  - **Solution 7.6**
    Put $u=3x^2+16x-4$. Differentiating $\cos(x^2)\ln u$ gives
    $$
    f'=f(x)\left(-2x\sin(x^2)\ln u+\cos(x^2)\frac{6x+16}{u}\right).
    $$

  - **Solution 7.7**
    For $x>0$, $f'=f(x)\left(\frac{\ln x}{x+2}+\frac{7+\ln(2x+4)}x\right)$.

  - **Solution 7.8**
    Write $u=\cos^3 x+x^3$ and $v=8x-x^8$. Then $\ln f=v\ln u$, so
    $$
    f'=f(x)\left[(8-8x^7)\ln u+v\frac{3x^2-3\cos^2 x\sin x}{u}\right].
    $$

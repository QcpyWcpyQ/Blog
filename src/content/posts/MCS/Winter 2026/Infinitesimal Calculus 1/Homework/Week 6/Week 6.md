---
title: "Week 6"
published: 2026-11-30
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

- **Problem 1**
  Prove the following limits using the definition.

  (a) $\displaystyle\lim_{x\to0^-}\frac1x=-\infty$.

  (b) $\displaystyle\lim_{x\to0}\frac1{|x|}=+\infty$.

  (c) $\displaystyle\lim_{x\to-\infty}x^3=-\infty$.

  (d) $\displaystyle\lim_{x\to-\infty}(x-x^3)=+\infty$.

  - **Solution 1.1**
    Given $M>0$, take $\delta=1/M$. If $-\delta<x<0$, then $0<-x<1/M$ and $1/x=-1/(-x)<-M$.

  - **Solution 1.2**
    Given $M>0$, take $\delta=1/M$. If $0<|x|<\delta$, taking reciprocals gives $1/|x|>M$.

  - **Solution 1.3**
    Given $M>0$, take $N=\sqrt[3]{M}$. If $x<-N$, then $x^3<-N^3=-M$.

  - **Solution 1.4**
    Given $M>0$, take $N=\max\{2,\sqrt[3]{2M}\}$. If $x<-N$, set $t=-x>N$. Then $t^2-1>t^2/2$ and
    $$
    x-x^3=t(t^2-1)>t^3/2>M.
    $$

---

- **Problem 2**
  Evaluate the following limits.

  (a) $\displaystyle\lim_{x\to-3}\frac{x^2+6x+9}{\sin(x^2-9)}$.

  (b) $\displaystyle\lim_{x\to2}\frac{\sin(6-3x)}{\sin(x^2-4)}$.

  - **Solution 2.1**
    Since $x^2-9\to0$, the fundamental sine limit gives
    $$
    \frac{(x+3)^2}{\sin(x^2-9)}=\frac{x+3}{x-3}\frac{x^2-9}{\sin(x^2-9)}\longrightarrow 0\cdot1=0.
    $$

  - **Solution 2.2**
    Both sine arguments tend to zero. For $x$ sufficiently close to $2$ with $x\ne2$,
    $$
    \frac{\sin(6-3x)}{\sin(x^2-4)}=\frac{\sin(6-3x)}{6-3x}\cdot\frac{-3}{x+2}\cdot\frac{x^2-4}{\sin(x^2-4)}\longrightarrow-\frac34.
    $$

---

- **Problem 3**
  Decide whether each function has a limit at the indicated points.

  (a) At $x=1$ and $x=3$,
  $$
  f(x)=\begin{cases}x^2,&x<1,\\2x-1,&1\leqslant x<3,\\x+3,&x\geqslant3.\end{cases}
  $$

  (b) At $x=0$ and $x=2$,
  $$
  f(x)=\begin{cases}\sin(3x)/x,&x<0,\\x^2+3,&0\leqslant x<2,\\x+5,&x\geqslant2.\end{cases}
  $$

  - **Solution 3.1**
    At $1$, the left and right limits are $1^2=1$ and $2(1)-1=1$. Hence the limit is $1$. At $3$, the left limit is $5$ and the right limit is $6$, so the two-sided limit does not exist.

  - **Solution 3.2**
    At $0$, the left limit is $\lim_{x\to0^-}3\sin(3x)/(3x)=3$ and the right limit is $0^2+3=3$. At $2$, the left limit is $2^2+3=7$ and the right limit is $2+5=7$. Both limits exist.

---

- **Problem 4**
  Suppose $g(x)\to L\ne0$ as $x\to a$. If $f(x)\to+\infty$, show that $f(x)g(x)$ tends to $+\infty$ for $L>0$ and to $-\infty$ for $L<0$. If $f(x)\to-\infty$, show that the product tends to $-\infty$ for $L>0$ and to $+\infty$ for $L<0$.

  - **Solution 4.1**
    Given $M>0$, choose $\delta_1>0$ so that $0<|x-a|<\delta_1$ implies $|g(x)-L|<|L|/2$. Then $g(x)$ has the sign of $L$ and $|g(x)|>|L|/2$. By the relevant infinite limit for $f$, choose $\delta_2>0$ so that on $0<|x-a|<\delta_2$, $f(x)$ has the indicated sign and $|f(x)|>2M/|L|$. For $0<|x-a|<\min\{\delta_1,\delta_2\}$ we have $|f(x)g(x)|>M$. Equal signs give $f(x)g(x)>M$ and opposite signs give $f(x)g(x)<-M$, proving all four cases.

---

- **Problem 5**
  Let $f$ be nonnegative. Suppose $\lim_{x\to a}f(x)=L>0$. Show that $\lim_{x\to a}\sqrt{f(x)}=\sqrt L$.

  - **Solution 5.1**
    Given $\varepsilon>0$, choose $\delta>0$ so that $0<|x-a|<\delta$ implies $|f(x)-L|<\varepsilon\sqrt L$. Then
    $$
    \left|\sqrt{f(x)}-\sqrt L\right|=\frac{|f(x)-L|}{\sqrt{f(x)}+\sqrt L}\leqslant\frac{|f(x)-L|}{\sqrt L}<\varepsilon.
    $$

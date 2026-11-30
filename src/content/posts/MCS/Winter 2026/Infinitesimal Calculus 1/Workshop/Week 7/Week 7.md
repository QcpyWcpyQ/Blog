---
title: "Week 7"
published: 2026-11-30
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

- **Problem 1**
  (a) Prove from the definition that $\lim_{x\to0}\sin x=0$.

  (b) Prove from the definition that $\lim_{x\to0}\cos x=1$. **Hint.** Recall the graph of $\cos x$ on $[-\pi/2,\pi/2]$.

  (c) Using the algebra of limits, prove that for every $a\in\mathbb R$, $\lim_{x\to a}\sin x=\sin a$ and $\lim_{x\to a}\cos x=\cos a$.

  - **Solution 1.1**
    Given $\varepsilon>0$, take $\delta=\min\{\pi/2,\varepsilon\}$. The unit-circle inequality $|\sin x|\leqslant|x|$ gives $|\sin x-0|<\varepsilon$ whenever $0<|x|<\delta$.

  - **Solution 1.2**
    Given $\varepsilon>0$, take $\delta=\min\{\pi/2,\sqrt{2\varepsilon}\}$. For $0<|x|<\delta$, the half-angle identity gives
    $$
    |\cos x-1|=2\sin^2(x/2)\leqslant 2(|x|/2)^2<\varepsilon.
    $$

  - **Solution 1.3**
    Put $h=x-a$. As $h\to0$, $\sin h\to0$ and $\cos h\to1$. The addition formulas give
    $$
    \sin(a+h)=\sin a\cos h+\cos a\sin h\longrightarrow\sin a,
    $$
    $$
    \cos(a+h)=\cos a\cos h-\sin a\sin h\longrightarrow\cos a.
    $$

---

- **Problem 2**
  Match limits (1)–(8) with definitions (a)–(h).

  1. $\displaystyle\lim_{x\to a^+}f(x)=+\infty$.
  2. $\displaystyle\lim_{x\to a^-}f(x)=+\infty$.
  3. $\displaystyle\lim_{x\to a^+}f(x)=-\infty$.
  4. $\displaystyle\lim_{x\to a^-}f(x)=-\infty$.
  5. $\displaystyle\lim_{x\to+\infty}f(x)=+\infty$.
  6. $\displaystyle\lim_{x\to+\infty}f(x)=-\infty$.
  7. $\displaystyle\lim_{x\to-\infty}f(x)=+\infty$.
  8. $\displaystyle\lim_{x\to-\infty}f(x)=-\infty$.

  Each definition begins with “for every $M>0$.”

  (a) There exists $\delta>0$ such that $0<a-x<\delta\implies f(x)>M$.

  (b) There exists $N>0$ such that $x>N\implies f(x)>M$.

  (c) There exists $N>0$ such that $x<-N\implies f(x)<-M$.

  (d) There exists $\delta>0$ such that $0<a-x<\delta\implies f(x)<-M$.

  (e) There exists $N>0$ such that $x<-N\implies f(x)>M$.

  (f) There exists $\delta>0$ such that $0<x-a<\delta\implies f(x)>M$.

  (g) There exists $N>0$ such that $x>N\implies f(x)<-M$.

  (h) There exists $\delta>0$ such that $0<x-a<\delta\implies f(x)<-M$.

  - **Solution 2.1**
    Read the direction of approach from the condition on $x$ and the sign of the infinite limit from the bound on $f(x)$. The matches are
    $$
    1\to\mathrm f,\quad 2\to\mathrm a,\quad 3\to\mathrm h,\quad 4\to\mathrm d,\quad 5\to\mathrm b,\quad 6\to\mathrm g,\quad 7\to\mathrm e,\quad 8\to\mathrm c.
    $$

---

- **Problem 3**
  Prove the following limits using the definition.

  (a) $\displaystyle\lim_{x\to0}\frac1{x^2}=+\infty$.

  (b) $\displaystyle\lim_{x\to0^+}\frac1x=+\infty$.

  (c) $\displaystyle\lim_{x\to0^+}\sqrt x=0$.

  (d) $\displaystyle\lim_{x\to+\infty}x^3=+\infty$.

  (e) $\displaystyle\lim_{x\to+\infty}(3-x^2)=-\infty$.

  (f) $\displaystyle\lim_{x\to0^+}\frac1{\sin x}=+\infty$.

  - **Solution 3.1**
    Given $M>0$, set $\delta=1/\sqrt M$. Then $0<|x|<\delta$ implies $x^2<1/M$ and $1/x^2>M$.

  - **Solution 3.2**
    Given $M>0$, set $\delta=1/M$. If $0<x<\delta$, then $1/x>M$.

  - **Solution 3.3**
    Given $\varepsilon>0$, set $\delta=\varepsilon^2$. If $0<x<\delta$, then $|\sqrt x-0|<\varepsilon$.

  - **Solution 3.4**
    Given $M>0$, set $N=\sqrt[3]{M}$. If $x>N$, then $x^3>M$.

  - **Solution 3.5**
    Given $M>0$, set $N=\sqrt{M+3}$. If $x>N$, then $3-x^2<3-(M+3)=-M$.

  - **Solution 3.6**
    Given $M>0$, set $\delta=\min\{\pi/2,1/M\}$. If $0<x<\delta$, then $0<\sin x\leqslant x<1/M$, which gives $1/\sin x>M$.

---

- **Problem 4**
  Evaluate the following limits.

  (a) $\displaystyle\lim_{x\to0}\frac{\sin^2(2x)}x$.

  (b) $\displaystyle\lim_{x\to+\infty}x\sin(1/x)$.

  - **Solution 4.1**
    Use $\sin(2x)/(2x)\to1$ to obtain
    $$
    \frac{\sin^2(2x)}x=2\frac{\sin(2x)}{2x}\sin(2x)\longrightarrow2\cdot1\cdot0=0.
    $$

  - **Solution 4.2**
    Putting $t=1/x$ gives $t\to0^+$ and $x\sin(1/x)=\sin t/t\to1$.

---

- **Problem 5**
  Decide whether each function has a limit at the indicated points.

  (a) At $x=1$ and $x=2$,
  $$
  f(x)=\begin{cases}x+2,&x<1,\\x^2+2,&1\leqslant x<2,\\x+4,&x\geqslant2.\end{cases}
  $$

  (b) At $x=0$ and $x=2$,
  $$
  f(x)=\begin{cases}-x,&x<0,\\x^2+1,&0\leqslant x<2,\\\sqrt{x},&x\geqslant2.\end{cases}
  $$

  - **Solution 5.1**
    At $1$, the left and right limits are $1+2=3$ and $1^2+2=3$. At $2$, they are $2^2+2=6$ and $2+4=6$. Thus the limits are $3$ and $6$, respectively.

  - **Solution 5.2**
    At $0$, the one-sided limits are $0$ and $1$. At $2$, they are $5$ and $\sqrt2$. The one-sided limits disagree at both points, so neither two-sided limit exists.

---

- **Problem 6**
  Prove the squeeze theorem for functions.

  - **Solution 6.1**
    Suppose $g(x)\leqslant f(x)\leqslant h(x)$ for all domain points with $0<|x-a|<\delta_0$, and suppose $g(x)\to L$ and $h(x)\to L$. Given $\varepsilon>0$, choose $\delta_g,\delta_h>0$ from the definitions of these two limits. If $0<|x-a|<\min\{\delta_0,\delta_g,\delta_h\}$, then
    $$
    L-\varepsilon<g(x)\leqslant f(x)\leqslant h(x)<L+\varepsilon.
    $$
    Consequently $|f(x)-L|<\varepsilon$, which proves $\lim_{x\to a}f(x)=L$.

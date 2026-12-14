---
title: "Week 7"
published: 2026-12-14
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

- **Problem 1**
  Find the domain and all points of continuity of each function. Decide whether a missing or exceptional value can be chosen to make the function continuous.

  (a) $\displaystyle\frac{x^2-4x+4}{x-2}$.

  (b) $\displaystyle\frac1x$.

  (c) $\sin(1/x)$.

  (d) $x\sin(1/x)$.

  (e) $\displaystyle f(x)=\begin{cases}(x+1)/(x-1)&x<0,\\x\sin x&x\ge0.\end{cases}$

  - **Solution 1.1**
    The quotient equals $x-2$ on $\mathbb R\setminus\{2\}$ and is continuous there. Set $f(2)=0$ to fill the hole.

  - **Solution 1.2**
    The reciprocal is continuous on $\mathbb R\setminus\{0\}$. Unboundedness near zero rules out a continuous extension.

  - **Solution 1.3**
    The domain and continuity set are $\mathbb R\setminus\{0\}$. Approaching zero along the reciprocals of $2n\pi+\pi/2$ and $2n\pi+3\pi/2$ yields $1$ and $-1$. No value at zero works.

  - **Solution 1.4**
    Again the domain and continuity set are $\mathbb R\setminus\{0\}$. Now $|x\sin(1/x)|\le|x|$ makes $f(0)=0$ the unique continuous extension.

  - **Solution 1.5**
    The domain is $\mathbb R$. Each branch is continuous away from the junction. The left limit at zero is $-1$, while the right limit is $0$. Changing the single value cannot remove the jump.

---

- **Problem 2**
  Find $a,b\in\mathbb R$ making $f$ continuous on $\mathbb R$.
  $$
  f(x)=\begin{cases}
  x^2&x<-2,\\
  ax+b&-2\le x\le2,\\
  \cos(\pi x)&x>2.
  \end{cases}
  $$

  - **Solution 2.1**
    Matching the endpoint values gives $-2a+b=4$ and $2a+b=1$. Adding and subtracting yield $b=5/2$ and $a=-3/4$. All three pieces are continuous on their respective intervals.

---

- **Problem 3 (Contraction mapping theorem)**
  Assume $f\colon\mathbb R\to\mathbb R$ satisfies $|f(x)-f(y)|\le c|x-y|$ for some $0<c<1$ and all $x,y$.

  (a) Show that $f$ is continuous.

  (b) From any $y_1\in\mathbb R$ iterate $y_{n+1}=f(y_n)$. Show that $(y_n)$ is Cauchy.

  (c) Prove that its limit is a fixed point.

  - **Solution 3.1**
    For any $\varepsilon>0$, choose $\delta=\varepsilon/c$. The contraction bound then gives $|f(x)-f(y)|<\varepsilon$ whenever $|x-y|<\delta$.

  - **Solution 3.2**
    Iteration gives $|y_{k+1}-y_k|\le c^{k-1}|y_2-y_1|$. For $m>n$,
    $$
    |y_m-y_n|\le\sum_{k=n}^{m-1}|y_{k+1}-y_k|
    \le\frac{c^{n-1}}{1-c}|y_2-y_1|.
    $$
    This bound tends to zero independently of $m$. Completeness of $\mathbb R$ gives $y_n\to y$.

  - **Solution 3.3**
    Continuity yields $f(y)=\lim f(y_n)=\lim y_{n+1}=y$. Moreover any other fixed point $z$ would satisfy $|z-y|\le c|z-y|$, forcing $z=y$.

---

- **Problem 4**
  Suppose $f\colon[0,1]\to\mathbb R$ is continuous and $f([0,1])\subseteq\mathbb Q$. Show that $f$ is constant.

  - **Solution 4.1**
    If two values differed, an irrational number would lie strictly between them. The intermediate value theorem would force $f$ to attain it, contradicting the range condition.

---

- **Problem 5**
  Show that any continuous $f\colon[0,1]\to[0,1]$ has a fixed point.

  - **Solution 5.1**
    Put $g(x)=f(x)-x$. Then $g(0)\ge0$ and $g(1)\le0$. If either is zero we have an endpoint solution. Otherwise the intermediate value theorem gives $g(c)=0$ in $(0,1)$, hence $f(c)=c$.

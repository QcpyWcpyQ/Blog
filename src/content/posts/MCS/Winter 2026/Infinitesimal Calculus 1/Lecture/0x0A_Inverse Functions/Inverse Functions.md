---
title: "Inverse Functions"
published: 2026-12-08
description: ""
tags: [MCS]
category: MCS
draft: false
image: ""
---

- **Recall 1 (Inverse functions)**
  A function $f\colon A\to B$ has an inverse $g\colon B\to A$ if
  $$
  g(f(x))=x\quad(x\in A),\qquad f(g(y))=y\quad(y\in B).
  $$
  Such a function $g$ exists precisely when $f$ is bijective. Indeed, the first identity implies injectivity and the second implies surjectivity. Conversely, for a bijection we can define $g(y)$ to be the unique $x$ with $f(x)=y$.

  For the functions below, strict monotonicity gives uniqueness. To prove existence we find a closed interval on which the endpoint values enclose the prescribed $y$ and apply the intermediate value theorem. Restricting to a suitable closed interval also lets us use the continuity theorem for inverses from *Continuous Functions*.

---

- **Example 2 (The square root)**
  Prove that $f\colon[0,\infty)\to[0,\infty)$, $f(x)=x^2$, has a continuous inverse.

  - **Solution 2.1**
    1. **Injectivity.** If $0\leqslant x_1<x_2$, then $x_2^2-x_1^2=(x_2-x_1)(x_2+x_1)>0$. Hence $f$ is strictly increasing.

    2. **Surjectivity.** Fix $y_0\geqslant0$. For $y_0=0$ take $x_0=0$. For $y_0>0$, use $\lim_{x\to\infty}x^2=\infty$ to choose $N>0$ such that $x>N$ implies $x^2>y_0$. Then
       $$
       f(0)=0<y_0<f(N+1).
       $$
       The intermediate value theorem on $[0,N+1]$ gives $x_0$ with $f(x_0)=y_0$. We denote the inverse by $g(y)=\sqrt y$.

    3. **Continuity.** Fix $y_0\geqslant0$ and set $b=g(y_0+1)$. The restriction
       $$
       f\colon[0,b]\to[0,y_0+1]
       $$
       is a continuous bijection. Its inverse is the restriction of $g$ to $[0,y_0+1]$, so it is continuous there by Theorem 10.2 of *Continuous Functions*. Every $y\geqslant0$ with $|y-y_0|<1$ lies in this interval. Thus $g$ is continuous at $y_0$, including the case $y_0=0$.

    ![Restricting the parabola to the interval from 0 to b gives an inverse on an interval containing y₀ and extending up to y₀ + 1.](./square-root.svg)

- **Example 2.2 (Higher roots)**
  Let $n$ be a positive integer. On $[0,\infty)$ the function $f(x)=x^n$ is continuous, strictly increasing and unbounded above. For $0\leqslant u<v$,
  $$
  v^n-u^n=(v-u)(v^{n-1}+v^{n-2}u+\cdots+u^{n-1})>0.
  $$
  The argument of Example 2 gives a continuous inverse $g(y)=\sqrt[n]{y}$ on $[0,\infty)$.

  1. For even $n$, the restriction $x\geqslant0$ selects a unique root, since $(-x)^n=x^n$.
  2. For odd $n$, $(-x)^n=-x^n$, so $f$ is strictly increasing on all of $\mathbb R$ and tends to $-\infty$ and $+\infty$ at the two ends. Its inverse exists on $\mathbb R$. For each $y_0$, restrict $f$ to $[g(y_0-1),g(y_0+1)]$ to obtain continuity of $g$ at $y_0$.

---

- **Proposition 3 (Range of the exponential function)**
  The exponential function
  $$
  f\colon\mathbb R\to(0,\infty),\qquad f(x)=\exp(x)=\sum_{n=0}^{\infty}\frac{x^n}{n!}
  $$
  is a continuous, strictly increasing bijection.

  - **Proof 3.1**
    Recall that $f$ is continuous, $f(0)=1$ and $f(x+y)=f(x)f(y)$. Since $f(x)f(-x)=1$, no value is zero. Hence $f(x)=f(x/2)^2>0$.

    1. **Strict increase.** For $h>0$ the series gives $f(h)\geqslant1+h>1$. Thus if $x_1<x_2$, then
       $$
       f(x_2)=f(x_1)f(x_2-x_1)>f(x_1).
       $$

    2. **Limits at infinity.** The same estimate gives $\lim_{x\to\infty}f(x)=\infty$. Using the reciprocal identity,
       $$
       \lim_{x\to-\infty}f(x)=\lim_{t\to\infty}f(-t)
       =\lim_{t\to\infty}\frac1{f(t)}=0.
       $$

    3. **Surjectivity.** Let $y_0>0$. By the two limits, choose $N_1,N_2>0$ so that $x>N_1$ implies $f(x)>y_0$, and $x<-N_2$ implies $|f(x)-0|<y_0$. In particular,
       $$
       f(-N_2-1)<y_0<f(N_1+1).
       $$
       The intermediate value theorem on $[-N_2-1,N_1+1]$ gives an $x_0$ with $f(x_0)=y_0$. Strict increase makes $x_0$ unique.

- **Definition 3.2 (Natural logarithm)**
  The inverse of $\exp$ is the **natural logarithm**, written $\log$ or $\ln$. Thus
  $$
  \log\colon(0,\infty)\to\mathbb R,\qquad
  \log(\exp x)=x,\qquad \exp(\log y)=y.
  $$

- **Proposition 3.3**
  The natural logarithm is continuous and strictly increasing on $(0,\infty)$.

  - **Proof 3.3.1**
    Strict increase follows from that of $\exp$. Given $y_0>0$, put $u=y_0/2$ and $v=2y_0$. Restrict $\exp$ to the continuous bijection
    $$
    \exp\colon[\log u,\log v]\to[u,v].
    $$
    Its inverse is continuous on $[u,v]$. Since $u<y_0<v$, this proves continuity of $\log$ at $y_0$.

- **Corollary 3.4 (Logarithm laws)**
  Since $\exp(0)=1$, we have $\log1=0$. Strict increase gives $\log x<0$ for $0<x<1$ and $\log x>0$ for $x>1$. For positive $x,y$,
  $$
  \log(xy)=\log x+\log y,\qquad \log(1/x)=-\log x.
  $$
  Indeed, $\exp(\log x+\log y)=\exp(\log x)\exp(\log y)=xy$. Apply $\log$ to obtain the product formula, then put $y=1/x$.

---

- **Definition 4 (Real powers)**
  For $a>0$ and $x\in\mathbb R$, define
  $$
  a^x=\exp(x\log a)=e^{x\log a}.
  $$
  This defines a continuous function of $x$ by composition. The exponential addition formula gives $a^{x+y}=a^x a^y$.

- **Example 4.1**
  The definition agrees with repeated multiplication for positive integer exponents. For example,
  $$
  3^4=\exp(4\log3)=\bigl(\exp(\log3)\bigr)^4
     =3\cdot3\cdot3\cdot3=81.
  $$
  It also gives meaning to an irrational exponent such as $\pi^\pi=\exp(\pi\log\pi)$.

- **Definition 4.2 (Logarithm to base $a$)**
  For $a>0$ with $a\ne1$, the inverse of $x\mapsto a^x$ is denoted by $\log_a$. Solving $y=\exp(x\log a)$ gives
  $$
  \log_a y=\frac{\log y}{\log a}\qquad(y>0).
  $$
  This function is continuous. Both $a^x$ and its inverse are strictly increasing for $a>1$ and strictly decreasing for $0<a<1$. For $a=1$, the function $x\mapsto1^x$ is constant and has no inverse.
